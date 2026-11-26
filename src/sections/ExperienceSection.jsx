import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiArrowRight, FiCalendar } from "react-icons/fi";
import { experience } from "../data/experience";
import { Reveal, Section, SectionHeading, Spotlight } from "../components/ui";

export default function ExperienceSection({ page = false }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Section id="experience">
      {!page && (
        <SectionHeading
          eyebrow="Career timeline"
          title="Professional"
          highlight="Journey"
          desc="Where I've worked, what I've studied and what I'm learning now."
          action={
            <Link to="/experience" className="btn-ghost">
              Full timeline <FiArrowRight />
            </Link>
          }
        />
      )}

      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-[19px] top-0 w-px bg-line md:left-1/2" />
        <motion.div style={{ height }} className="absolute left-[19px] top-0 w-px bg-gradient-to-b from-accent to-accent2 md:left-1/2" />

        <ol className="space-y-10">
          {experience.map((e, i) => {
            const right = i % 2 === 1;
            return (
              <li key={e.role} className="relative grid gap-6 pl-14 md:grid-cols-2 md:pl-0">
                <span
                  className={`absolute left-0 top-6 z-10 grid h-10 w-10 place-items-center rounded-full border md:left-1/2 md:-translate-x-1/2 ${
                    e.current ? "border-accent bg-accent text-bg shadow-[0_0_0_6px_rgb(var(--accent)/0.15)]" : "border-line bg-surface text-accent"
                  }`}
                >
                  <e.Icon size={16} />
                </span>

                <Reveal className={right ? "md:col-start-2 md:pl-12" : "md:pr-12"} y={30}>
                  <Spotlight className="p-6 md:p-7">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">
                        <FiCalendar size={12} /> {e.period}
                      </span>
                      <span className="chip">{e.type}</span>
                      {e.current && <span className="chip !border-accent/40 !bg-accent/10 !text-accent">Current</span>}
                    </div>
                    <h3 className="mt-4 text-xl font-semibold md:text-2xl">{e.role}</h3>
                    <p className="mt-1 font-medium text-accent">{e.org}</p>
                    <ul className="mt-4 space-y-2 text-[15px] leading-relaxed">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-2.5">
                          <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.tags.map((t) => (
                        <span key={t} className="rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] text-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                  </Spotlight>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
