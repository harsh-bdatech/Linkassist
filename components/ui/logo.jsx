"use client";

import Image from "next/image";

export default function Logo({ className = "", ...props }) {
  return (
    <Image
      src="/LinkAssistLogo/1.png"
      alt="LinkAssist"
      width={180}
      height={45}
      className={className}
      style={{ width: "auto", height: "auto" }}
      loading="eager"
      {...props}
    />
  );
}
