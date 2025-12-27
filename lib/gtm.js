// Re-export the official sendGTMEvent from @next/third-parties
export { sendGTMEvent } from "@next/third-parties/google";

// Optional: Utility function for tracking page views
// GTM automatically tracks pageviews on client-side navigation,
// but you can manually send pageview events if needed
export const trackPageView = (props = {}) => {
  if (typeof window !== "undefined") {
    window.dataLayer?.push({
      event: "page_view",
      url: window.location.href,
      ...props,
    });
  }
};
