<div align="center">

<img src="./social-share.png" alt="Beautiful Words — Simple, Curated Literature" width="480" />

# 📖 Beautiful Words

### A lexicon of lovely language, explained the way a friend would explain it — not a dictionary.

### 🔗 [**Live Demo → gloss-navy.vercel.app**](https://gloss-navy.vercel.app/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-visit_site-a9762f.svg?style=for-the-badge&logo=vercel&logoColor=white)](https://gloss-navy.vercel.app/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<a href="https://play.google.com/store/apps/details?id=com.raimonvibe.beautiful_words">
  <img alt="Get it on Google Play" height="80"
       src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png">
</a>

</div>

---

## ✨ What is this?

**Beautiful Words** is a small, cozy digital lexicon — 134 rare, rich, and often-forgotten English words, each rewritten in **plain, human language** instead of stiff dictionary-speak. Every entry pairs the traditional definition with a warm, easy-to-grasp explanation, a real example sentence, a pronunciation guide, and a category tag — so a word like *garrulous* stops being intimidating and just becomes "won't stop chatting about trivial stuff."

It's built to feel like flipping through a well-loved book: parchment gradients, calligraphy flourishes, serif type, and a quiet, uncluttered layout — while still being a fully modern, responsive, installable web app under the hood.

## 📚 Table of Contents

