import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { withBasePath } from "@/lib/utils";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.name,
    description: site.description,
    start_url: withBasePath("/"),
    scope: withBasePath("/"),
    id: withBasePath("/"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#008751",
    lang: "pt-BR",
    icons: [
      {
        src: withBasePath("/brand/polaris-icone-32.png"),
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: withBasePath("/brand/polaris-icone-192.png"),
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: withBasePath("/brand/polaris-icone-512.png"),
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: withBasePath("/brand/polaris-icone-180.png"),
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
