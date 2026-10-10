/**
 * Navigation utility functions
 */

/** Canonical marketing host. www and the bare domain must 301 here; every canonical and llms.txt link uses it. */
export const SITE_URL = "https://linkassist.ai";

/** Base URL of the app subdomain. Every app link resolves from here. */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.linkassist.ai";

/**
 * Build an absolute app URL
 * @param {string} path - Optional path to append (e.g., '/dashboard')
 */
export const appUrl = (path = "") => (path ? `${APP_URL}${path}` : APP_URL);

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
  redirectTo(appUrl(path));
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
  openInNewTab(appUrl(path));
};
