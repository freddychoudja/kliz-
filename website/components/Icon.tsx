import { asset } from "@/lib/site";

/** One Phosphor icon from the sprite in public/icons.svg. Decorative by default. */
export function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg className={`ico ${className}`.trim()} aria-hidden="true" focusable="false">
      <use href={asset(`/icons.svg#${name}`)} />
    </svg>
  );
}
