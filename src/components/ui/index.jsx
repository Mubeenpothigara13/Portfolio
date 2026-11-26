/* eslint-disable react-refresh/only-export-components */
import { motion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1];

// Fades and lifts its children in the first time they scroll into view.
export function Reveal({ children, delay = 0, y = 24, className = "", as = "div" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease, delay }}
    >
      {children}
    </Tag>
  );
}

// Card with a soft glow that follows the cursor (styles in index.css).
export function Spotlight({ as: Tag = "div", className = "", children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag onMouseMove={onMove} className={`spotlight card ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
      <span className="h-px w-6 bg-accent/60" />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, highlight, desc, align = "left", action }) {
  const center = align === "center";
  return (
    <div className={`mb-12 flex flex-col gap-6 md:mb-16 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <Reveal className={center ? "flex flex-col items-center" : ""}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
          {title} {highlight && <span className="text-gradient">{highlight}</span>}
        </h2>
        {desc && <p className={`mt-4 max-w-xl text-base leading-relaxed md:text-lg ${center ? "mx-auto" : ""}`}>{desc}</p>}
      </Reveal>
      {action && <Reveal delay={0.1}>{action}</Reveal>}
    </div>
  );
}

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`container-site py-20 md:py-28 ${className}`}>
      {children}
    </section>
  );
}

export function Marquee({ children, className = "" }) {
  return (
    <div className={`mask-fade-x flex overflow-hidden ${className}`}>
      <div className="flex shrink-0 animate-marquee items-center gap-4 pr-4 hover:[animation-play-state:paused]">
        {children}
        {children}
      </div>
    </div>
  );
}

export function StatusDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
    </span>
  );
}
