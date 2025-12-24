import React from "react";
import { profile } from "../content/profile";
import { Chip } from "./Chip";

export function SkillsExplorer() {
  const categories = Object.keys(profile.skills);
  const [active, setActive] = React.useState<string>(categories[0] ?? "");
  const [q, setQ] = React.useState("");

  const list = (profile.skills[active] ?? []).filter((x) =>
    x.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="rounded-xl2 border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="text-sm font-semibold">Skills explorer</div>
          <div className="mt-1 text-sm text-cloud/60">
            Quick filter to show what I actually use (not a buzzword dump).
          </div>
        </div>

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search (e.g., SQL, Tableau, AWS)…"
          className="w-full sm:w-80 rounded-xl border border-white/10 bg-ink/40 px-3 py-2 text-sm outline-none focus:border-peri"
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={[
              "rounded-full border px-3 py-1 text-xs transition",
              c === active
                ? "border-peri/50 bg-peri/15 text-cloud"
                : "border-white/10 bg-white/5 text-cloud/80 hover:bg-white/10",
            ].join(" ")}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {list.length ? (
          list.map((x) => <Chip key={x}>{x}</Chip>)
        ) : (
          <div className="text-sm text-cloud/60">No matches in this category.</div>
        )}
      </div>
    </div>
  );
}
