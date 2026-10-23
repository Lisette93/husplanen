import type { MetadataRoute } from "next";

/**
 * QA-27: webbmanifest så att Husplanen går att installera som app på
 * hemskärmen. Färgerna är designtokens (app/globals.css): grön yta, ljus
 * bakgrund. Ikonerna i public/ är Hem-ikonen på grönt, ritad med marginal så
 * att de också fungerar som maskerbara ikoner.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Husplanen",
    short_name: "Husplanen",
    description: "Husplanen — håller koll på huset, tillsammans.",
    lang: "sv",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f5efe4",
    theme_color: "#3a5a40",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
