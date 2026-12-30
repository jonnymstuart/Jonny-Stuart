import Link from "next/link";
import { ServiceTagPill } from "@/components/work/ServiceTagPill";
import { isDark } from "@/lib/theme";
import type { WorkCaseStudy } from "@/lib/work";

/**
 * Hub case-study card: image section (per-study thumb colour) over an info
 * panel (per-study panel colour). Dark surfaces flip their text to light
 * automatically.
 */
export function CaseCard({ study }: { study: WorkCaseStudy }) {
  const darkPanel = isDark(study.theme.panel);

  return (
    <Link
      href={`/work/${study.slug}`}
      className="group block w-full"
      aria-label={`${study.client} case study`}
    >
      {/* Image section */}
      <div
        className="relative h-[480px] overflow-hidden rounded-t-[20px] lg:h-[651px]"
        style={{ backgroundColor: study.theme.thumb }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={study.images.thumb}
          alt={`${study.client} work`}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-rise)] group-hover:scale-[1.02]"
        />
      </div>

      {/* Info panel */}
      <div
        className="relative rounded-b-[18px] px-[28px] pb-[24px] pt-[26px]"
        style={{ backgroundColor: study.theme.panel }}
      >
        <h2
          className={`font-diatype text-[42px] font-medium leading-[0.93] tracking-[-0.03em] ${
            darkPanel ? "text-white" : "text-ink"
          }`}
        >
          {study.client}
        </h2>
        <p
          className={`mt-[10px] font-diatype text-[18px] leading-[1.44] ${
            darkPanel ? "text-white/50" : "text-ink/50"
          }`}
        >
          {study.summary}
        </p>

        <div className="mt-[18px] flex flex-wrap items-center gap-x-[6px] gap-y-[8px]">
          {study.tags.map((t) => (
            <ServiceTagPill key={t} tag={t} variant={darkPanel ? "light" : "ink"} />
          ))}
          <span
            className={`ml-[36px] font-diatype text-[16px] leading-[1.44] ${
              darkPanel ? "text-white" : "text-ink"
            }`}
          >
            {study.duration}
          </span>
        </div>
      </div>
    </Link>
  );
}
