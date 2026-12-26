import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark" | "forest" | "mark" | "mark-light" | "mark-forest";
  className?: string;
}

/**
 * Renders the official Stackdrove logo assets sourced directly from /SD/logos/.
 * - "dark":        Exact stackdrove-primary-black-transparent-4k.png (light backgrounds)
 * - "light":       Exact stackdrove-primary-white-transparent-4k.png (dark backgrounds)
 * - "forest":      Deep forest green (#263F35) variant
 * - "mark":        Standalone architectural SD symbol (#000000)
 * - "mark-light":  Standalone architectural SD symbol (#FFFFFF)
 * - "mark-forest": Standalone architectural SD symbol (#263F35)
 */
export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  if (variant === "mark" || variant === "mark-light" || variant === "mark-forest") {
    const src =
      variant === "mark-light"
        ? "/brand/sd-symbol-light.png"
        : variant === "mark-forest"
        ? "/brand/sd-symbol-forest.png"
        : "/brand/sd-symbol-dark.png";

    return (
      <Image
        src={src}
        alt="Stackdrove"
        width={36}
        height={36}
        unoptimized
        className={`h-9 w-9 shrink-0 object-contain ${className}`}
        priority
      />
    );
  }

  const src =
    variant === "light"
      ? "/brand/stackdrove-primary-white-transparent-4k.png"
      : variant === "forest"
      ? "/brand/sd-logo-forest.png"
      : "/brand/stackdrove-primary-black-transparent-4k.png";

  return (
    <Image
      src={src}
      alt="Stackdrove"
      width={5325}
      height={1240}
      unoptimized
      className={`h-8 w-auto shrink-0 object-contain sm:h-9 ${className}`}
      priority
    />
  );
}
