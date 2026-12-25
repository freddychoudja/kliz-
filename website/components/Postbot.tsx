"use client";

import dynamic from "next/dynamic";
import { asset } from "@/lib/site";

/* The postbot character comes from page-mascot (MIT, Kamran Ahmed). It turns
   its head toward the pointer and reacts when it is clicked. */
const Mascot = dynamic(() => import("page-mascot").then((module) => module.Mascot), { ssr: false });

export function Postbot({ size = 120, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`postbot ${className}`.trim()} style={{ width: size, height: size }}>
      <Mascot
        directions={asset("/mascots/postbot-directions.webp")}
        reactions={asset("/mascots/postbot-reactions.webp")}
        size={size}
        label="The kliz postbot. It watches your pointer; click it."
      />
    </span>
  );
}
