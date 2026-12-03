// Privacy-friendly analytics via GoatCounter (no cookies, no personal data).
// Off unless VITE_GOATCOUNTER_CODE is set in .env (see README).
const code = import.meta.env.VITE_GOATCOUNTER_CODE;

export function initAnalytics() {
  if (!code) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.appendChild(s);
}

// Records which parts of the site people actually use, e.g. "resume-opened" or "object/pc".
const seen = new Set();
export function track(event) {
  if (!code || seen.has(event)) return; // count each event once per visit
  seen.add(event);
  const send = () => window.goatcounter?.count?.({ path: event, title: event, event: true });
  if (window.goatcounter?.count) send();
  else setTimeout(send, 1500);
}
