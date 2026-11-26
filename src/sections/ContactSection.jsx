import { useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheckCircle, FiAlertCircle, FiLoader, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { PROFILE, SOCIALS } from "../data/site";
import { Reveal, Section, SectionHeading, Spotlight } from "../components/ui";

// EmailJS keys come from .env (see .env.example). Without them the form opens the visitor's mail app instead.
const EJ = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  key: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
const emailjsReady = Boolean(EJ.service && EJ.template && EJ.key);

const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function ContactSection({ page = false }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!emailjsReady) {
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(form.subject || "Hello from your portfolio")}&body=${body}`;
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        EJ.service,
        EJ.template,
        { from_name: form.name, from_email: form.email, reply_to: form.email, subject: form.subject, message: form.message },
        { publicKey: EJ.key }
      );
      setStatus("sent");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section id="contact">
      {!page && (
        <SectionHeading
          eyebrow="Get in touch"
          title="Let's"
          highlight="Connect"
          desc="Have a project, a job opening or just an idea? Send a message and I'll get back to you soon."
          align="center"
        />
      )}

      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <Reveal className="flex flex-col gap-4">
          {[
            { Icon: FiMail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
            { Icon: FiMapPin, label: "Location", value: PROFILE.location },
          ].map(({ Icon, label, value, href }) => (
            <Spotlight key={label} as={href ? "a" : "div"} href={href} className="flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <Icon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{label}</span>
                <span className="block break-words font-medium text-heading">{value}</span>
              </span>
            </Spotlight>
          ))}
          <Spotlight className="p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">Socials</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-line px-3 py-2.5 text-sm font-medium text-heading transition hover:border-accent/50 hover:text-accent"
                >
                  <Icon /> {label}
                </a>
              ))}
            </div>
          </Spotlight>
          <div className="card flex flex-1 flex-col justify-center bg-gradient-to-br from-accent/15 to-accent2/10 p-6">
            <p className="font-display text-2xl font-semibold text-heading">Open to new opportunities</p>
            <p className="mt-2 text-sm">Full-time roles, freelance projects and interesting collaborations.</p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="card flex h-full flex-col gap-4 p-6 md:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-heading">Name</span>
                <input required value={form.name} onChange={set("name")} className="field" placeholder="Your name" autoComplete="name" />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-heading">Email</span>
                <input required type="email" value={form.email} onChange={set("email")} className="field" placeholder="you@example.com" autoComplete="email" />
              </label>
            </div>
            <label className="space-y-2">
              <span className="text-sm font-medium text-heading">Subject</span>
              <input required value={form.subject} onChange={set("subject")} className="field" placeholder="Project enquiry" />
            </label>
            <label className="flex flex-1 flex-col space-y-2">
              <span className="text-sm font-medium text-heading">Message</span>
              <textarea required value={form.message} onChange={set("message")} rows={6} className="field flex-1 resize-none" placeholder="Tell me about your project..." />
            </label>

            <AnimatePresence>
              {status === "sent" && (
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-3 text-sm text-accent">
                  <FiCheckCircle /> Message sent! I&apos;ll get back to you soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-500">
                  <FiAlertCircle /> Something went wrong. Please try again or email me directly.
                </motion.p>
              )}
            </AnimatePresence>

            <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto sm:self-start">
              {status === "sending" ? (
                <>
                  <FiLoader className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message <FiSend />
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
