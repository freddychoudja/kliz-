"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CopyButton } from "./CopyButton";

export type Tab = { label: string; fact: string; code: string };

/** A row of names and one panel. The highlight slides to the chosen name. */
export function Tabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(0);
  const id = useId();

  function onKey(event: React.KeyboardEvent, index: number) {
    const step = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + tabs.length) % tabs.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  const tab = tabs[active];

  return (
    <div className="tabs" data-reveal>
      <div className="tab-names" role="tablist" aria-label={label}>
        {tabs.map((item, index) => (
          <button
            key={item.label}
            id={`${id}-tab-${index}`}
            role="tab"
            type="button"
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => onKey(event, index)}
          >
            {index === active && <motion.span className="tab-mark" layoutId={`${id}-mark`} aria-hidden="true" />}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="tab-stage" id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="code" data-ui>
              <pre>
                <code>{tab.code}</code>
              </pre>
              <CopyButton text={tab.code} />
            </div>
            <p className="tab-fact">{tab.fact}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
