import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Tangerine } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DecorativeFrame } from "@/components/DecorativeFrame";
import { PrayerChat } from "@/components/PrayerChat";
import { SHOW_CHATBOT, SITE_URL } from "@/lib/site";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Beautiful Words — A Lexicon of Lovely Language",
  description:
    "An illustrated lexicon of rare and beautiful words, explained simply — with plain-English meanings, examples, a smart search, and a read-aloud speech mode.",
  keywords: [
    "beautiful words",
    "vocabulary",
    "rare words",
    "word definitions",
    "lexicon",
    "word of the day",
  ],
  openGraph: {
    title: "Beautiful Words — A Lexicon of Lovely Language",
    description:
      "An illustrated lexicon of rare and beautiful words, explained simply.",
    siteName: "Beautiful Words",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beautiful Words — A Lexicon of Lovely Language",
    description:
      "An illustrated lexicon of rare and beautiful words, explained simply.",
  },
  appleWebApp: {
    title: "Beautiful Words",
    statusBarStyle: "default",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${playfair.variable} ${cormorant.variable} ${tangerine.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <DecorativeFrame />
          <div className="relative z-10 flex flex-col min-h-full">{children}</div>
        </ThemeProvider>
        {SHOW_CHATBOT && <PrayerChat />}
      </body>
    </html>
  );
}
