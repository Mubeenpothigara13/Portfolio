const GITHUB = "https://github.com/Mubeenpothigara13";

// `visual` picks the illustrated mockup in components/ProjectVisual.jsx.
// Add `img: "/screenshot.png"` (file in /public) to show a real screenshot instead,
// and `live: "https://..."` to show a Live Demo button.
export const projects = [
  {
    id: "bizpilot",
    title: "BizPilot AI",
    category: "Billing & Analytics Software",
    year: "2025",
    desc: "Billing software that keeps the numbers simple. Create invoices, manage stock and customers, and read clear analytics on sales and trends from one easy dashboard.",
    tags: ["React", "Node.js", "Python", "MySQL"],
    visual: "billing",
    url: GITHUB,
  },
  {
    id: "nexora",
    title: "Nexora Life Assistant",
    category: "Personal Organiser App",
    year: "2025",
    desc: "One safe place for your documents, bills and important papers. Set a due date on any bill and a live countdown timer reminds you before it is late.",
    tags: ["React Native", "Firebase", "Node.js"],
    visual: "documents",
    url: GITHUB,
  },
  {
    id: "sonio",
    title: "Sonio",
    category: "Music Streaming App",
    year: "2025",
    desc: "A music app with a library of songs. Browse, search, build playlists and play tracks in a smooth full-screen player.",
    tags: ["React Native", "Node.js", "MongoDB"],
    visual: "music",
    url: GITHUB,
  },
  {
    id: "american-ocean",
    title: "American Ocean",
    category: "Clothing E-Commerce",
    year: "2025",
    desc: "An online clothing store with product collections, product pages, cart and a clean checkout flow, built to feel like a premium fashion brand.",
    tags: ["React", "Node.js", "MongoDB"],
    visual: "store",
    url: GITHUB,
  },
];
