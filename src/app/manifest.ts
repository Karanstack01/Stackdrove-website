import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
    short_name: SITE_CONFIG.company,
    description: SITE_CONFIG.primaryPositioning,
    start_url: "/",
    display: "standalone",
    background_color: "#F5F4EC",
    theme_color: "#263F35",
    icons: [
      {
        src: "/favicons/stackdrove-favicon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicons/stackdrove-favicon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
