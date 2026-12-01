import { Fragment, useEffect, useMemo, useState } from "react";
import { supabase } from "../lib/supabase.js";

// Pazarlama Listesi: Passo + Flow kiosk + Web bülteni + HATCH'e Katıl birleşik kişi listesi (tablo: pazarlama_kisileri)
// Flow'daki yeni kiosk/web/başvuru kayıtları otomatik düşer (studio-hatch-web/supabase/pazarlama-senkron.sql)
const SOURCES = ["Passo", "Flow kiosk", "Web bülteni", "HATCH'e Katıl"];
const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("tr-TR") : "");
const fmtTL = (n) => (Number(n) ? Number(n).toLocaleString("tr-TR", { maximumFractionDigits: 0 }) + " ₺" : "–");
const norm = (s) => (s || "").toLocaleLowerCase("tr-TR");

function toCSV(rows) {
  const cols = [
    ["id", "Kişi ID"], ["ad", "Ad Soyad"], ["email", "E-posta"], ["email2", "Diğer e-posta"], ["telefon", "Telefon"],
    ["kaynak", "Kaynak"], ["izin_eposta", "E-posta izni"], ["izin_sms", "SMS izni"], ["bilet_sayisi", "Passo bilet"],
    ["harcama", "Passo harcama"], ["etkinlikler", "Etkinlikler"], ["ilgi", "İlgi alanları"], ["basvuru", "Başvuru"],
    ["cinsiyet", "Cinsiyet"], ["sehir", "Şehir"], ["ilk_kayit", "İlk kayıt"], ["son_temas", "Son temas"], ["notlar", "Not"],
  ];
  const cell = (v) => {
    if (v === true) return "Evet";
    if (v === false) return "Hayır";
    const s = v == null ? "" : String(v);
    return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return "﻿" + [cols.map((c) => c[1]).join(";"), ...rows.map((r) => cols.map((c) => cell(r[c[0]])).join(";"))].join("\n");
}

export default function Contacts() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [src, setSrc] = useState("");
  const [izin, setIzin] = useState("");
  const [open, setOpen] = useState(null);

  useEffect(() => {
    supabase
      .from("pazarlama_kisileri")
      .select("*")
      .order("son_temas", { ascending: false })
      .then(({ data, error }) => {
        if (error) setErr(/does not exist|schema cache/i.test(error.message) ? "Tablo henüz kurulmamış (pazarlama-kisileri SQL'ini çalıştırın)." : "Veri yüklenemedi.");
        else setRows(data || []);
        setLoading(false);
      });
  }, []);

  const list = useMemo(() => {
    const t = norm(q.trim());
    return rows.filter((r) => {
      if (src && !(r.kaynak || "").includes(src)) return false;
      if (izin === "eposta" && !r.izin_eposta) return false;
      if (izin === "sms" && !r.izin_sms) return false;
      if (izin === "yok" && (r.izin_eposta || r.izin_sms)) return false;
      if (!t) return true;
      return [r.ad, r.email, r.email2, r.telefon, r.ilgi, r.etkinlikler, r.basvuru, r.sehir].some((v) => norm(v).includes(t));
    });
  }, [rows, q, src, izin]);

  const cards = [
    { label: "Tekil kişi", value: rows.length },
    { label: "E-posta izni", value: rows.filter((r) => r.izin_eposta).length },
    { label: "SMS izni", value: rows.filter((r) => r.izin_sms).length },
    { label: "Passo müşterisi", value: rows.filter((r) => (r.kaynak || "").includes("Passo")).length },
  ];

  const download = () => {
    const blob = new Blob([toCSV(list)], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `pazarlama-listesi-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="page">
      <h1>Pazarlama Listesi</h1>
      <p className="muted page-sub">Passo, Flow kiosk, web bülteni ve HATCH'e Katıl kayıtları · yeni kayıtlar otomatik düşer · mükerrerler birleştirilmiş</p>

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
        <div className="ct-toolbar">
          <input className="ct-input" placeholder="Ara: ad, e-posta, telefon, ilgi…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="ct-input" value={src} onChange={(e) => setSrc(e.target.value)}>
            <option value="">Tüm kaynaklar</option>
            {SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <select className="ct-input" value={izin} onChange={(e) => setIzin(e.target.value)}>
            <option value="">Tüm izinler</option>
            <option value="eposta">E-posta izni var</option>
            <option value="sms">SMS izni var</option>
            <option value="yok">İzin yok</option>
          </select>
          <button className="btn" onClick={download} disabled={!list.length}>CSV indir ({list.length})</button>
        </div>

        {loading ? (
          <p className="muted">Yükleniyor…</p>
        ) : list.length === 0 ? (
          <p className="muted">{rows.length ? "Filtreye uyan kişi yok." : "Henüz kayıt yok."}</p>
        ) : (
          <div className="ct-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Kişi</th>
                  <th>İletişim</th>
                  <th>Kaynak</th>
                  <th>İzin</th>
                  <th>Passo</th>
                  <th>Son temas</th>
                </tr>
              </thead>
              <tbody>
                {list.map((r) => (
                  <Fragment key={r.id}>
                    <tr className="ct-row" onClick={() => setOpen(open === r.id ? null : r.id)}>
                      <td>
                        <b>{r.ad}</b>
                        {r.notlar && <span className="ct-flag" title={r.notlar}> ●</span>}
                        <div className="muted ct-sub">{r.id}{r.sehir ? ` · ${r.sehir}` : ""}</div>
                      </td>
                      <td>
                        {r.email || <span className="muted">—</span>}
                        <div className="muted ct-sub">{r.telefon}</div>
                      </td>
                      <td>
                        {(r.kaynak || "").split(" + ").map((s) => (
                          <span key={s} className={`pill ${s === "Passo" ? "pill-cyan" : s === "Flow kiosk" ? "pill-gold" : s === "Web bülteni" ? "pill-green" : "pill-muted"}`} style={{ marginRight: 4 }}>{s}</span>
                        ))}
                      </td>
                      <td className="ct-sub">
                        <span className={r.izin_eposta ? "ct-yes" : "ct-no"}>E-posta</span>{" "}
                        <span className={r.izin_sms ? "ct-yes" : "ct-no"}>SMS</span>
                      </td>
                      <td className="ct-sub">{r.bilet_sayisi ? `${r.bilet_sayisi} bilet · ${fmtTL(r.harcama)}` : <span className="muted">–</span>}</td>
                      <td className="muted ct-sub">{fmtDate(r.son_temas)}</td>
                    </tr>
                    {open === r.id && (
                      <tr className="ct-detail">
                        <td colSpan={6}>
                          <dl>
                            {r.etkinlikler && <><dt>Etkinlikler</dt><dd>{r.etkinlikler}</dd></>}
                            {r.ilgi && <><dt>İlgi alanları</dt><dd>{r.ilgi}</dd></>}
                            {r.basvuru && <><dt>HATCH'e Katıl</dt><dd>{r.basvuru}</dd></>}
                            {r.email2 && <><dt>Diğer e-posta</dt><dd>{r.email2}</dd></>}
                            {(r.cinsiyet || r.dogum_tarihi) && <><dt>Profil</dt><dd>{[r.cinsiyet, r.dogum_tarihi && `Doğum: ${fmtDate(r.dogum_tarihi)}`].filter(Boolean).join(" · ")}</dd></>}
                            <dt>Kayıt</dt><dd>İlk: {fmtDate(r.ilk_kayit)} · Son: {fmtDate(r.son_temas)}</dd>
                            {r.notlar && <><dt>Not</dt><dd className="ct-note">{r.notlar}</dd></>}
                          </dl>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
