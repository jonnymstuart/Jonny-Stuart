import { SecretWeaponBar } from "@/components/work/SecretWeaponBar";

/**
 * The case-study pages use the design's own chrome (sticky secret-weapon
 * bar) instead of the standard site nav/footer.
 */
export default function WorkLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="relative">
      <SecretWeaponBar />
      {/* The bar is sticky and sits over the page; cancel its height. */}
      <div className="lg:-mt-[84px]">{children}</div>
    </div>
  );
}
