import Link from "next/link";

/**
 * Sticky mini-bar from the design: white rounded bar with the gradient
 * "secret weapon" line and a Book a call button. Shared by the hub and
 * detail pages.
 */
export function SecretWeaponBar() {
  return (
    <div className="pointer-events-none sticky top-[20px] z-50 hidden justify-center px-6 lg:flex">
      <div className="pointer-events-auto flex h-[64px] w-full max-w-[751px] items-center justify-between rounded-[27px] border border-black/5 bg-white pl-[24px] pr-[10px] shadow-[0_18px_40px_-24px_rgba(0,0,0,0.35)]">
        <p className="w-[200px] font-diatype text-[12px] leading-[1.39]">
          <span className="text-[#776983]">
            Liquid design and development services, for the{" "}
          </span>
          <span className="font-medium text-black">AI-powered era.</span>
        </p>
        <p
          className="bg-clip-text font-diatype text-[20px] font-medium leading-[0.9] tracking-[-0.03em] text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(88deg, #1f35ff 2.7%, #d55746 44.2%, #2a37f4 84.3%, #e85b33 129.8%, #2e38ef 168.6%, #ff5f1b 218.1%, #3f3bde 270.3%)",
          }}
        >
          Make design &amp; development your new secret weapon.
        </p>
        <Link
          href="/contact"
          className="grid h-[44px] w-[120px] shrink-0 place-items-center rounded-[16px] bg-ink font-diatype text-[16px] leading-[0.95] text-white transition-opacity hover:opacity-85"
        >
          Book a call
        </Link>
      </div>
    </div>
  );
}
