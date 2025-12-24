import React from "react";
import { profile } from "../content/profile";

export function Insights() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {profile.latestPosts.map((p) => (
        <a
          key={p.title}
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="rounded-xl2 border border-white/10 bg-white/5 p-5 hover:bg-white/10 transition"
        >
          <div className="text-xs text-taupe">{p.date}</div>
          <div className="mt-2 text-sm font-semibold">{p.title}</div>
          <div className="mt-2 text-sm text-cloud/70 leading-relaxed">{p.snippet}</div>
          <div className="mt-4 text-xs text-cloud/50 underline decoration-white/20">Open on LinkedIn</div>
        </a>
      ))}
    </div>
  );
}
