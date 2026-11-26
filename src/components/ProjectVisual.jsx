// Illustrated mockups, shown until a project gets a real screenshot (`img`).
// Built from theme tokens so they look right in both light and dark mode.

function Window({ title, children, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/10 ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        {title && <span className="ml-2 font-mono text-[9px] text-muted">{title}</span>}
      </div>
      {children}
    </div>
  );
}

function Billing() {
  const bars = [40, 62, 48, 75, 58, 88, 70, 95];
  return (
    <Window title="bizpilot.app/dashboard" className="w-[88%]">
      <div className="grid gap-2.5 p-3 text-[9px]">
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Sales today", "₹48,250", "+12%"],
            ["Invoices", "126", "8 unpaid"],
            ["Low stock", "14", "reorder"],
          ].map(([k, v, d]) => (
            <div key={k} className="rounded-lg border border-line bg-raised/60 p-2">
              <p className="text-muted">{k}</p>
              <p className="mt-0.5 font-display text-sm font-semibold text-heading">{v}</p>
              <p className="text-accent">{d}</p>
            </div>
          ))}
        </div>
        <div className="flex h-20 items-end gap-1.5 rounded-lg border border-line bg-raised/40 p-2">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-sm bg-gradient-to-t from-accent/40 to-accent" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="space-y-1">
          {["INV-1042 · Sharma Traders", "INV-1041 · Patel Stores"].map((r, i) => (
            <div key={r} className="flex items-center justify-between rounded-md bg-raised/50 px-2 py-1.5">
              <span className="text-body">{r}</span>
              <span className={i ? "text-accent" : "text-[#f59e0b]"}>{i ? "Paid" : "Due"}</span>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

function Phone({ children }) {
  return (
    <div className="relative h-[92%] w-[46%] max-w-[200px] rounded-[28px] border-4 border-heading/10 bg-surface p-2 shadow-2xl shadow-black/20">
      <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-heading/15" />
      {children}
    </div>
  );
}

function Documents() {
  const docs = [
    ["Electricity Bill", "2d 04h", "#f59e0b"],
    ["Car Insurance", "12d", "rgb(var(--accent))"],
    ["Passport", "Saved", "rgb(var(--accent2))"],
  ];
  return (
    <Phone>
      <div className="space-y-2 px-1 text-[9px]">
        <p className="font-display text-xs font-semibold text-heading">My Vault</p>
        <div className="rounded-xl bg-gradient-to-br from-accent to-accent2 p-2.5 text-bg">
          <p className="opacity-80">Next bill due in</p>
          <p className="font-mono text-base font-semibold">02:04:36:12</p>
        </div>
        {docs.map(([t, s, c]) => (
          <div key={t} className="flex items-center gap-2 rounded-lg border border-line bg-raised/50 p-2">
            <span className="h-6 w-5 rounded-sm border border-line bg-surface" style={{ borderTopColor: c, borderTopWidth: 3 }} />
            <span className="flex-1 text-heading">{t}</span>
            <span style={{ color: c }}>{s}</span>
          </div>
        ))}
      </div>
    </Phone>
  );
}

function Music() {
  return (
    <Phone>
      <div className="flex h-[88%] flex-col px-1 text-[9px]">
        <div className="aspect-square w-full rounded-xl bg-gradient-to-br from-accent2 via-accent to-accent/30 shadow-inner" />
        <p className="mt-2 font-display text-xs font-semibold text-heading">Midnight Drive</p>
        <p className="text-muted">Sonio Mix</p>
        <div className="mt-2 h-1 rounded-full bg-raised">
          <div className="h-full w-2/5 rounded-full bg-accent" />
        </div>
        <div className="mt-auto flex items-end justify-center gap-0.5 pb-1">
          {[0, 0.2, 0.4, 0.1, 0.3, 0.5, 0.15].map((d, i) => (
            <span key={i} className="h-5 w-1 origin-bottom animate-eq rounded-full bg-accent" style={{ animationDelay: `${d}s` }} />
          ))}
        </div>
      </div>
    </Phone>
  );
}

function Store() {
  const items = [
    ["Linen Shirt", "₹1,499", "from-[#c7d2fe] to-[#818cf8]"],
    ["Ocean Tee", "₹899", "from-[#a5f3fc] to-[#22d3ee]"],
    ["Denim Jacket", "₹2,999", "from-[#bfdbfe] to-[#3b82f6]"],
  ];
  return (
    <Window title="americanocean.store" className="w-[88%]">
      <div className="p-3 text-[9px]">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-display text-[11px] font-bold tracking-[0.2em] text-heading">AMERICAN OCEAN</span>
          <span className="rounded-full bg-heading px-2 py-0.5 text-bg">Cart · 2</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {items.map(([n, p, g]) => (
            <div key={n}>
              <div className={`aspect-[3/4] rounded-lg bg-gradient-to-b ${g} opacity-90`} />
              <p className="mt-1 text-heading">{n}</p>
              <p className="text-muted">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </Window>
  );
}

const VISUALS = { billing: Billing, documents: Documents, music: Music, store: Store };

export default function ProjectVisual({ project }) {
  if (project.img) {
    return <img src={project.img} alt={project.title} loading="lazy" className="h-full w-full object-cover" />;
  }
  const V = VISUALS[project.visual] ?? Billing;
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-raised/40">
      <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -bottom-12 -left-10 h-48 w-48 rounded-full bg-accent2/20 blur-3xl" />
      <div className="relative flex h-full w-full items-center justify-center py-5 transition duration-700 group-hover:scale-[1.04]">
        <V />
      </div>
    </div>
  );
}
