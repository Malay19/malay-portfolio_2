import React from "react";
import { cn } from "../lib/utils";

export function Chip(props: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cloud/90",
        props.className
      )}
    >
      {props.children}
    </span>
  );
}
