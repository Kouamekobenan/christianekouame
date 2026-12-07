import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brandName} — ${siteConfig.shortName}`,
    short_name: siteConfig.shortName,
    description: siteConfig.baseline,
    start_url: "/fr",
    display: "standalone",
    background_color: "#14263B",
    theme_color: "#14263B",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
