import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import { fmtDateTime } from "../lib/labels.js";

const SOURCE_LABELS = { website: "Web", coming_soon: "Çok Yakında", app: "Uygulama" };

export default function Subscribers() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (error) setErr("Veri yüklenemedi.");
        else setRows(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page">
      <h1>Aboneler</h1>
      <p className="muted page-sub">Bülten & bekleme listesi kayıtları</p>

      {err && <p className="form-err">{err}</p>}

      <section className="panel">
        <h2 className="panel-title">
          Tüm Aboneler {!loading && `(${rows.length})`}
        </h2>
        {loading ? (
          <p className="muted">Yükleniyor…</p>
        ) : rows.length === 0 ? (
          <p className="muted">Henüz abone yok.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>E-posta</th>
                <th>Kaynak</th>
                <th>Dil</th>
                <th>Tarih</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((s) => (
                <tr key={s.id}>
                  <td>{s.email}</td>
                  <td>
                    <span className="pill pill-cyan">
                      {SOURCE_LABELS[s.source] || s.source}
                    </span>
                  </td>
                  <td className="muted">{(s.lang || "tr").toUpperCase()}</td>
                  <td className="muted">{fmtDateTime(s.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
