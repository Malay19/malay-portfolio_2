import React from "react";
import { motion, AnimatePresence } from "framer-motion";

type Item = { label: string; href: string; hint?: string };

const items: Item[] = [
  { label: "About", href: "#about", hint: "Who I am & what I optimize for" },
  { label: "Projects", href: "#projects", hint: "Case studies" },
  { label: "Journey", href: "#journey", hint: "Timeline" },
  { label: "Skills", href: "#skills", hint: "What I use to deliver" },
  { label: "Insights", href: "#insights", hint: "Latest posts & thinking" },
  { label: "Resume", href: "#resume", hint: "One-click PDF" },
  { label: "Contact", href: "#contact", hint: "Reach out" },
];

function scrollToHash(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const [q, setQ] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isK = e.key.toLowerCase() === "k";
      const mod = e.ctrlKey || e.metaKey;
      if (mod && isK) {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    return () => clearTimeout(t);
  }, [open]);

  const filtered = items.filter((it) =>
    (it.label + " " + (it.hint ?? "")).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm px-4 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            onMouseDown={(e) => e.stopPropagation()}
            className="mx-auto max-w-xl rounded-xl2 border border-white/10 bg-ink shadow-soft overflow-hidden"
            initial={{ y: 10, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 10, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <div className="p-4 border-b border-white/10">
              <div className="text-xs text-cloud/60">Press Esc to close • Enter to open • Ctrl/⌘ K anytime</div>
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Jump to a section…"
                className="mt-3 w-full rounded-xl border border-white/10 bg-ink/40 px-3 py-2 text-sm outline-none focus:border-peri"
              />
            </div>

            <div className="max-h-[60vh] overflow-y-auto">
              {filtered.length ? (
                filtered.map((it, idx) => (
                  <button
                    key={it.href}
                    className="w-full text-left px-4 py-3 hover:bg-white/5 border-b border-white/5 last:border-b-0"
                    onClick={() => {
                      setOpen(false);
                      setQ("");
                      scrollToHash(it.href);
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium">{it.label}</div>
                      <div className="text-xs text-cloud/40">#{it.href.replace("#", "")}</div>
                    </div>
                    {it.hint ? <div className="mt-1 text-xs text-cloud/60">{it.hint}</div> : null}
                    {idx === 0 ? <div className="mt-2 text-[11px] text-cloud/40">Tip: type “proj” or “resume”.</div> : null}
                  </button>
                ))
              ) : (
                <div className="p-4 text-sm text-cloud/60">No matches.</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
