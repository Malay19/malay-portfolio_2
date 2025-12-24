import React from "react";
import { profile } from "../content/profile";
import { cn } from "../lib/utils";

const nav = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "Insights", href: "#insights" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

function useScrollSpy(ids: string[]) {
  const [active, setActive] = React.useState<string>(ids[0] ?? "");
  React.useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the highest intersection ratio that is intersecting
        const visible = entries.filter((e) => e.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0));
        const top = visible[0]?.target?.id;
        if (top) setActive(top);
      },
      { root: null, threshold: [0.2, 0.35, 0.5], rootMargin: "-15% 0px -70% 0px" }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [ids]);

  return active;
}

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const ids = nav.map((n) => n.href.replace("#", ""));
  const active = useScrollSpy(ids);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#" className="font-semibold tracking-tight">
          {profile.name}
          <span className="ml-2 text-xs text-taupe">• portfolio</span>
        </a>

        <nav className="hidden items-center gap-6 sm:flex">
          {nav.map((n) => {
            const id = n.href.replace("#", "");
            const isActive = active === id;
            return (
              <a
                key={n.href}
                href={n.href}
                className={cn(
                  "text-sm hover:text-cloud transition",
                  isActive ? "text-cloud" : "text-cloud/70"
                )}
              >
                {n.label}
              </a>
            );
          })}
          <button
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
            title="Ctrl/⌘ K"
          >
            Ctrl/⌘ K
          </button>
          <a
            href={profile.links.find((l) => l.label === "LinkedIn")?.href ?? "#"}
            target="_blank"
            rel="noreferrer"
            className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
          >
            LinkedIn
          </a>
        </nav>

        <button
          className="sm:hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>

      <div className={cn("sm:hidden border-t border-white/10", open ? "block" : "hidden")}>
        <div className="mx-auto max-w-6xl px-5 py-3 sm:px-8 flex flex-col gap-3">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-cloud/80 hover:text-cloud"
              onClick={() => setOpen(false)}
            >
              {n.label}
            </a>
          ))}
          <div className="text-xs text-cloud/50">Tip: press Ctrl/⌘ K for quick navigation.</div>
        </div>
      </div>
    </header>
  );
}
