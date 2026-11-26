import { FiBriefcase, FiBookOpen, FiCode, FiZap } from "react-icons/fi";

export const experience = [
  {
    role: "Software Developer",
    org: "E-Procurement Technologies",
    type: "Full-time",
    period: "2025 – Present",
    current: true,
    Icon: FiBriefcase,
    points: [
      "Build and maintain features for e-procurement software used by businesses and buyers.",
      "Work across the frontend and backend, from UI screens to APIs and database queries.",
      "Fix bugs, improve performance and ship updates with the team on a regular cycle.",
    ],
    tags: ["React", "Node.js", "Java", "SQL"],
  },
  {
    role: "Data Science Course",
    org: "DataMites",
    type: "Certification",
    period: "May 2025 – Sep 2025",
    Icon: FiBookOpen,
    points: [
      "Learned Python for data analysis with Pandas and NumPy.",
      "Covered statistics, data visualisation and machine learning basics.",
      "Applied the skills to analytics features in my own projects such as BizPilot AI.",
    ],
    tags: ["Python", "Pandas", "ML"],
  },
  {
    role: "React.js Intern",
    org: "Maxgen Technologies",
    type: "Internship",
    period: "2024",
    Icon: FiCode,
    points: [
      "Learned React.js fundamentals: components, props, state and hooks.",
      "Built responsive pages and reusable UI components.",
      "Worked with Git and a real team workflow for the first time.",
    ],
    tags: ["React", "JavaScript", "Git"],
  },
  {
    role: "Always Learning",
    org: "Self-driven",
    type: "Ongoing",
    period: "Every day",
    Icon: FiZap,
    points: [
      "Going deeper into TypeScript, system design and scalable backends.",
      "Exploring AI tools and how to build them into real products.",
    ],
    tags: ["TypeScript", "AI", "System Design"],
  },
];
