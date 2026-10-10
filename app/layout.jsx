import { Bricolage_Grotesque, Geist_Mono, Newsreader } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MotionProvider from "@/components/MotionProvider";
import { SITE_URL } from "@/lib/redirect";
import { SITE_DESCRIPTION, ldJson, organizationLd, websiteLd } from "@/lib/seo";

// The brand sans. Swap the loader here and the whole site follows.
const brandSans = Bricolage_Grotesque({
  variable: "--font-sans-brand",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const serifAccentFont = Newsreader({
  variable: "--font-serif-accent",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "LinkAssist - Your LinkedIn Team. Inside One Software.",
  description: SITE_DESCRIPTION,
  applicationName: "LinkAssist",
  openGraph: { siteName: "LinkAssist", type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  verification: { yandex: "39fc807962616a99" },
};

export default function RootLayout({ children }) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-W8G5RS87";

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${brandSans.variable} ${geistMono.variable} ${serifAccentFont.variable}`}
    >
      <GoogleTagManager gtmId={gtmId} />
      <body className="antialiased" suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(organizationLd(), websiteLd()) }} />
        <MotionProvider>{children}</MotionProvider>
        <Toaster />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
