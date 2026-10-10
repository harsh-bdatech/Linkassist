import LandingPageV2 from "@/components/landingpage/LandingPageV2";
import { faqLd, ldJson, pageMeta, softwareLd } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/",
  title: "LinkAssist - Your LinkedIn Team. Inside One Software.",
  description:
    "LinkAssist replaces the work of a LinkedIn strategist, researcher, writer, editor and engagement manager with one platform - so founders build authority, stay consistent and attract inbound clients.",
});

export default function LandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(softwareLd(), faqLd()) }} />
      <LandingPageV2 />
    </>
  );
}
