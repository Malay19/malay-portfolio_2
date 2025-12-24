import React from "react";
import { motion, AnimatePresence } from "framer-motion";

// A subtle easter egg: if the user idles or hovers the corner long enough, the cat appears.
export function EasterEggCat() {
  const [show, setShow] = React.useState(false);
  const [quote, setQuote] = React.useState("You found me. Now go ship something. 🐾");

  React.useEffect(() => {
    const quotes = [
      "You found me. Now go ship something. 🐾",
      "If your dashboard needs a legend, it needs a rewrite. 😼",
      "Stakeholders don’t want charts. They want decisions. 🧠",
      "Small wins compound. Keep going. ✨",
    ];
    const t = setTimeout(() => {
      setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
      setShow(true);
      const t2 = setTimeout(() => setShow(false), 5500);
      return () => clearTimeout(t2);
    }, 16000); // idle trigger
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div
        className="h-10 w-10 rounded-full border border-white/10 bg-white/5 grid place-items-center cursor-pointer select-none"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        aria-label="Easter egg"
        title="(hover a bit)"
      >
        <span className="text-lg">🐱</span>
      </div>

      <AnimatePresence>
        {show ? (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            className="absolute bottom-14 right-0 w-64 rounded-xl border border-white/10 bg-anthracite/90 p-3 text-sm text-cloud shadow-soft"
          >
            <div className="text-cloud/90">{quote}</div>
            <div className="mt-2 text-xs text-taupe">ps: yes, this is intentional.</div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
