"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, GUIDE, REPO } from "@/lib/site";
import { Icon } from "./Icon";

const LINKS = [
  { href: "/", label: "Product" },
  { href: "/use/", label: "Use it" },
  { href: "/engines/", label: "Engines" },
  { href: "/community/", label: "Community" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  /* Step aside on the way down, come back on the way up. */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last.current) > 6) {
        setHidden(y > last.current && y > 320);
        last.current = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  /* The sheet closes on navigation and on Escape, and holds the page still. */
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    document.body.style.overflow = "hidden";
    lenis?.stop();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="nav" data-hidden={hidden && !open ? "" : undefined}>
      <div className="nav-row">
        <Link className="nav-mark" href="/" aria-label="kliz home">
          <img src={asset("/brand/lockup-horizontal-light.svg")} alt="kliz" width={104} height={36} />
        </Link>

        <nav className="nav-links" aria-label="Main">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
          <a href={GUIDE}>Guide</a>
        </nav>

        <a className="icon-btn" href={REPO} aria-label="kliz on GitHub">
          <Icon name="github" />
        </a>
        <Link className="btn btn-primary" href="/use/">
          Install
        </Link>
        <button
          className="icon-btn menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="menu-sheet"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="sheet"
            id="menu-sheet"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="sheet-links" aria-label="Menu">
              {[...LINKS, { href: GUIDE, label: "Guide" }].map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + index * 0.06, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {link.href.startsWith("/") && link.href !== GUIDE ? (
                    <Link href={link.href} aria-current={isCurrent(link.href) ? "page" : undefined}>
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href}>{link.label}</a>
                  )}
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="sheet-foot"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.26, duration: 0.3 }}
            >
              <Link className="btn btn-primary" href="/use/">
                Install kliz
              </Link>
              <a className="btn btn-secondary" href={REPO}>
                View on GitHub
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
