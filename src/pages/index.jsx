import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowLeft, FiClock, FiHome } from "react-icons/fi";
import { PROFILE } from "../data/site";
import { formatDate, sortedPosts } from "../data/blog";
import { Eyebrow, Section, ease } from "../components/ui";
import Hero from "../sections/Hero";
import InfoBento from "../sections/InfoBento";
import AboutSection from "../sections/AboutSection";
import ProjectsSection from "../sections/ProjectsSection";
import ExperienceSection from "../sections/ExperienceSection";
import SkillsSection from "../sections/SkillsSection";
import BlogSection, { BlogCard } from "../sections/BlogSection";
import ContactSection from "../sections/ContactSection";

function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${PROFILE.name}` : `${PROFILE.name} | ${PROFILE.role}`;
  }, [title]);
}

// Header shown at the top of each standalone page.
function PageHeader({ eyebrow, title, highlight, desc }) {
  return (
    <div className="relative overflow-hidden pt-36 md:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-gradient-to-br from-accent/20 to-accent2/10 blur-[110px]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
        className="container-site flex flex-col items-center text-center"
      >
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-5xl font-semibold tracking-tight md:text-7xl">
          {title} <span className="text-gradient">{highlight}</span>
        </h1>
        {desc && <p className="mt-5 max-w-2xl text-lg leading-relaxed">{desc}</p>}
      </motion.div>
    </div>
  );
}

export function Home() {
  useTitle();
  return (
    <>
      <Hero />
      <InfoBento />
      <ProjectsSection limit={4} />
      <ExperienceSection />
      <SkillsSection />
      <BlogSection limit={3} />
      <ContactSection />
    </>
  );
}

export function About() {
  useTitle("About");
  return (
    <>
      <PageHeader eyebrow="About me" title="Hello, I'm" highlight={PROFILE.firstName} desc="My background, what I do and the journey so far." />
      <AboutSection page />
      <ExperienceSection />
    </>
  );
}

export function Projects() {
  useTitle("Projects");
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Featured" highlight="Projects" desc="Things I've designed and built, from billing software to mobile apps and online stores." />
      <ProjectsSection page />
    </>
  );
}

export function Skills() {
  useTitle("Skills");
  return (
    <>
      <PageHeader eyebrow="Technical expertise" title="My" highlight="SkillSet" desc="The languages, frameworks, databases and tools I work with every day." />
      <SkillsSection page />
    </>
  );
}

export function Experience() {
  useTitle("Experience");
  return (
    <>
      <PageHeader eyebrow="Career timeline" title="Professional" highlight="Journey" desc="My work, study and learning, from my first internship to today." />
      <ExperienceSection page />
    </>
  );
}

export function Blog() {
  useTitle("Blog");
  return (
    <>
      <PageHeader eyebrow="Writing" title="Latest" highlight="Articles" desc="Insights, lessons and notes from what I build." />
      <BlogSection page />
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = sortedPosts.find((p) => p.slug === slug);
  useTitle(post?.title ?? "Post not found");
  if (!post) return <NotFound />;
  const more = sortedPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <article className="container-site max-w-3xl pt-36 md:pt-44">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent">
          <FiArrowLeft /> All articles
        </Link>
        <motion.header initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <span className="chip !text-accent">{post.tag}</span>
            <span>{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1">
              <FiClock size={13} /> {post.readTime} read
            </span>
          </div>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">{post.title}</h1>
          <p className="mt-5 text-xl leading-relaxed">{post.excerpt}</p>
        </motion.header>
        <div className="mt-10 space-y-5 border-t border-line pt-10 text-[17px] leading-[1.8]">
          {post.body.map((b, i) =>
            b.h ? (
              <h2 key={i} className="!mt-10 text-2xl font-semibold">{b.h}</h2>
            ) : b.list ? (
              <ul key={i} className="space-y-2 pl-1">
                {b.list.map((li) => (
                  <li key={li} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {li}
                  </li>
                ))}
              </ul>
            ) : b.code ? (
              <pre key={i} className="card overflow-x-auto p-5 font-mono text-sm leading-relaxed text-heading">{b.code}</pre>
            ) : (
              <p key={i}>{b.p}</p>
            )
          )}
        </div>
      </article>
      {more.length > 0 && (
        <Section>
          <h2 className="mb-8 text-2xl font-semibold">Keep reading</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {more.map((p, i) => (
              <BlogCard key={p.slug} post={p} i={i} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}

export function Contact() {
  useTitle("Contact");
  return (
    <>
      <PageHeader eyebrow="Get in touch" title="Let's" highlight="Connect" desc="Ready to start your next project? I'm open to full-time roles, freelance work and collaborations." />
      <ContactSection page />
    </>
  );
}

export function NotFound() {
  useTitle("Page not found");
  return (
    <div className="container-site flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="font-display text-[8rem] font-bold leading-none text-gradient md:text-[12rem]">404</p>
      <h1 className="mt-4 text-3xl font-semibold">Page not found</h1>
      <p className="mt-3 max-w-md">Sorry, this page doesn&apos;t exist or may have been moved.</p>
      <Link to="/" className="btn-primary mt-8">
        <FiHome /> Go back home
      </Link>
    </div>
  );
}
