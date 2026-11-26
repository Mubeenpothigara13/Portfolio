import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "../data/projects";
import ProjectVisual from "../components/ProjectVisual";
import { Reveal, Section, SectionHeading, Spotlight } from "../components/ui";

function ProjectCard({ p, i }) {
  return (
    <Reveal delay={(i % 2) * 0.1}>
      <Spotlight as="article" className="group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
          <ProjectVisual project={p} />
          <span className="absolute left-4 top-4 rounded-full border border-line bg-surface/80 px-3 py-1 font-mono text-[11px] text-heading backdrop-blur">
            {String(i + 1).padStart(2, "0")} · {p.year}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{p.category}</p>
          <h3 className="mt-2 text-2xl font-semibold">{p.title}</h3>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed">{p.desc}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <div className="mt-6 flex gap-4 border-t border-line pt-5 text-sm font-medium">
            <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-heading transition hover:text-accent">
              <FiGithub /> Source
            </a>
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-heading transition hover:text-accent">
                Live Demo <FiArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </Spotlight>
    </Reveal>
  );
}

export default function ProjectsSection({ limit, page = false }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <Section id="projects">
      {!page && (
        <SectionHeading
          eyebrow="Selected work"
          title="Featured"
          highlight="Projects"
          desc="A selection of things I've built, from billing software to mobile apps and online stores."
          action={
            <Link to="/projects" className="btn-ghost">
              All projects <FiArrowRight />
            </Link>
          }
        />
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {list.map((p, i) => (
          <ProjectCard key={p.id} p={p} i={i} />
        ))}
      </div>
    </Section>
  );
}
