import { Link } from "react-router-dom";
import { FiArrowRight, FiCode, FiSmartphone, FiBarChart2, FiDatabase } from "react-icons/fi";
import { PROFILE } from "../data/site";
import { projects } from "../data/projects";
import { allSkills } from "../data/skills";
import { Reveal, Section, SectionHeading, Spotlight } from "../components/ui";

const WHAT = [
  { Icon: FiCode, title: "Web Apps", desc: "Fast, responsive React apps with clean, reusable components." },
  { Icon: FiSmartphone, title: "Mobile Apps", desc: "Cross-platform apps in React Native that feel native." },
  { Icon: FiDatabase, title: "Backends & APIs", desc: "Node.js, Python and Java services backed by SQL or MongoDB." },
  { Icon: FiBarChart2, title: "Data & Analytics", desc: "Dashboards and insights, powered by my data science training." },
];

export default function AboutSection({ page = false }) {
  const stats = [
    [PROFILE.experience, "Industry experience"],
    [`${projects.length}+`, "Projects built"],
    [`${allSkills.length}+`, "Technologies"],
  ];
  return (
    <Section id="about">
      {!page && <SectionHeading eyebrow="About me" title="The developer" highlight="behind the code" />}

      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <div className="space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m <span className="font-semibold text-heading">{PROFILE.name}</span>, a {PROFILE.role.toLowerCase()} from {PROFILE.location}. I
              enjoy taking an idea and turning it into a product people find easy to use, on the web and on their phones.
            </p>
            <p>
              Right now I work as a Software Developer at <span className="font-semibold text-heading">{PROFILE.company}</span>, building e-procurement
              software. Before that I learned React during my internship at Maxgen Technologies, and in 2025 I completed a data science course at DataMites.
            </p>
            <p>
              Outside work I build my own products: billing software with analytics, a music app, a clothing store and a life assistant that keeps your
              bills and documents in order. I&apos;m always learning something new.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map(([v, l]) => (
              <div key={l} className="card p-4">
                <p className="font-display text-3xl font-semibold text-gradient">{v}</p>
                <p className="mt-1 text-xs text-muted">{l}</p>
              </div>
            ))}
          </div>
          {!page && (
            <Link to="/about" className="btn-ghost mt-8">
              More about me <FiArrowRight />
            </Link>
          )}
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {WHAT.map(({ Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.07}>
              <Spotlight className="h-full p-6">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/20 to-accent2/20 text-accent">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{desc}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
