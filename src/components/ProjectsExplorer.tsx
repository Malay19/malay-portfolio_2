import React from "react";
import { profile } from "../content/profile";
import { Chip } from "./Chip";
import { ProjectCard } from "./ProjectCard";

function uniq<T>(arr: T[]) {
  return Array.from(new Set(arr));
}

export function ProjectsExplorer() {
  const allTags = uniq(profile.projects.flatMap((p) => p.tags)).sort();
  const [q, setQ] = React.useState("");
  const [tag, setTag] = React.useState<string>("All");

  const filtered = profile.projects.filter((p) => {
    const matchesQ =
      (p.title + " " + p.subtitle + " " + p.tags.join(" ")).toLowerCase().includes(q.toLowerCase());
    const matchesTag = tag === "All" ? true : p.tags.includes(tag);
    return matchesQ && matchesTag;
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="rounded-xl2 border border-white/10 bg-white/5 p-4">
          <div className="text-sm font-semibold">Project finder</div>
          <div className="mt-1 text-sm text-cloud/60">
            Filter by tag or search. Click a card to open the case study modal.
          </div>
        </div>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects…"
          className="w-full sm:w-80 rounded-xl border border-white/10 bg-ink/40 px-3 py-2 text-sm outline-none focus:border-peri"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => setTag("All")}
          className={[
            "rounded-full border px-3 py-1 text-xs transition",
            tag === "All"
              ? "border-peri/50 bg-peri/15 text-cloud"
              : "border-white/10 bg-white/5 text-cloud/80 hover:bg-white/10",
          ].join(" ")}
        >
          All
        </button>
        {allTags.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            className={[
              "rounded-full border px-3 py-1 text-xs transition",
              tag === t
                ? "border-peri/50 bg-peri/15 text-cloud"
                : "border-white/10 bg-white/5 text-cloud/80 hover:bg-white/10",
            ].join(" ")}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {filtered.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>

      <div className="mt-6 text-sm text-cloud/60 flex items-center gap-2">
        <Chip className="bg-peri/10 border-peri/30">{filtered.length}</Chip>
        <span>projects shown</span>
      </div>
    </div>
  );
}
