import React from "react";
import { cn } from "../lib/utils";

export function Button(props: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "solid" | "ghost" }) {
  const variant = props.variant ?? "solid";
  return (
    <button
      {...props}
      className={cn(
        "rounded-xl px-4 py-2 text-sm font-medium transition shadow-sm",
        variant === "solid"
          ? "bg-peri text-cloud hover:brightness-110"
          : "bg-transparent text-cloud hover:bg-white/5 border border-white/10",
        props.className
      )}
    />
  );
}
