import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AFFAN.DEV — Mohammed Affan Ali",
    short_name: "AFFAN.DEV",
    description:
      "Immersive 3D developer portfolio of Mohammed Affan Ali — AI/ML Engineer & Software Developer.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f7fc",
    theme_color: "#f4f7fc",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
