// Brevo "kontrol merkezi" — kampanya tasarımı/gönderimi/otomasyon Brevo'da yapılır.
// Gerçek iframe gömme mümkün değil (Brevo X-Frame-Options ile engeller), bu yüzden
// her kart Brevo'nun doğru bölümünü yeni sekmede açar.
// NOT: Brevo zaman zaman URL yapısını değiştirebilir; bir link yanlış bölüme
// giderse buradaki adresi güncelleyin (yine de Brevo girişe/panele düşürür).
const BREVO = {
  home: "https://app.brevo.com/",
  newCampaign: "https://app.brevo.com/marketing-campaigns/classic/create",
  campaigns: "https://app.brevo.com/marketing-campaigns/list",
  automation: "https://app.brevo.com/automation/list",
  contacts: "https://app.brevo.com/contact/list",
  templates: "https://app.brevo.com/marketing-campaigns/templates",
  stats: "https://app.brevo.com/statistics/email",
};

const LINKS = [
  {
    href: BREVO.newCampaign,
    title: "Yeni Kampanya",
    desc: "Sürükle-bırak ile e-posta tasarla ve gönder",
    icon: "M22 2 11 13 M22 2 15 22 11 13 2 9z",
  },
  {
    href: BREVO.automation,
    title: "Otomasyon / Akışlar",
    desc: "Tetikleyici tabanlı canlı akışlar (journey)",
    icon: "M4 6h16 M4 12h16 M4 18h10",
  },
  {
    href: BREVO.contacts,
    title: "Kişiler & Listeler",
    desc: "Aboneler otomatik 'Website & App' listesine (#3) senkronlanıyor",
    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M23 21v-2a4 4 0 0 0-3-3.87",
  },
  {
    href: BREVO.campaigns,
    title: "Kampanyalar",
    desc: "Gönderilen ve taslak kampanyalar",
    icon: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  },
  {
    href: BREVO.templates,
    title: "Şablonlar",
    desc: "Tekrar kullanılabilir e-posta şablonları",
    icon: "M3 3h18v4H3z M3 10h11v11H3z M18 10h3v11h-3z",
  },
  {
    href: BREVO.stats,
    title: "Raporlar",
    desc: "Açılma, tıklama ve dönüşüm istatistikleri",
    icon: "M3 3v18h18 M7 14l4-4 3 3 5-6",
  },
];

export default function Campaigns() {
  return (
    <div className="page">
      <h1>Kampanyalar</h1>
      <p className="muted page-sub">Brevo kontrol merkezi</p>

      <div className="info-banner">
        Kampanya tasarımı, gönderimi ve otomatik akışlar <b>Brevo</b>'da yapılır.
        Abone senkronu otomatik çalışıyor — siteden ve uygulamadan gelen her kayıt
        anında <b>Website&nbsp;&amp;&nbsp;App&nbsp;(#3)</b> listesine düşer. Aşağıdaki
        kartlar Brevo'nun ilgili bölümünü yeni sekmede açar.
      </div>

      <div className="link-grid">
        {LINKS.map((l) => (
          <a key={l.title} className="link-card" href={l.href} target="_blank" rel="noreferrer">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d={l.icon} />
            </svg>
            <div>
              <p className="link-title">{l.title}</p>
              <p className="link-desc">{l.desc}</p>
            </div>
            <span className="link-arrow">↗</span>
          </a>
        ))}
      </div>

      <a className="btn" href={BREVO.home} target="_blank" rel="noreferrer" style={{ marginTop: 24, display: "inline-block" }}>
        Brevo ana paneli aç ↗
      </a>
    </div>
  );
}
