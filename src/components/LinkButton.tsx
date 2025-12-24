import React from "react";
import { cn } from "../lib/utils";

export function LinkButton(props: { href: string; children: React.ReactNode; className?: string; external?: boolean }) {
  const target = props.external ? "_blank" : undefined;
  const rel = props.external ? "noreferrer" : undefined;
  return (
    <a
      href={props.href}
      target={target}
      rel={rel}
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition shadow-sm bg-peri text-cloud hover:brightness-110",
        props.className
      )}
    >
      {props.children}
    </a>
  );
}
