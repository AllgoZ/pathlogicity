import Link from "next/link";
import Image from "next/image";

/**
 * The Path Logicity logo, as supplied by the client (pinwheel + wordmark in one
 * picture). `tone` is the TEXT colour: "dark" = the supplied colours, for light
 * surfaces (default), "light" = the same picture with its lettering in white,
 * for the footer and photography. Served unoptimised: the original is small and
 * re-encoding would soften it.
 */
export function Logo({ tone = "dark", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const src = tone === "light" ? "/client/logo-lockup-white.png" : "/client/logo-lockup.png";
  return (
    <Link href="/" aria-label="Path Logicity — home" className={`group inline-flex items-center ${className}`} data-slot="logo">
      <Image src={src} alt="Path Logicity" width={217} height={66} preload unoptimized className="h-11 w-auto max-[359px]:h-9 lg:h-12" />
    </Link>
  );
}
