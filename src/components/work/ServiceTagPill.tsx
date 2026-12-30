import { SERVICE_TAGS, type ServiceTag } from "@/lib/work";

/**
 * Outline service-tag pill with icon, per the Figma design.
 * variant "ink"   — dark text/border for light surfaces (border ~20%).
 * variant "light" — white text/border for dark surfaces (border ~32%).
 *
 * Icon SVGs are the exact assets exported from Figma; the light set covers
 * every tag that appears on a dark surface in the design — low-code only
 * ships an ink asset, so the light variant inverts it with a CSS filter.
 */
const LIGHT_ICONS = new Set(["website", "app", "design", "custom-code", "brand"]);

export function ServiceTagPill({
  tag,
  variant,
}: {
  tag: ServiceTag;
  variant: "ink" | "light";
}) {
  const meta = SERVICE_TAGS[tag];
  const light = variant === "light";
  const iconSrc = light && !LIGHT_ICONS.has(meta.icon)
    ? `/work/icons/${meta.icon}-ink.svg`
    : `/work/icons/${meta.icon}-${light ? "light" : "ink"}.svg`;

  return (
    <span
      className={`inline-flex h-[42px] shrink-0 items-center gap-[9px] rounded-[18px] border px-[14px] font-diatype text-[18px] leading-[1.44] ${
        light
          ? "border-white/32 text-white"
          : "border-ink/20 text-ink"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={iconSrc}
        alt=""
        width={21}
        height={21}
        className={`h-[21px] w-[21px] ${
          light && !LIGHT_ICONS.has(meta.icon) ? "brightness-0 invert" : ""
        }`}
      />
      {meta.label}
    </span>
  );
}
