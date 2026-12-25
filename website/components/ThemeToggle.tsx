"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "./Icon";

type Theme = "light" | "dark";

function current(): Theme {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Follows the system until the visitor chooses, then remembers the choice. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(current());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => setTheme(current());
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("kliz-theme", next);
    } catch {
      /* Private mode: the choice lasts for this visit. */
    }
    setTheme(next);
  }

  const next = theme === "dark" ? "light" : "dark";

  return (
    <button className="icon-btn theme" type="button" onClick={toggle} aria-label={`Switch to ${next} theme`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 60, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.18 }}
          style={{ display: "grid" }}
        >
          <Icon name={theme === "dark" ? "sun" : "moon-plain"} />
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
