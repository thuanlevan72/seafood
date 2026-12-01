declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackPageView(path: string, ga4Id?: string, title?: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (!ga4Id) return;
  window.gtag('config', ga4Id, {
    page_path: path,
    page_title: title || document.title
  });
}

export function trackConversionEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  window.gtag('event', eventName, params || {});
}
