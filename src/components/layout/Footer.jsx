import { Link } from "react-router-dom";
import { NAV, PROFILE, SOCIALS } from "../../data/site";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="font-display text-2xl font-semibold text-heading">
            {PROFILE.firstName}
            <span className="text-gradient">.</span>
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            {PROFILE.role} building fast, clean web and mobile apps. Based in {PROFILE.shortLocation}.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Pages</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {NAV.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Connect</p>
          <div className="mt-4 flex gap-2">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-body transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <a href={`mailto:${PROFILE.email}`} className="mt-4 block break-all text-sm transition hover:text-accent">
            {PROFILE.email}
          </a>
        </div>
      </div>
      <div className="container-site flex flex-col justify-between gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row">
        <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
        <span>Built with React, Tailwind CSS & Framer Motion</span>
      </div>
    </footer>
  );
}
