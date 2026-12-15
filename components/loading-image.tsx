"use client";

import Image from "next/image";
import { useState, type ComponentProps } from "react";

export default function LoadingImage({ src, className, onLoad, onError, ...props }: ComponentProps<typeof Image>) {
  const [settled, setSettled] = useState<typeof src>();
  // Keep the image visible throughout hydration, including browser cache hits.
  const pending = settled !== src && !(typeof src === "string" && src.startsWith("/logos/"));
  return (
    <Image
      {...props}
      src={src}
      className={pending ? `${className ?? ""} shimmer shimmer-bg` : className}
      onLoad={(event) => { setSettled(src); onLoad?.(event); }}
      onError={(event) => { setSettled(src); onError?.(event); }}
    />
  );
}
