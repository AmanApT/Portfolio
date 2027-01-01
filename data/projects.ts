export interface Project {
  /** Its address, /project/<slug>: the same as on the old site, so shared links still work. */
  slug: string;
  name: string;
  /** One line, for the card and for search engines. */
  summary: string;
  about: string;
  image?: { src: string; alt: string };
  does: string[];
  stack: string[];
  live?: { href: string; label: string };
  source?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: "credhill",
    name: "CredHill",
    summary: "GST invoicing and billing for Indian freelancers and small businesses.",
    about:
      "I started CredHill in 2024 and launched it as a product in 2026. I designed it, built it and run it: the invoices, the payments, the stock, the AI drafting and the design system this site borrows.",
    does: [
      "Tax invoices, quotations and proforma invoices, with CGST, SGST and IGST worked out and HSN/SAC codes on every line",
      "Invoice drafts from one sentence, in English or Hinglish, matched to saved clients and items",
      "Clients, stock and payments together, built to hold more than 1,000 records",
      "Dashboards for what is paid, what is overdue, and what each client brings in",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "Kinde", "shadcn/ui", "Tailwind CSS"],
    live: { href: "https://credhill.in", label: "Visit credhill.in" },
  },
  {
    slug: "arcadeX",
    name: "ArcadeX",
    summary: "A game store with payments, seller approvals and live rooms to play in.",
    about:
      "ArcadeX is a marketplace for games. Players browse and buy, sellers list their own games, and admins decide what goes on sale. Friends can talk in a room while they play.",
    image: { src: "/projects/arcadex.webp", alt: "ArcadeX’s home page: a samurai against a red sky, under the words Unlock your inner beast" },
    does: [
      "Checkout through Stripe, tried with more than 100 test purchases",
      "Separate access for players, sellers and admins, with approval for every new game and moderation of users",
      "Live rooms over Socket.io, with chat, voice and video calls during a game",
    ],
    stack: ["Node.js", "Express", "MongoDB", "React", "Redux", "Stripe", "Socket.io"],
    live: { href: "https://arcadex-six.vercel.app", label: "Open ArcadeX" },
    source: "https://github.com/AmanApT/ArcadeX",
  },
  {
    slug: "scribble",
    name: "Scribble",
    summary: "Documents and diagrams side by side, for engineering teams.",
    about: "Scribble puts a markdown editor and a drawing canvas on the same page, so a design and its explanation stay together.",
    image: { src: "/projects/scribble.webp", alt: "Scribble’s home page, with the words Documents and diagrams for engineering teams" },
    does: [
      "Write a document and draw its diagram in one place",
      "Files kept and organised behind a sign-in",
      "Built and deployed by GitHub Actions on every push",
    ],
    stack: ["Next.js", "TypeScript", "Convex", "Kinde", "shadcn/ui", "Tailwind CSS"],
    live: { href: "https://scribble-io-ap.vercel.app/", label: "Open Scribble" },
    source: "https://github.com/AmanApT/Scribble.io",
  },
  {
    slug: "reclaimGreen",
    name: "Reclaim Green",
    summary: "A carbon footprint calculator for people and for industries.",
    about: "Reclaim Green works out how much carbon a person or a factory puts out.",
    image: { src: "/projects/reclaim-green.webp", alt: "Reclaim Green’s home page: a hillside in autumn, with the words It’s time to offset your carbon footprint emissions" },
    does: [
      "Footprints for one person or a whole industry",
      "Estimates from a random forest model, with 90% accuracy",
      "Google sign-in, with the data kept in Firebase",
    ],
    stack: ["React", "Firebase", "Machine learning"],
    // The default branch is only the front end, with made-up results: the model is on main.
    source: "https://github.com/AmanApT/CEmission/tree/main",
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
