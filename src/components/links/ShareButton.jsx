import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FiShare2 } from "react-icons/fi";

import { copyText } from "../../utils/clipboard";

const ShareButton = ({ title, text }) => {
  const [message, setMessage] = useState("");
  const timer = useRef();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (value) => {
    setMessage(value);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 2000);
  };

  const share = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }
    try {
      await copyText(url);
      flash("Link copied");
    } catch {
      flash("Couldn't copy link");
    }
  };

  return (
    <div className="relative">
      <motion.button
        type="button"
        onClick={share}
        whileTap={{ scale: 0.94 }}
        aria-label="Share this page"
        className="icon-button"
      >
        <FiShare2 className="text-lg" aria-hidden="true" />
      </motion.button>
      <div
        aria-live="polite"
        className="pointer-events-none absolute right-0 top-12 z-10"
      >
        <AnimatePresence>
          {message && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="whitespace-nowrap rounded-md bg-ink-strong px-3 py-1.5 text-xs font-semibold text-white shadow-lift dark:bg-ink-inverse dark:text-ink-strong"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ShareButton;
