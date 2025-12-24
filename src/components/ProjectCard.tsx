import React from "react";
import { Project } from "../content/profile";
import { Chip } from "./Chip";
import { motion, AnimatePresence } from "framer-motion";

export function ProjectCard(props: { project: Project }) {
  const [open, setOpen] = React.useState(false);
  const p = props.project;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group text-left rounded-xl2 border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-semibold">{p.title}</div>
            <div className="mt-1 text-sm text-cloud/70">{p.subtitle}</div>
          </div>
          <div className="text-xs text-taupe">open</div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.slice(0, 4).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {p.impact.slice(0, 2).map((m) => (
            <div key={m.label} className="rounded-xl border border-white/10 bg-ink/40 p-3">
              <div className="text-xs text-taupe">{m.label}</div>
              <div className="mt-1 text-sm font-medium">{m.value}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-sm text-cloud/70">
          {p.what[0]}
        </div>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm px-4 py-8 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ y: 10, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 10, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="mx-auto max-w-3xl rounded-xl2 border border-white/10 bg-ink p-6 shadow-soft"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-2xl font-semibold">{p.title}</div>
                  <div className="mt-1 text-cloud/70">{p.subtitle}</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
                >
                  Close
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {p.impact.map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs text-taupe">{m.label}</div>
                    <div className="mt-1 text-sm font-medium">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="text-sm font-semibold">What I did</div>
                <ul className="mt-2 list-disc pl-5 text-sm text-cloud/80 space-y-1">
                  {p.what.map((x, i) => (
                    <li key={i}>{x}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <div className="text-sm font-semibold">Tech</div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <Chip key={t} className="bg-peri/10 border-peri/30">{t}</Chip>
                  ))}
                </div>
              </div>

              {p.links?.length ? (
                <div className="mt-6">
                  <div className="text-sm font-semibold">Links</div>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        className="text-sm underline decoration-white/30 hover:decoration-white"
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
