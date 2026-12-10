import { SITE_CONFIG } from "@/constants/site";

export default function manifest() {
  return {
    name: `${SITE_CONFIG.name} — AI, Software & Cloud`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.seoDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
