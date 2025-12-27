/**
 * Navigation utility functions
 */

/**
 * Redirect to external URL (subdomain or external site)
 * @param {string} url - The URL to redirect to
 */
export const redirectTo = (url) => {
  if (typeof window !== "undefined") {
    window.location.href = url;
  }
};

/**
 * Redirect to the app subdomain with optional path
 * @param {string} path - Optional path to append (e.g., '/dashboard')
 */
export const redirectToApp = (path = "") => {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";
  const finalUrl = path ? `${appUrl}${path}` : appUrl;
  redirectTo(finalUrl);
};

/**
 * Open URL in new tab
 * @param {string} url - The URL to open
 */
export const openInNewTab = (url) => {
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
};

/**
 * Open app URL in new tab
 * @param {string} path - Optional path to append
 */
export const openAppInNewTab = (path = "") => {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";
  const finalUrl = path ? `${appUrl}${path}` : appUrl;
  openInNewTab(finalUrl);
};
