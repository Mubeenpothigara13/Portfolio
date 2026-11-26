import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMapPin } from "react-icons/fi";
import { PROFILE, SOCIALS } from "../data/site";
import { allSkills } from "../data/skills";
import { Marquee, StatusDot, ease } from "../components/ui";

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % PROFILE.roles.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-block h-[1.625em] overflow-hidden align-top">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          className="block font-semibold text-heading"
        >
          {PROFILE.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function CodeCard() {
  const line = (k, v, c = "text-accent") => (
    <div>
      <span className="text-muted">{"  "}</span>
      <span className="text-accent2">{k}</span>
      <span className="text-muted">: </span>
      <span className={c}>{v}</span>
      <span className="text-muted">,</span>
    </div>
  );
  return (
    <div className="relative animate-float">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/50 via-transparent to-accent2/50 opacity-60 blur-sm" />
      <div className="card relative overflow-hidden shadow-2xl shadow-black/10">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-muted">mubeen.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7 text-body">
          <div>
            <span className="text-[#c084fc]">const</span> <span className="text-heading">developer</span> <span className="text-muted">=</span> {"{"}
          </div>
          {line("name", `"${PROFILE.name}"`)}
          {line("role", `"${PROFILE.role}"`)}
          {line("experience", `"${PROFILE.experience}"`)}
          {line("stack", `["React", "Node", "Python"]`, "text-[#f59e0b]")}
          {line("openToWork", String(PROFILE.available), "text-[#c084fc]")}
          <div>{"};"}</div>
          <div className="mt-2 text-muted">
            {"// "}build.ship.repeat()<span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" />
          </div>
        </pre>
      </div>
    </div>
  );
}

export default function Hero() {
  const fade = (d) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay: d } });

  return (
    <section className="relative overflow-hidden pt-32 md:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/20 to-accent2/10 blur-[120px]" />

      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div {...fade(0)} className="chip !py-1.5">
            <StatusDot /> Available for work
          </motion.div>

          <motion.h1 {...fade(0.08)} className="mt-6 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            Crafting digital <br className="hidden sm:block" />
            <span className="text-gradient">experiences</span> that last.
          </motion.h1>

          <motion.p {...fade(0.16)} className="mt-6 max-w-xl text-lg leading-relaxed">
            Hi, I&apos;m <span className="font-semibold text-heading">{PROFILE.name}</span>, a <RotatingRole /> <br className="hidden md:block" />
            turning ideas into fast, clean and reliable web and mobile apps. Currently working as a Software Developer at{" "}
            <span className="font-semibold text-heading">{PROFILE.company}</span>.
          </motion.p>

          <motion.div {...fade(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn-primary">
              View Projects <FiArrowRight />
            </Link>
            {PROFILE.resume ? (
              <a href={PROFILE.resume} download className="btn-ghost">
                <FiDownload /> Resume
              </a>
            ) : (
              <Link to="/contact" className="btn-ghost">
                Let&apos;s Talk
              </Link>
            )}
          </motion.div>

          <motion.div {...fade(0.32)} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin /> {PROFILE.shortLocation}
            </span>
            <span className="h-4 w-px bg-line" />
            <div className="flex gap-1">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-raised hover:text-accent">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease, delay: 0.2 }}>
          <CodeCard />
        </motion.div>
      </div>

      <div className="mt-20 border-y border-line bg-surface/40 py-5">
        <Marquee>
          {allSkills.map(({ name, Icon, color }) => (
            <span key={name} className="flex items-center gap-2.5 whitespace-nowrap px-4 font-display text-lg text-muted">
              <Icon style={{ color }} size={22} /> {name}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
