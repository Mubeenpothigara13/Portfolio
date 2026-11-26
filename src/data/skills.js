import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiPython,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiFirebase,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { TbBrandReactNative } from "react-icons/tb";
import { FiLayout, FiServer, FiDatabase, FiTool } from "react-icons/fi";

export const skillGroups = [
  {
    title: "Frontend",
    Icon: FiLayout,
    items: [
      { name: "React.js", Icon: SiReact, color: "#61DAFB", desc: "Component-based UIs for the web." },
      { name: "React Native", Icon: TbBrandReactNative, color: "#61DAFB", desc: "Cross-platform mobile apps." },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E", desc: "The core language of the web." },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6", desc: "Typed JavaScript for safer code." },
    ],
  },
  {
    title: "Backend",
    Icon: FiServer,
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E", desc: "Fast APIs and server logic." },
      { name: "Python", Icon: SiPython, color: "#3776AB", desc: "Automation, data and scripting." },
      { name: "Java", Icon: FaJava, color: "#E76F00", desc: "Robust enterprise applications." },
    ],
  },
  {
    title: "Database",
    Icon: FiDatabase,
    items: [
      { name: "MySQL", Icon: SiMysql, color: "#5B9BD5", desc: "Popular relational database." },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1", desc: "Advanced relational database." },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248", desc: "Flexible NoSQL documents." },
    ],
  },
  {
    title: "Tools",
    Icon: FiTool,
    items: [
      { name: "Git", Icon: SiGit, color: "#F05032", desc: "Version control for code." },
      { name: "Firebase", Icon: SiFirebase, color: "#FFCA28", desc: "Auth, storage and hosting." },
    ],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.items);
