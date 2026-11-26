import { Link } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiClock } from "react-icons/fi";
import { sortedPosts, formatDate } from "../data/blog";
import { Reveal, Section, SectionHeading, Spotlight } from "../components/ui";

export function BlogCard({ post, i = 0 }) {
  return (
    <Reveal delay={i * 0.08} className="h-full">
      <Spotlight as={Link} to={`/blog/${post.slug}`} className="group flex h-full flex-col p-6">
        <div className="flex items-center justify-between text-xs text-muted">
          <span className="chip !text-accent">{post.tag}</span>
          <span className="inline-flex items-center gap-1">
            <FiClock size={12} /> {post.readTime}
          </span>
        </div>
        <h3 className="mt-5 text-xl font-semibold leading-snug transition group-hover:text-accent">{post.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed">{post.excerpt}</p>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="text-muted">{formatDate(post.date)}</span>
          <span className="inline-flex items-center gap-1 font-medium text-heading">
            Read More <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Spotlight>
    </Reveal>
  );
}

export default function BlogSection({ limit, page = false }) {
  const list = limit ? sortedPosts.slice(0, limit) : sortedPosts;
  return (
    <Section id="blog">
      {!page && (
        <SectionHeading
          eyebrow="Writing"
          title="Latest"
          highlight="Articles"
          desc="Notes on what I learn while building: product, mobile, data and code."
          action={
            <Link to="/blog" className="btn-ghost">
              View all posts <FiArrowRight />
            </Link>
          }
        />
      )}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <BlogCard key={p.slug} post={p} i={i} />
        ))}
      </div>
    </Section>
  );
}
