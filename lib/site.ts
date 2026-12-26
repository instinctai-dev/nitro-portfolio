export const site = {
  name: "Mohamed Nitro",
  fullName: "Mohamed Nitro",
  role: "Developer",
  city: "Cairo, Egypt",
  email: "mohamed.nitro.dev@gmail.com",
  github: "https://github.com/mohamedghanem-dev",
  whatsapp: "https://wa.me/201095097334",
} as const;

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export const facts = [
  { label: "Based in", value: "Cairo, Egypt" },
  { label: "Builds", value: "Arabic-first websites, stores, bots and desktop apps" },
  { label: "So far", value: "15 projects, 12 of them open in a browser" },
] as const;

/**
 * Tools are keys of lib/icons.ts; skills without a logo of their own go in `also`.
 * `sheet` is the layer of the drawing beside the list that belongs to the group.
 */
export const skills = [
  {
    title: "Languages",
    line: "The languages I actually ship code in.",
    sheet: "page",
    tools: ["javascript", "typescript", "dart", "python"],
    also: "SQL, Bash and shell",
    seen: ["hikaya", "rakiza"],
  },
  {
    title: "Front end",
    line: "Arabic-first interfaces, motion and 3D on the web.",
    sheet: "page",
    tools: ["react", "nextjs", "tailwind", "three"],
    also: "Vite, PWA and service workers, WebGL, right-to-left layouts",
    seen: ["hikaya", "nitro-school"],
  },
  {
    title: "Back end and data",
    line: "The databases and the APIs behind the products.",
    sheet: "api",
    tools: ["supabase", "firebase", "sqlite", "mongodb"],
    also: "Node.js, REST APIs and webhooks, WhatsApp ordering, row-level rules",
    seen: ["hikaya", "dukkan"],
  },
  {
    title: "Desktop and mobile",
    line: "Apps that install, and keep working with no network.",
    sheet: "data",
    tools: ["electron", "flutter"],
    also: "Windows desktop builds, Android builds, offline storage, Termux",
    seen: ["nitro-code", "rakiza"],
  },
  {
    title: "Cloud and delivery",
    line: "Where the projects run, and how they get there.",
    sheet: "all",
    tools: ["cloudflare", "vercel", "docker", "git", "github"],
    also: "GitHub Actions, Linux, Pages and Workers",
    seen: ["nitro-code", "nitro-school"],
  },
  {
    title: "Bots and AI",
    line: "Telegram, speech models and agent tooling.",
    sheet: "all",
    tools: ["telegram"],
    also: "WhatsApp ordering and APIs, Whisper and LLM agents, n8n workflows",
    seen: ["botforge", "nitro-code"],
  },
] as const;

/** Degrees and diplomas get a large sheet each. `parts` draws the time they took, one block per year or month. */
export const education = [] as const;

export type Certificate = {
  title: string;
  from: string;
  /** For example "March 2027". */
  when: string;
  /** A picture of the certificate in public/certificates, with its real size. It opens large when clicked. */
  image?: { src: string; width: number; height: number };
  /** The page where the certificate can be checked. */
  link?: string;
};

/** Newest first. The part of the page for them appears with the first one you add here. */
export const certificates: Certificate[] = [];

/** Listed under "More builds", after any project in lib/projects.ts that is not `featured`. No `href`: nothing to open. */
export const smallBuilds = [
  { title: "MallPOS", text: "An offline point of sale for Windows: selling, stock, customers, reports. No public link.", image: "/work/mallpos.webp", width: 900, height: 506 },
  { title: "Masrofi", text: "An offline Android expense tracker with budgets, reports and PDF export. No public link.", image: "/work/masrofi.webp", width: 900, height: 506 },
  { title: "Podcast Video Bot", text: "A Telegram bot that sends podcast episodes as native videos.", image: "/work/podcastbot.webp", width: 900, height: 506, href: "https://t.me/VideoHosting66bot" },
] as const;

/** Set NEXT_PUBLIC_SITE_URL once the site has its own domain. */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
);
