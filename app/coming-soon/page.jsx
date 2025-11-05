"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ComingSoon from "@/components/ui/coming-soon";

function ComingSoonContent() {
  const searchParams = useSearchParams();

  const title = searchParams.get("title") || "Coming Soon";
  const description =
    searchParams.get("description") ||
    "We're working hard to bring you this feature. Stay tuned for updates!";
  const expectedDate = searchParams.get("Q2 2025") || "Q2 2025";

  return (
    <ComingSoon
      title={title}
      description={description}
      expectedDate={expectedDate}
    />
  );
}

export default function ComingSoonPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ComingSoonContent />
    </Suspense>
  );
}
