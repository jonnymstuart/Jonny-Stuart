"use client";

import { useMemo, useState } from "react";
import { CaseCard } from "@/components/work/CaseCard";
import {
  FILTER_ORDER,
  SERVICE_TAGS,
  type ServiceTag,
  type WorkCaseStudy,
} from "@/lib/work";

const PAGE = 3;

/**
 * Hub filter bar + card list. "Show all" resets; a tag filters the list.
 * "Load 3 more" reveals the next page of cards.
 */
export function CaseGrid({ studies }: { studies: WorkCaseStudy[] }) {
  const [active, setActive] = useState<ServiceTag | null>(null);
  const [visible, setVisible] = useState(PAGE);

  const filtered = useMemo(
    () => (active ? studies.filter((s) => s.tags.includes(active)) : studies),
    [studies, active],
  );
  const shown = filtered.slice(0, visible);
  const remaining = filtered.length - shown.length;

  const pick = (tag: ServiceTag | null) => {
    setActive(tag);
    setVisible(PAGE);
  };

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap items-center justify-center gap-x-[11px] gap-y-[10px] px-6">
        <button
          type="button"
          onClick={() => pick(null)}
          className={`h-[42px] cursor-pointer rounded-[18px] px-[19px] font-diatype text-[18px] leading-[1.44] text-white transition-colors ${
            active === null
              ? "bg-[#2e44ff]"
              : "border border-white/20 hover:border-white/50"
          }`}
        >
          Show all
        </button>
        {FILTER_ORDER.map((tag) => {
          const meta = SERVICE_TAGS[tag];
          const on = active === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => pick(on ? null : tag)}
              className={`inline-flex h-[42px] cursor-pointer items-center gap-[9px] rounded-[18px] px-[14px] font-diatype text-[18px] leading-[1.44] text-white transition-colors ${
                on
                  ? "bg-[#2e44ff]"
                  : "border border-white/20 hover:border-white/50"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/work/icons/${meta.icon}-light.svg`}
                alt=""
                width={21}
                height={21}
                className="h-[21px] w-[21px]"
              />
              {meta.filterLabel}
            </button>
          );
        })}
      </div>

      {/* Cards */}
      <div className="mx-auto mt-[62px] flex w-full max-w-[1304px] flex-col gap-[56px] px-5 lg:px-0">
        {shown.map((s) => (
          <CaseCard key={s.slug} study={s} />
        ))}
        {shown.length === 0 && (
          <p className="py-24 text-center font-diatype text-[18px] text-white/50">
            No case studies in this category yet.
          </p>
        )}
      </div>

      {/* Load more */}
      {remaining > 0 && (
        <div className="mt-[72px] flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="cursor-pointer border-b border-white/60 pb-[6px] font-diatype text-[16px] leading-[0.95] text-white transition-opacity hover:opacity-60"
          >
            Load {Math.min(PAGE, remaining)} more
          </button>
        </div>
      )}
    </>
  );
}
