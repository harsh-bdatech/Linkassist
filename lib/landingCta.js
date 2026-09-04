import { sendGTMEvent } from "@/lib/gtm";
import { openAppInNewTab, redirectToApp } from "@/lib/redirect";

export function startFreeTrial(section = "Landing") {
  sendGTMEvent({
    event: "cta_click",
    cta_text: "Start free for 7 days",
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
