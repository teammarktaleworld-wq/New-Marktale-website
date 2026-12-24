type Params = Record<string, string | number | undefined>;

/** Sends one event to Google Analytics 4. Never include names, emails or phone numbers. */
export function track(event: string, params: Params = {}) {
  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.('event', event, params);
}

/** GA4's standard event for an enquiry. Mark it as a key event in Analytics to count leads. */
export const trackLead = (source: string, params: Params = {}) => track('generate_lead', { lead_source: source, ...params });
