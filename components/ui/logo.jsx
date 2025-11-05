"use client";

import Image from "next/image";

export default function Logo({ className = "h-45 w-auto", ...props }) {
  return (
    <Image
      src="/LinkAssistLogo/1.png"
      alt="LinkAssist"
      width={180}
      height={45}
      className={className}
      {...props}
    />
  );
}
