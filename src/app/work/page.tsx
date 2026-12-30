import type { Metadata } from "next";
import { CaseGrid } from "@/components/work/CaseGrid";
import { workCaseStudies } from "@/lib/work";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "We build the future for our exceptional roster of clients — selected case studies from Explode Studio.",
};

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-[#1c0f29] pb-[140px]">
      {/* Hero */}
      <div className="pt-[150px] lg:pt-[278px]">
        <p className="text-center font-display text-[22px] leading-[0.95] text-white">
          Case studies
        </p>
        <h1 className="mx-auto mt-[22px] max-w-[1298px] px-6 text-center font-diatype text-[52px] font-medium leading-[0.93] tracking-[-0.03em] text-white lg:text-[82px]">
          We build the future
          <br />
          for our{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(91deg, #ffcf52 16%, #5d63ff 38%, #ffcf52 52%)",
            }}
          >
            exceptional
          </span>
          <br />
          roster of clients
        </h1>
      </div>

      {/* Filters + cards + load more */}
      <div className="mt-[120px] lg:mt-[180px]">
        <CaseGrid studies={workCaseStudies} />
      </div>
    </div>
  );
}
