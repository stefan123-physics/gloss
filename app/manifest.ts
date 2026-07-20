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
        src: "/homescreen-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
