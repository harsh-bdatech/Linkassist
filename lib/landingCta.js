import { sendGTMEvent } from "@/lib/gtm";
import { openAppInNewTab, redirectToApp } from "@/lib/redirect";

// ctaText travels with the call so GTM reports the label the user actually saw.
export function startFreeTrial(section = "Landing", ctaText = "Start free for 7 days") {
  sendGTMEvent({
    event: "cta_click",
    cta_text: ctaText,
    section,
  });
  redirectToApp();
}

export function signInToApp(location = "navigation_bar") {
  sendGTMEvent({
    event: "navigation_to_app",
    location,
  });
  openAppInNewTab("/consent");
}
