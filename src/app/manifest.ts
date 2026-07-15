import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Storage Tracker",
    short_name: "Storage",
    description: "Track what's in your storage boxes and find it fast.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#2563eb",
    icons: [{ src: "/icon", sizes: "512x512", type: "image/png" }],
  };
}
