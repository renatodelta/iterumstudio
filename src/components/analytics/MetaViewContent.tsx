"use client";

import { useEffect } from "react";
import { trackMetaPixel } from "@/components/analytics/MetaPixel";

export function MetaViewContent({
  niche,
  label,
}: {
  niche: "BEAUTY" | "EDUCATION" | "HEALTH";
  label: string;
}) {
  useEffect(() => {
    trackMetaPixel("ViewContent", {
      content_category: niche,
      content_name: label,
    });
  }, [niche, label]);

  return null;
}
