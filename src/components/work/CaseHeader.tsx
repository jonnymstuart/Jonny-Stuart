import { isDark } from "@/lib/theme";
import type { WorkCaseStudy } from "@/lib/work";

/**
 * Detail-page header band: per-study colour, eyebrow, giant client title,
 * summary and the three-stat row. Dark header colours flip all text to
 * light automatically. The hero image overlaps the band's bottom edge
 * (pulled up by the page with a negative margin).
 */
export function CaseHeader({ study }: { study: WorkCaseStudy }) {
  const dark = isDark(study.theme.header);
  const ink = dark ? "text-white" : "text-ink";
  const muted = dark ? "text-white/60" : "text-[#8c8095]";

  return (
    <header
      className="rounded-b-[18px] pb-[300px] pt-[150px] lg:pt-[256px]"
      style={{ backgroundColor: study.theme.header }}
    >
      <p
        className={`text-center font-display text-[22px] leading-[0.95] ${ink}`}
      >
        Case study
      </p>

      <div className="mx-auto mt-[6px] max-w-[1208px] overflow-hidden px-6">
        <h1
          className={`text-center font-diatype text-[64px] font-medium leading-[0.93] tracking-[-0.03em] lg:text-[122px] ${ink}`}
        >
          {study.client}
        </h1>
      </div>

      <p
        className={`mx-auto mt-[22px] max-w-[646px] px-6 text-center font-diatype text-[18px] leading-[1.44] ${muted}`}
      >
        {study.summary}
      </p>

      <div className="mx-auto mt-[118px] flex max-w-[1300px] flex-col items-center justify-center gap-10 px-6 lg:flex-row lg:gap-0">
        {study.stats.map((s) => (
          <div key={s.label} className="flex-1 text-center">
            <div
              className={`font-diatype text-[42px] font-medium leading-[0.93] tracking-[-0.03em] ${ink}`}
            >
              {s.value}
            </div>
            <div
              className={`mx-auto mt-[12px] max-w-[281px] font-diatype text-[18px] leading-[1.44] ${muted}`}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </header>
  );
}
