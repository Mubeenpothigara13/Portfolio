import { Link } from "react-router-dom";
import { FiArrowUpRight, FiAward, FiBriefcase, FiMail, FiMapPin, FiServer, FiLayout, FiDatabase } from "react-icons/fi";
import { PROFILE } from "../data/site";
import { skillGroups } from "../data/skills";
import { projects } from "../data/projects";
import { Reveal, Section, Spotlight } from "../components/ui";

function Small({ Icon, label, value, delay, to, href }) {
  const inner = (
    <>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
        <Icon size={18} />
      </span>
      <div className="mt-auto pt-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{label}</p>
        <p className="mt-1 break-words font-display text-lg font-semibold text-heading">{value}</p>
      </div>
      {(to || href) && <FiArrowUpRight className="absolute right-5 top-5 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />}
    </>
  );
  const cls = "group flex h-full flex-col p-5";
  return (
    <Reveal delay={delay} className="h-full">
      {to ? (
        <Spotlight as={Link} to={to} className={cls}>{inner}</Spotlight>
      ) : href ? (
        <Spotlight as="a" href={href} className={cls}>{inner}</Spotlight>
      ) : (
        <Spotlight className={cls}>{inner}</Spotlight>
      )}
    </Reveal>
  );
}

export default function InfoBento() {
  const groupIcon = { Frontend: FiLayout, Backend: FiServer, Database: FiDatabase };
  const shown = skillGroups.filter((g) => groupIcon[g.title]);

  return (
    <Section className="!pt-16">
      <div className="grid auto-rows-[minmax(170px,auto)] gap-4 md:grid-cols-4">
        <Reveal className="md:col-span-2 md:row-span-2">
          <Spotlight className="flex h-full flex-col p-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Technical Arsenal</p>
            <h3 className="mt-3 text-2xl font-semibold">What I build with</h3>
            <div className="mt-6 grid flex-1 gap-5 sm:grid-cols-3">
              {shown.map((g) => {
                const GI = groupIcon[g.title];
                return (
                  <div key={g.title}>
                    <p className="flex items-center gap-2 text-sm font-semibold text-heading">
                      <GI className="text-accent" /> {g.title}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {g.items.map(({ name, Icon, color }) => (
                        <li key={name} className="flex items-center gap-2 text-sm">
                          <Icon style={{ color }} /> {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
            <Link to="/skills" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-heading transition hover:text-accent">
              All skills <FiArrowUpRight />
            </Link>
          </Spotlight>
        </Reveal>

        <Small Icon={FiMapPin} label="Based in" value={PROFILE.shortLocation} delay={0.05} />
        <Small Icon={FiAward} label="Experience" value={PROFILE.experience} delay={0.1} to="/experience" />
        <Small Icon={FiBriefcase} label="Current role" value={`Software Developer`} delay={0.15} to="/experience" />

        <Reveal delay={0.2} className="h-full">
          <Spotlight className="flex h-full flex-col justify-between p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Shipped</p>
            <div>
              <p className="font-display text-5xl font-semibold text-gradient">{projects.length}+</p>
              <p className="mt-1 text-sm">projects across web & mobile</p>
            </div>
          </Spotlight>
        </Reveal>

        <div className="md:col-span-4">
          <Small Icon={FiMail} label="Email me" value={PROFILE.email} delay={0.1} href={`mailto:${PROFILE.email}`} />
        </div>
      </div>
    </Section>
  );
}
