"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Entrances shared by every page. Nothing is hidden ahead of time: a part is
    set to its start only as it crosses into view, so a missed trigger never
    leaves content invisible. Pictures marked data-shutter open once. */
export function PageMotion() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const page = document.getElementById("page");
      if (!page) return;
      const $$ = (selector: string, root: ParentNode = page) => gsap.utils.toArray<HTMLElement>(selector, root);

      /* The shutter is CSS; this only says when. Without motion it is open already. */
      const seen = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("is-in");
            seen.unobserve(entry.target);
          }
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      $$("[data-shutter]").forEach((node) => seen.observe(node));

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const enter = (trigger: Element, targets: gsap.TweenTarget, vars: gsap.TweenVars = {}) =>
          ScrollTrigger.create({
            trigger,
            start: "top 90%",
            once: true,
            onEnter: () =>
              gsap.from(targets, {
                y: 28,
                opacity: 0,
                duration: 0.9,
                ease: "expo.out",
                clearProps: "transform,opacity",
                ...vars,
              }),
          });

        /* Each revealed block arrives part by part, in reading order. */
        for (const block of $$("main [data-reveal]")) {
          const parts = block.children.length > 1 && !block.matches("h2, p, ul") ? block.children : block;
          enter(block, parts, { stagger: 0.08 });
        }

        /* Lists arrive row by row. */
        for (const list of $$(".rows, .roster, .plan, .englist, .faces")) {
          enter(list, list.children, { y: 18, duration: 0.7, stagger: 0.06 });
        }

        /* The footer address rises line by line as the page closes. */
        for (const address of $$(".foot-address")) enter(address, address.children, { y: 40, stagger: 0.1 });

        /* The relay engraving drifts a little inside its frame. */
        for (const picture of $$(".relay-pic img")) {
          gsap.fromTo(
            picture,
            { yPercent: -4, scale: 1.08 },
            {
              yPercent: 4,
              scale: 1.08,
              ease: "none",
              scrollTrigger: { trigger: picture.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }

        const refresh = () => ScrollTrigger.refresh();
        document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh);
        return () => window.removeEventListener("load", refresh);
      });

      return () => seen.disconnect();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
