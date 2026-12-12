import { sendGTMEvent } from "@/lib/gtm";
import { openAppInNewTab, redirectToApp } from "@/lib/redirect";
import { TRIAL_CTA } from "@/lib/landingCopy";

// ctaText travels with the call so GTM reports the label the user actually saw.
export function startFreeTrial(section = "Landing", ctaText = TRIAL_CTA) {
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
