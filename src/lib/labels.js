// Human labels for event types (TR).
export const EVENT_LABELS = {
  page_view: "Sayfa görüntüleme",
  time_on_page: "Sayfada kalma",
  screen_view: "Ekran görüntüleme",
  content_view: "İçerik görüntüleme",
  exhibition_visit: "Sergi ziyareti",
};

export const eventLabel = (t) => EVENT_LABELS[t] || t;

export function fmtDateTime(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("tr-TR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}
