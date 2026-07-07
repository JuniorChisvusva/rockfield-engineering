import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rockfield Engineering",
    short_name: "Rockfield",
    description: "Premium industrial engineering supply and support in Zimbabwe.",
    start_url: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#0066CC",
    icons: [
      {
        src: "/file.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
