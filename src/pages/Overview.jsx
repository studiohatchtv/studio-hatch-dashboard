import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase.js";

export default function Overview() {
  const [stats, setStats] = useState(null);
  const [topContent, setTopContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      const since = new Date(Date.now() - 7 * 86400000).toISOString();
      const [members, subs, ev7, contentViews] = await Promise.all([
        supabase.from("profiles").select("*", { count: "exact", head: true }),
        supabase.from("newsletter_subscribers").select("*", { count: "exact", head: true }),
        supabase.from("events").select("*", { count: "exact", head: true }).gte("occurred_at", since),
        supabase
          .from("events")
          .select("properties")
          .eq("event_type", "content_view")
          .order("occurred_at", { ascending: false })
          .limit(500),
      ]);

      if (members.error) throw members.error;
      setStats({ members: members.count || 0, subs: subs.count || 0, ev7: ev7.count || 0 });

      const counts = {};
      (contentViews.data || []).forEach((e) => {
        const title = e.properties?.title;
        if (title) counts[title] = (counts[title] || 0) + 1;
      });
      setTopContent(Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6));
      setLoading(false);
    })().catch((e) => {
      console.error(e);
      setErr("Veri yüklenemedi. (Yetki ya da bağlantı sorunu olabilir.)");
      setLoading(false);
    });
  }, []);

  const cards = [
    { label: "Toplam Üye", value: stats?.members },
    { label: "Bülten Abonesi", value: stats?.subs },
    { label: "Son 7 Gün Olay", value: stats?.ev7 },
  ];

  return (
    <div className="page">
      <h1>Genel Bakış</h1>
      <p className="muted page-sub">studio HATCH — uygulama & web aktivitesi</p>

      {err && <p className="form-err">{err}</p>}

      <div className="stat-grid">
        {cards.map((c) => (
          <div className="stat-card" key={c.label}>
            <p className="stat-label">{c.label}</p>
            <p className="stat-value">{loading ? "…" : c.value}</p>
          </div>
        ))}
      </div>

      <section className="panel">
        <h2 className="panel-title">En Çok Görüntülenen İçerikler</h2>
        {loading ? (
          <p className="muted">Yükleniyor…</p>
        ) : topContent.length ? (
          <ul className="rank-list">
            {topContent.map(([title, n], i) => (
              <li key={title}>
                <span className="rank-no">{i + 1}</span>
                <span className="rank-title">{title}</span>
                <span className="rank-count">{n} görüntüleme</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted">
            Henüz içerik görüntüleme verisi yok. Üyeler uygulamada sergilere baktıkça burada görünecek.
          </p>
        )}
      </section>
    </div>
  );
}
