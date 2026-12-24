import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark" | "mark";
  className?: string;
}

/**
 * Renders the official StackDrove Brand Book logo assets.
 * Source files originate from /Brand/ (stackdrove-brand-book (1).pdf).
 * - "dark":  #0B1220 logo for white / light backgrounds (stackdrove-color.svg)
 * - "light": #FFFFFF logo for #0B1220 / dark backgrounds (stackdrove-inverse.svg)
 * - "mark":  Standalone flowing-piping S mark
 */
export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src="/brand/stackdrove-mark.svg"
        alt="StackDrove"
        width={36}
        height={36}
        className={`h-9 w-9 shrink-0 ${className}`}
        priority
      />
    );
  }

  const src =
    variant === "light"
      ? "/brand/stackdrove-logo-light.svg"
      : "/brand/stackdrove-logo-dark.svg";

  return (
    <Image
      src={src}
      alt="StackDrove"
      width={150}
      height={40}
      className={`h-8 w-auto shrink-0 sm:h-9 ${className}`}
      priority
    />
  );
}