- [Features](#-features)
- [Tech Stack](#%EF%B8%8F-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [How the Smart Search Works](#-how-the-smart-search-works)
- [Speech Mode](#-speech-mode)
- [Design System](#-design-system)
- [Progressive Web App & Social Sharing](#-progressive-web-app--social-sharing)
- [Available Scripts](#-available-scripts)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

- 📖 **134 words**, each with a dictionary definition *and* a rewritten, friendly, plain-English explanation
- 🔍 **Smart, in-depth search** — fuzzy-matches word names, meanings, and example sentences, and understands multi-word descriptive queries like *"a beggar"* or *"sudden burst of anger"*
- 🔊 **Speech Mode** — a floating bottom-right control that reads any word's meaning aloud using the Web Speech API, with adjustable reading speed
- 🌗 **Dark mode** toggle with system-preference detection, persisted across visits
- ❤️ **Favorites** — save words to revisit later, kept in your browser's local storage
- 📅 **Word of the Day** — a new featured word every day, deterministically picked by date
- 🎲 **"Surprise me"** — jump to a random word from the current filtered set
- 🏷️ **Category filters** — 14 tags spanning speech, character, vice & virtue, knowledge, religion, conflict, and more
- 📊 **Progress tracking** — a subtle bar showing how many words you've explored so far
- 📋 **Copy to clipboard** and keyboard shortcuts (press `/` to jump to search)
- 🖌️ **Nostalgic, hand-drawn feel** — gradient parchment palette, calligraphy corner flourishes, and serif/script typography
- 📱 **Fully responsive**, installable as a home-screen app on iOS and Android
- ♿ **Accessible** — semantic roles, keyboard navigation, focus handling, and `prefers-reduced-motion` support

## 🛠️ Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Icons | [lucide-react](https://lucide.dev/) |
| Search | [Fuse.js](https://www.fusejs.io/) (fuzzy + weighted multi-field search) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Speech | Web Speech API (`SpeechSynthesis`) |
| Fonts | Playfair Display · Cormorant Garamond · Tangerine (via `next/font/google`) |

## 🚀 Getting Started

**Prerequisites:** Node.js 18.18+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/stefan123-physics/gloss.git
cd gloss

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. That's it — no environment variables or external services are required to run the app locally.

## 📁 Project Structure

```
gloss/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, theme provider
│   ├── page.tsx             # Home page composition
│   ├── globals.css          # Theme tokens, gradients, decorative styles
│   ├── manifest.ts          # Web App Manifest (Add to Home Screen)
│   ├── favicon.ico          # Browser tab icon
│   ├── apple-icon.png       # iOS home-screen icon
│   └── opengraph-image.png  # twitter-image.png  →  social share previews
├── components/               # UI building blocks (SearchBar, WordCard, SpeechFAB, …)
├── hooks/                     # useLocalStorageSet — favorites & explored-word tracking
├── lib/
│   ├── words.ts              # The full word dataset + categories
│   └── search.ts             # Fuse.js index + smart multi-pass search
├── content/                   # Original source word list (reference only)
└── public/                    # Static assets
```

## 🔍 How the Smart Search Works

A plain fuzzy search over a single query string is easy to fool — search engines that treat `"talks too much"` as one literal phrase often miss the word you actually mean. `lib/search.ts` runs a **two-pass search**:

1. The full query is matched as one phrase (rewards near-exact matches).
2. Each significant word in the query (stopwords like *the*, *a*, *of* removed) is matched independently against the word name, definition, friendly explanation, example sentence, and tags.

Results are then ranked by how many terms matched and how strong those matches were — so a descriptive query like `"a beggar"` correctly surfaces *Mendicant* first, even though the word itself never appears in the query.

## 🔊 Speech Mode

Click the floating button in the bottom-right corner to turn on **Speech Mode**. While it's active:

- Tapping any word card reads its meaning aloud instead of opening the detail view — great for hands-free browsing.
- A small control panel lets you adjust the reading speed (Slow / Normal / Fast) and stop playback at any time.
- Every word's detail view also has its own dedicated "Read aloud" button, speech mode on or off.
- The detail view reads the whole entry: the word, its pronunciation, part of speech, plain words, definition and example sentence.
- The control panel lets you pick an English voice; speed and voice are remembered. Apple's novelty voices (Bubbles, Junior, Zarvox, …) are left out.

The speech rules (`lib/speech.ts`) are ported from **Gloss**, the Flutter edition of this lexicon. For example, the pronunciation guide is handed to the voice in lower case, with a few syllables respelled, so `HEB-ih-tood` is said rather than spelled "aitch ee bee".

## 🎨 Design System

The look is built around a **nostalgic, hand-bound-book** feeling:

- Linear gradients moving from gold → wine → plum (light mode) and deep navy → plum → amber (dark mode)
- Hand-drawn SVG calligraphy flourishes in each corner, plus a thin gilded frame line — automatically hidden on small screens to stay uncluttered
- A layered type system: **Playfair Display** for headings, **Cormorant Garamond** for body text, and **Tangerine** for script accents
- A subtle paper-grain texture and soft card shadows for depth without noise

## 📱 Progressive Web App & Social Sharing

- `app/favicon.ico` — multi-resolution browser tab icon
- `app/apple-icon.png` + `app/manifest.ts` — lets the site be added to an iOS or Android home screen with a proper name, icon, and theme color
- `app/opengraph-image.png` / `app/twitter-image.png` — the image shown automatically when a link to the site is shared on social media, Slack, Discord, or messaging apps

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## 🤝 Contributing

This is a personal lexicon project, but suggestions, corrections, and new words are always welcome:

1. Fork the repository
2. Create a branch (`git checkout -b add-new-words`)
3. Add your changes to `lib/words.ts`
4. Open a pull request

## 📄 Licence

This repository carries **two licences**, and which applies depends on whether you are
looking at code or at writing.

| | Licence | Covers |
| --- | --- | --- |
| **Code** | MIT — [`LICENSE`](./LICENSE) | The TypeScript and React source: components, hooks, routing, styling, the search implementation in `lib/search.ts`, and the build configuration |
| **Content** | All rights reserved — [`CONTENT-LICENSE`](./CONTENT-LICENSE) | The lexicon itself: the definitions, plain-word explanations, example sentences and pronunciations in `lib/words.ts`, the source document in `content/`, and the original artwork |

In short: **the code is yours to reuse, the writing is not.** Note that `lib/` holds both —
`words.ts` is content, `search.ts` is code.

Reading the site carries the ordinary right to read and study its content, and nothing here
removes your rights of quotation under applicable copyright law — see §4 of
[`CONTENT-LICENSE`](./CONTENT-LICENSE). Contributions of new entries are welcome under
[Contributing](#-contributing) and are accepted under the content licence.

Third-party material keeps its own licence and is covered by neither of the above: the
framework default assets (`next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`)
belong to their own authors, as do the packages in `package.json`.

Licensing enquiries, including translation and educational use: [Stefan Baudoin on LinkedIn](https://www.linkedin.com/in/stefan-raimon-baudoin/)

<div align="center">

Made with ❤️ and a love of language, by [**Stefan Baudoin**](https://github.com/stefan123-physics)

</div>
