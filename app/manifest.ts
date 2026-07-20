import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Beautiful Words — A Lexicon of Lovely Language",
    short_name: "Beautiful Words",
    description:
      "An illustrated lexicon of rare and beautiful words, explained simply.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf3e3",
    theme_color: "#a9762f",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/social-homescreen.png",
        sizes: "129x141",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
