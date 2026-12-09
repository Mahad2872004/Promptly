/**
 * Vercel Web Analytics, without the npm package: the same queue + script the
 * package injects. Cookieless, so no consent banner is needed. Pageviews,
 * including client-side route changes, are tracked by the script itself.
 *
 * Turn it on in Vercel: Project → Analytics → Enable. Custom events (below)
 * are recorded on Vercel Pro; on Hobby they are ignored harmlessly.
 */
import { BOOKING_URL } from "../content/navigation";

type EventData = Record<string, string | number | boolean | null>;
type VaFn = (...params: unknown[]) => void;

declare global {
  interface Window {
    va?: VaFn;
    vaq?: unknown[][];
  }
}

const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0)$/;

function isLive() {
  return import.meta.env.PROD && typeof window !== "undefined" && !LOCAL_HOST.test(window.location.hostname);
}

/** Record a conversion, e.g. track("Brief sent"). No-op outside the live site. */
export function track(name: string, data?: EventData) {
  window.va?.("event", { name, ...(data ? { data } : {}) });
}

/** Outbound contact links are tracked centrally rather than in every component. */
function onClick(event: MouseEvent) {
  const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!link) return;
  const href = link.href;
  const from = window.location.pathname;
  if (href.startsWith("https://wa.me/")) track("WhatsApp click", { from });
  else if (href.startsWith(BOOKING_URL)) track("Booking click", { from });
  else if (href.startsWith("mailto:")) track("Email click", { from });
}

export function initAnalytics() {
  if (!isLive() || window.va) return;
  window.va = (...params: unknown[]) => {
    (window.vaq = window.vaq || []).push(params);
  };
  const script = document.createElement("script");
  script.src = "/_vercel/insights/script.js";
  script.defer = true;
  document.head.appendChild(script);
  document.addEventListener("click", onClick, { capture: true });
}
