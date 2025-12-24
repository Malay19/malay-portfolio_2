import React from "react";
import { cn } from "../lib/utils";

export function Section(props: {
  id?: string;
  title: string;
  kicker?: string; // optional small label above title

  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={props.id} className={cn("px-5 sm:px-8 scroll-mt-24", props.className)}>
      <div className="mx-auto w-full max-w-6xl py-14 sm:py-20">
        <div className="mb-8">
          {props.kicker ? (
            <div className="text-sm text-taupe">{props.kicker}</div>
          ) : null}
          <h2 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight">
            {props.title}
          </h2>
        </div>
        {props.children}
      </div>
    </section>
  );
}
