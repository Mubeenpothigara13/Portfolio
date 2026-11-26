import { skillGroups } from "../data/skills";
import { Reveal, Section, SectionHeading, Spotlight } from "../components/ui";

export default function SkillsSection({ page = false }) {
  return (
    <Section id="skills">
      {!page && (
        <SectionHeading
          eyebrow="Technical expertise"
          title="My"
          highlight="SkillSet"
          desc="The languages, frameworks and tools I use every day to build products from the UI down to the database."
          align="center"
        />
      )}

      <div className="space-y-12">
        {skillGroups.map((g) => (
          <div key={g.title}>
            <Reveal className="mb-5 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
                <g.Icon size={16} />
              </span>
              <h3 className="text-xl font-semibold">{g.title}</h3>
              <span className="h-px flex-1 bg-line" />
              <span className="font-mono text-xs text-muted">{String(g.items.length).padStart(2, "0")}</span>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
              {g.items.map(({ name, Icon, color, desc }, i) => (
                <Reveal key={name} delay={i * 0.05}>
                  <Spotlight className="group h-full p-5">
                    <span
                      className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-raised/60 transition duration-300 group-hover:scale-110 group-hover:-rotate-6"
                      style={{ boxShadow: `0 8px 24px -12px ${color}` }}
                    >
                      <Icon size={24} style={{ color }} />
                    </span>
                    <p className="mt-4 font-display text-lg font-semibold text-heading">{name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{desc}</p>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
