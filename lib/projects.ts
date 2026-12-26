import type { CSSProperties } from "react";

export type Shot = { src: string; width: number; height: number; alt: string; caption?: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  /** One or two sentences, used on the home page card. */
  summary: string;
  /** The first paragraph of the project page. */
  intro: string;
  stack: string[];
  code?: string;
  live?: string;
  /** `true` gives it a full card on the home page. The others are listed under "More builds". */
  featured?: boolean;
  /** Colours of the card and the project page, taken from the project itself. `glow` is lent to the ground. `dark` says the background is a dark one. */
  look: { bg: string; fg: string; glow: string; dark: boolean };
  /** A short silent recording of the site, 1280x800. The poster is its first frame. */
  clip?: { src: string; poster: string; alt: string };
  shots: Shot[];
  did: string[];
};

const rawProjects: Project[] = [
  {
    slug: "hikaya",
    title: "Hikaya",
    kind: "Digital gifts",
    summary:
      "A gift page sent as one link: photos, a song and a message. The customer opens it on any phone and can change it afterwards.",
    intro:
      "Hikaya is a small business of mine. Someone orders a gift over WhatsApp, and what comes back is a link with their own page in it: photos, a song and a message. Templates are rows in the database, so a new design is an entry, not a deploy.",
    stack: ["Next.js", "Supabase", "Cloudflare Pages", "WhatsApp ordering"],
    live: "https://hikaya-story.pages.dev",
    featured: true,
    look: { bg: "#fdf3e6", fg: "#2b1a15", glow: "#f0a3b4", dark: false },
    shots: [
      {
        src: "/work/hikaya.jpg",
        width: 1600,
        height: 1000,
        alt: "Hikaya home page: a cream page with the Arabic headline, a green order button, a pink button for the designs and a phone showing a finished gift",
      },
    ],
    did: [
      "Built the gift itself: photos, a song and a message on one link that opens on a phone.",
      "Templates are database rows, so each site lists its own catalogue without a new build.",
      "The customer changes the gift afterwards with an edit code, and the new password shows in the admin page.",
      "Two separate sites on two Supabase projects, one of them holding real customer gifts.",
    ],
  },
  {
    slug: "nitro-code",
    title: "Nitro Code",
    kind: "Desktop app",
    summary:
      "An AI coding agent for the desktop: describe what you want and it writes, runs and fixes the code in a session you can follow.",
    intro:
      "Nitro Code is my build of the opencode desktop app. I keep my own changes in a small layer on top of upstream, so a new version of opencode is a merge rather than a rewrite. The site is a download page: the product itself is the Windows app.",
    stack: ["Electron", "TypeScript", "React", "GitHub Actions", "Firebase Hosting"],
    code: "https://github.com/instinctai-dev/nitrocode-desktop",
    live: "https://nitro-code.web.app",
    featured: true,
    look: { bg: "#140609", fg: "#f8ecec", glow: "#ff4d5e", dark: true },
    shots: [
      {
        src: "/work/nitro-code.jpg",
        width: 1600,
        height: 1000,
        alt: "Nitro Code site: a dark red page reading Code Faster, Build Smarter, with a screenshot of the app session below",
      },
    ],
    did: [
      "Rebuilt on the latest opencode with my changes kept as a separate layer, so upstream updates stay cheap.",
      "One workflow builds Windows, Linux and macOS, and the download buttons pull the latest release by themselves.",
      "The site deploys from the repo on every push.",
      "Runs on Android through Termux, which is where I use it most.",
    ],
  },
  {
    slug: "fu-lung",
    title: "FU LUNG",
    kind: "Online store",
    summary:
      "An Arabic streetwear store written for the Egyptian market, where the order is finished over WhatsApp.",
    intro:
      "FU LUNG is my own brand. The storefront is Arabic and right to left, the collection is the first thing you see, and the order is finished in WhatsApp where the customer already is.",
    stack: ["React", "Firebase", "WhatsApp ordering"],
    live: "https://fu-lung.web.app",
    featured: true,
    look: { bg: "#0f0e0c", fg: "#f6f2e7", glow: "#e8b04b", dark: true },
    shots: [
      {
        src: "/work/fulung.jpg",
        width: 1600,
        height: 1000,
        alt: "FU LUNG store front: a black page with a large product photo, an Arabic headline, an order-on-WhatsApp button and the collection below",
      },
    ],
    did: [
      "Built the storefront in Arabic, right to left, with the collection and the sizes first.",
      "The order ends in WhatsApp instead of a checkout the customer has to trust.",
      "Products and copy are data, so a new drop is an entry rather than a deploy.",
    ],
  },
  {
    slug: "aerolab",
    title: "AeroLab",
    kind: "3D teaching page",
    summary: "A passenger airliner you can turn, take apart and walk inside in 3D, built for teaching.",
    intro:
      "Most lessons about an aircraft are a diagram. Here the aircraft is a model in the browser: you turn it, open it up and go through it, and the labels stay with the part they belong to.",
    stack: ["Three.js", "WebGL", "JavaScript"],
    live: "https://aerolab-e2m.pages.dev",
    featured: true,
    look: { bg: "#0a1120", fg: "#e6eeff", glow: "#6ea8ff", dark: true },
    shots: [
      {
        src: "/work/aerolab.jpg",
        width: 1600,
        height: 1000,
        alt: "AeroLab: a white airliner on a dark blue grid, with Arabic labels on the wing, the cabin and the tail, and a lesson panel at the bottom",
      },
    ],
    did: [
      "Modelled the aircraft and its parts so a lesson can point at one system at a time.",
      "Turning, opening and section views run in the browser on a phone as well as on a desktop.",
      "Every label is in Arabic, over a 3D scene that stays readable behind it.",
    ],
  },
  {
    slug: "rakiza",
    title: "Rakiza ERP",
    kind: "Factory ERP, demo",
    summary:
      "Factory ERP as an installable web app: production, inventory, purchasing, sales, quality, maintenance and HR.",
    intro:
      "Rakiza is one system for a factory floor instead of seven notebooks: orders in, stock out, purchasing, quality, maintenance and the people who do the work. It is a demo: the modules are built, the factory is not.",
    stack: ["Flutter", "Supabase", "PostgreSQL"],
    live: "https://instinctai-dev.github.io/rakiza-erp/",
    look: { bg: "#f2f7ff", fg: "#10243f", glow: "#4d8cff", dark: false },
    shots: [
      {
        src: "/work/rakiza.jpg",
        width: 1600,
        height: 1000,
        alt: "Rakiza ERP screen: an Arabic dashboard with a chart, counters and a sidebar of modules",
      },
    ],
    did: [
      "Built one app that installs on a phone and on a desktop from the same Flutter code.",
      "Production, stock, purchasing, sales, quality, maintenance and HR share one database.",
      "Arabic interface, right to left, for the people who actually use it.",
    ],
  },
  {
    slug: "dukkan",
    title: "Dukkan",
    kind: "WhatsApp store, demo",
    summary: "Turn WhatsApp into a store: a catalogue on one link, orders in the chat, a dashboard behind it.",
    intro:
      "Dukkan is for the shop that already sells on WhatsApp and keeps its stock in its head. The catalogue is one link the owner shares, and the order arrives as a message he can answer. Demo.",
    stack: ["JavaScript", "Supabase", "WhatsApp"],
    live: "https://instinctai-dev.github.io/dukkan/",
    look: { bg: "#f4fbf6", fg: "#0f2a1d", glow: "#3ec98a", dark: false },
    shots: [
      {
        src: "/work/dukkan.jpg",
        width: 1600,
        height: 1000,
        alt: "Dukkan: a green and white Arabic page with a phone showing the store and a WhatsApp order",
      },
    ],
    did: [
      "Built the catalogue as a link the owner shares, with no app for the customer to install.",
      "Orders land in WhatsApp, and the dashboard behind it keeps the products and the numbers.",
      "Arabic first, with the store looking the same on a phone as on a laptop.",
    ],
  },
  {
    slug: "kalima",
    title: "Kalima Studio",
    kind: "Arabic subtitles, demo",
    summary: "An Arabic-first subtitles and reels studio that runs in the browser: transcribe, edit, burn in, export.",
    intro:
      "Kalima takes a recording and gives back a reel with Arabic subtitles burned in, without an editor to install. Demo.",
    stack: ["React", "Whisper", "Browser APIs"],
    live: "https://instinctai-dev.github.io/kalima-studio/",
    look: { bg: "#f6f2ff", fg: "#221a3a", glow: "#9b7bff", dark: false },
    shots: [
      {
        src: "/work/kalima.jpg",
        width: 1600,
        height: 1000,
        alt: "Kalima Studio: a light page with Arabic headline and a phone showing a purple editor",
      },
    ],
    did: [
      "Transcribes the audio and lines the words up with the video, in Arabic.",
      "The edit and the burn-in happen in the browser, so nothing is uploaded to a server.",
      "Exports the finished reel ready for a phone.",
    ],
  },
  {
    slug: "botforge",
    title: "BotForge",
    kind: "Telegram bot builder, demo",
    summary: "A no-code Telegram bot builder: draw the conversation as a flow, test it, run it on Cloudflare Workers.",
    intro:
      "BotForge lets someone who does not write code draw a bot as boxes and arrows, then run it on Workers for nothing. Demo.",
    stack: ["JavaScript", "Cloudflare Workers", "Telegram Bot API"],
    live: "https://instinctai-dev.github.io/botforge/",
    look: { bg: "#f3f0ff", fg: "#1d1533", glow: "#8b5cf6", dark: false },
    shots: [
      {
        src: "/work/botforge.jpg",
        width: 1600,
        height: 1000,
        alt: "BotForge: a light page with an Arabic headline and a flow of connected bot steps",
      },
    ],
    did: [
      "Draws the conversation as a flow, with the buttons and the answers as nodes.",
      "Runs the finished bot on Cloudflare Workers, where the free plan is enough.",
      "Arabic interface, right to left.",
    ],
  },
  {
    slug: "nitro-school",
    title: "Nitro School",
    kind: "Website",
    summary: "The file library behind my videos: every video has a page with its PDF or pack.",
    intro:
      "People comment a keyword under a video and expect the file. Nitro School is where the file lives: one page per keyword, grouped into course tracks, with the latest videos pulled in by themselves.",
    stack: ["Next.js", "Cloudflare Pages", "Arabic RTL"],
    live: "https://nitro-school.pages.dev",
    look: { bg: "#0b0b0d", fg: "#f3f3f5", glow: "#e0313a", dark: true },
    shots: [
      {
        src: "/work/nitro-school.jpg",
        width: 1600,
        height: 1000,
        alt: "Nitro School home page: a dark page with a red hooded figure and an Arabic headline",
      },
    ],
    did: [
      "Gave every video a page of its own at a stable address, so a comment can point at one file.",
      "Grouped the files into course tracks, with news, products and a videos page that updates with each upload.",
      "Kept it on Cloudflare Pages, where it costs nothing to keep running.",
    ],
  },
  {
    slug: "nova-104",
    title: "NOVA 104",
    kind: "Product landing page",
    summary: "A keyboard landing page where the scroll takes the board apart and puts it back together.",
    intro:
      "NOVA 104 is a product page built around one idea: the keyboard is a 3D object, and the scroll is the hand that opens it.",
    stack: ["Three.js", "GSAP", "JavaScript"],
    live: "https://instinctai-dev.github.io/nova-104/",
    look: { bg: "#0a1410", fg: "#e8fff2", glow: "#7ef0a8", dark: true },
    shots: [
      {
        src: "/work/nova104.jpg",
        width: 1600,
        height: 1000,
        alt: "NOVA 104: a dark green page with a keyboard photographed from above and the words Every press, engineered",
      },
    ],
    did: [
      "Built the whole page around one 3D board that answers to the scroll.",
      "Kept the text short and out of the way, so the product is what moves.",
      "Works on a phone, where the scroll is the only input there is.",
    ],
  },
  {
    slug: "doctools",
    title: "DocTools",
    kind: "Web app",
    summary: "Image and file tools that run in the browser: compress, convert, resize, PDF, QR and ZIP.",
    intro:
      "DocTools is the toolbox I kept needing and could not find in one place: the file never leaves the browser, which is the whole point for someone sending a passport scan.",
    stack: ["Next.js", "PWA", "Browser APIs"],
    live: "https://doctools-five.vercel.app/",
    look: { bg: "#f7f9ff", fg: "#101a2e", glow: "#5b8cff", dark: false },
    shots: [
      {
        src: "/work/doctools.jpg",
        width: 1600,
        height: 1000,
        alt: "DocTools: a white and blue page listing the file tools, with a drop area for images",
      },
    ],
    did: [
      "Every tool runs in the browser, so the file is never uploaded anywhere.",
      "One page for compress, convert, resize, PDF, QR and ZIP instead of six sites.",
      "Installs as a PWA and keeps working with no network.",
    ],
  },
];

/** Every picture gets the base path, so the site works at a domain root and under a project path. */
const P = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const projects: Project[] = rawProjects.map((p) => ({
  ...p,
  shots: p.shots.map((s) => ({ ...s, src: P + s.src })),
  clip: p.clip ? { ...p.clip, src: P + p.clip.src, poster: P + p.clip.poster } : undefined,
}));

/** The project's colours as CSS variables, for an element with the class `look` (globals.css). */
export const lookOf = ({ look }: Project) => ({ "--bg": look.bg, "--fg": look.fg, "--accent": look.glow }) as CSSProperties;

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
