import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";
import { eventLabel, fmtDateTime } from "../lib/labels.js";

export default function Activity() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    supabase
      .from("events")
      .select("*")
      .order("occurred_at", { ascending: false })
      .limit(200)
      .then(({ data, error }) => {
        if (error) {
          setErr("Veri yüklenemedi.");
        } else {
          setRows(data || []);
        }
        setLoading(false);
      });
  }, []);

  const counts = rows.reduce((a, e) => {
    a[e.event_type] = (a[e.event_type] || 0) + 1;
    return a;
  }, {});

  return (
    <div className="page">
      <h1>Aktivite</h1>
      <p className="muted page-sub">Uygulama & web olay akışı (son 200)</p>

      {err && <p className="form-err">{err}</p>}

      {!loading && rows.length > 0 && (
        <div className="stat-grid">
          {Object.entries(counts).map(([k, v]) => (
            <div className="stat-card" key={k}>
              <p className="stat-label">{eventLabel(k)}</p>
              <p className="stat-value">{v}</p>
            </div>
          ))}
        </div>
      )}

      <section className="panel" style={{ marginTop: 24 }}>
        <h2 className="panel-title">Son Olaylar</h2>
        {loading ? (
          <p className="muted">Yükleniyor…</p>
        ) : rows.length === 0 ? (
          <p className="muted">
            Henüz olay verisi yok. Kullanıcılar uygulama ve sitede gezindikçe burada görünecek.
          </p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Olay</th>
                <th>Detay</th>
                <th>Kim</th>
                <th>Kaynak</th>
                <th>Zaman</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => {
                const p = e.properties || {};
                const detail = p.title || p.screen || p.path || "—";
                return (
                  <tr key={e.id}>
                    <td>{eventLabel(e.event_type)}</td>
                    <td className="muted">{detail}</td>
                    <td>
                      <span className={`pill ${e.person_id ? "pill-cyan" : "pill-muted"}`}>
                        {e.person_id ? "Üye" : "Ziyaretçi"}
                      </span>
                    </td>
                    <td className="muted">{e.source}</td>
                    <td className="muted">{fmtDateTime(e.occurred_at)}</td>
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
