// Sends an event to Google Analytics, if it is switched on (site.googleAnalyticsId).
// Safe to call anywhere in the browser: it does nothing when Analytics is not loaded.
type Gtag = (command: "event", name: string, params?: Record<string, string | number>) => void;

export function track(name: string, params?: Record<string, string | number>) {
  const gtag = typeof window === "undefined" ? undefined : (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", name, params);
}
