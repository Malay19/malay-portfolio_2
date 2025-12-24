import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader(props: { onDone: () => void }) {
  const [hide, setHide] = React.useState(false);

  React.useEffect(() => {
    // show once per session
    const key = "mp_loader_seen";
    const seen = sessionStorage.getItem(key);
    if (seen) {
      props.onDone();
      return;
    }
    const t1 = setTimeout(() => setHide(true), 1100);
    const t2 = setTimeout(() => {
      sessionStorage.setItem(key, "1");
      props.onDone();
    }, 1550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [props]);

  return (
    <AnimatePresence>
      {!hide ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
        >
          <div className="text-center">
            <motion.div
              className="text-4xl sm:text-5xl font-semibold tracking-tight"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              MP
            </motion.div>
            <motion.div
              className="mt-3 text-sm text-taupe"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.15 } }}
            >
              loading…
            </motion.div>
            <motion.div
              className="mx-auto mt-6 h-1 w-40 rounded-full bg-white/10 overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.2 } }}
            >
              <motion.div
                className="h-full w-1/2 rounded-full bg-peri"
                initial={{ x: "-100%" }}
                animate={{ x: "200%", transition: { duration: 0.9, ease: "easeInOut" } }}
              />
            </motion.div>
            <div className="mt-4 text-xs text-cloud/50">
              (short, skippable, and only once per session)
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
