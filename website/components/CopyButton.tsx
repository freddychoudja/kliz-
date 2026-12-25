"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "./Icon";

export function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 1600);
  }

  const label = state === "done" ? "Copied" : state === "failed" ? "Select it" : "Copy";

  return (
    <button className="copy" type="button" onClick={copy} data-done={state === "done" ? "" : undefined}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.14 }}
        >
          <Icon name={state === "done" ? "check" : "copy"} />
          {label}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
