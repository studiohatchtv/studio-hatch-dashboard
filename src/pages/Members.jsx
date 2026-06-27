import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import { fmtDateTime } from "../lib/labels.js";

export default function Members() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const [profiles, points] = await Promise.all([
        supabase.from("profiles").select("*").order("created_at", { ascending: false }),
        supabase.from("person_points").select("*"),
      ]);
      if (profiles.error) {
        setErr("Veri yüklenemedi.");
        setLoading(false);
        return;
      }
      const ptMap = {};
      (points.data || []).forEach((p) => {
        ptMap[p.person_id] = p.points;
      });
      setRows((profiles.data || []).map((u) => ({ ...u, points: ptMap[u.id] || 0 })));
      setLoading(false);
    })().catch(() => {
      setErr("Veri yüklenemedi.");
      setLoading(false);
    });
  }, []);

  return (
    <div className="page">
      <h1>Üyeler</h1>
      <p className="muted page-sub">Uygulama üyeleri ve sadakat puanları</p>

      {err && <p className="form-err">{err}</p>}

      <section className="panel">
        <h2 className="panel-title">Tüm Üyeler {!loading && `(${rows.length})`}</h2>
        {loading ? (
          <p className="muted">Yükleniyor…</p>
        ) : rows.length === 0 ? (
          <p className="muted">Henüz kayıtlı üye yok.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Üye</th>
                <th>E-posta</th>
                <th>Rol</th>
                <th>Puan</th>
                <th>Kayıt</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((u) => {
                const name = u.name || (u.email || "").split("@")[0];
                return (
                  <tr key={u.id}>
                    <td>{name}</td>
                    <td className="muted">{u.email}</td>
                    <td>
                      <span className={`pill ${u.is_admin ? "pill-gold" : "pill-muted"}`}>
                        {u.is_admin ? "Admin" : "Üye"}
                      </span>
                    </td>
                    <td>
                      <span className="points">{u.points}</span>
                    </td>
                    <td className="muted">{fmtDateTime(u.created_at)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
