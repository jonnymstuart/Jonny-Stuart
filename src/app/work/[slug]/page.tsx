import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseHeader } from "@/components/work/CaseHeader";
import { ServiceTagPill } from "@/components/work/ServiceTagPill";
import { getWorkCaseStudy, workCaseStudies } from "@/lib/work";

export function generateStaticParams() {
  return workCaseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = getWorkCaseStudy((await params).slug);
  if (!study) return {};
  return {
    title: `${study.client} — Case study`,
    description: study.summary,
  };
}

function SidebarLabel({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-[16px] leading-[1.44] tracking-[0.02em] text-ink">
      {children}
    </h3>
  );
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const study = getWorkCaseStudy((await params).slug);
  if (!study) notFound();

  const hero = study.images.hero ?? study.images.thumb;

  return (
    <article className="min-h-screen bg-[#f7f6f2] pb-[160px]">
      <CaseHeader study={study} />

      {/* Hero image, overlapping the header band bottom */}
      <div className="mx-auto -mt-[206px] max-w-[1384px] px-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero}
          alt={`${study.client} hero`}
          className="h-[420px] w-full rounded-[20px] object-cover lg:h-[871px]"
        />
      </div>

      {/* Body: sidebar + copy */}
      <div className="mx-auto mt-[114px] grid max-w-[1300px] gap-16 border-t border-ink/10 px-6 pt-[120px] lg:grid-cols-[445px_1fr] lg:gap-0">
        <aside className="lg:pl-[110px]">
          <div className="max-w-[308px]">
            <SidebarLabel>Team</SidebarLabel>
            <p className="mt-[8px] font-diatype text-[16px] leading-[1.44] text-ink/50">
              {study.team}
            </p>

            <div className="mt-[46px]">
              <SidebarLabel>Input</SidebarLabel>
              <div className="mt-[14px] flex flex-wrap gap-x-[6px] gap-y-[10px]">
                {study.inputTags.map((t) => (
                  <ServiceTagPill key={t} tag={t} variant="ink" />
                ))}
              </div>
            </div>

            <div className="mt-[46px]">
              <SidebarLabel>Deliverables</SidebarLabel>
              <div className="mt-[14px] flex flex-wrap gap-x-[6px] gap-y-[10px]">
                {study.deliverableTags.map((t) => (
                  <ServiceTagPill key={t} tag={t} variant="ink" />
                ))}
              </div>
            </div>

            <div className="mt-[46px]">
              <SidebarLabel>Duration</SidebarLabel>
              <p className="mt-[8px] font-diatype text-[16px] leading-[1.44] text-ink/50">
                {study.duration}
              </p>
            </div>

            <div className="mt-[46px]">
              <SidebarLabel>Tech stack</SidebarLabel>
              <p className="mt-[8px] font-diatype text-[16px] leading-[1.44] text-ink/50">
                {study.techStack}
              </p>
            </div>
          </div>
        </aside>

        <div className="max-w-[621px]">
          <h2 className="font-diatype text-[30px] font-medium leading-none tracking-[-0.03em] text-ink">
            The challenge
          </h2>
          <p className="mt-[16px] font-diatype text-[16px] leading-[1.44] text-ink/50">
            {study.challenge}
          </p>

          <h2 className="mt-[56px] font-diatype text-[30px] font-medium leading-none tracking-[-0.03em] text-ink">
            The results
          </h2>
          <div className="mt-[16px] space-y-[22px]">
            {study.results.map((p, i) => (
              <p
                key={i}
                className="font-diatype text-[16px] leading-[1.44] text-ink/50"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="mx-auto mt-[120px] max-w-[1134px] space-y-[28px] px-5">
        {study.images.gallery[0] && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={study.images.gallery[0]}
            alt={`${study.client} work detail`}
            className="w-full rounded-[20px] object-cover"
          />
        )}

        {study.images.panels && (
          <div className="grid gap-[28px] lg:grid-cols-2">
            {study.images.panels.map((p, i) => (
              <div
                key={i}
                className="flex h-[480px] items-end justify-center overflow-hidden rounded-[20px] lg:h-[737px]"
                style={{ backgroundColor: p.bg }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.src}
                  alt={`${study.client} app screen ${i + 1}`}
                  className="mt-[112px] w-[55%] self-start object-contain"
                />
              </div>
            ))}
          </div>
        )}

        {study.images.gallery.slice(1).map((src, i) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={src}
            src={src}
            alt={`${study.client} work detail ${i + 2}`}
            className="w-full rounded-[20px] object-cover"
          />
        ))}

        {study.images.caption && (
          <p className="pt-[8px] font-diatype text-[14px] leading-[1.3] tracking-[-0.02em] text-ink">
            {study.images.caption}
          </p>
        )}
      </div>

      {/* Back link */}
      <div className="mt-[120px] text-center">
        <Link
          href="/work"
          className="border-b border-ink/50 pb-[4px] font-diatype text-[16px] text-ink transition-opacity hover:opacity-60"
        >
          All case studies
        </Link>
      </div>
    </article>
  );
}
