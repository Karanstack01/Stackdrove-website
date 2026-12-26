import Image from "next/image";

interface GeometryBackdropProps {
  variant?: "hero" | "story" | "cta";
  className?: string;
}

/**
 * Reusable layered isometric geometry backdrop using the user's
 * brand artwork (`public/brand/layered-geometry.jpg`), color-graded
 * seamlessly via CSS hue-rotation + soft edge masks to match the
 * Forest Green (#263F35) & Signal Lime (#C9EF36) identity in
 * both Light and Dark modes.
 */
export function GeometryBackdrop({
  variant = "hero",
  className = "",
}: GeometryBackdropProps) {
  if (variant === "hero") {
    return (
      <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
        {/* Right-flank architectural geometry */}
        <div className="sd-geometry-blend absolute -right-24 top-6 h-[520px] w-[520px] overflow-hidden rounded-[64px] [mask-image:radial-gradient(ellipse_70%_70%_at_64%_42%,#000_18%,transparent_100%)] lg:h-[620px] lg:w-[620px]">
          <Image
            src="/brand/layered-geometry.jpg"
            alt=""
            fill
            priority
            sizes="620px"
            className="object-cover"
          />
        </div>
        {/* Soft mirrored left-corner counter-balance */}
        <div className="sd-geometry-blend absolute -left-32 bottom-6 hidden h-[400px] w-[400px] scale-x-[-1] overflow-hidden rounded-[56px] opacity-65 [mask-image:radial-gradient(ellipse_66%_66%_at_58%_50%,#000_12%,transparent_100%)] lg:block">
          <Image
            src="/brand/layered-geometry.jpg"
            alt=""
            fill
            sizes="400px"
            className="object-cover"
          />
        </div>
      </div>
    );
  }

  if (variant === "story") {
    return (
      <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
        <div className="sd-geometry-blend-subtle absolute -right-28 top-24 h-[560px] w-[560px] overflow-hidden rounded-[64px] [mask-image:radial-gradient(ellipse_68%_68%_at_62%_48%,#000_10%,transparent_100%)]">
          <Image
            src="/brand/layered-geometry.jpg"
            alt=""
            fill
            sizes="560px"
            className="object-cover"
          />
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none ${className}`}>
      <div className="sd-geometry-blend-subtle absolute -left-24 -bottom-16 h-[420px] w-[420px] rotate-12 overflow-hidden rounded-[56px] [mask-image:radial-gradient(ellipse_68%_68%_at_50%_50%,#000_12%,transparent_100%)]">
        <Image
          src="/brand/layered-geometry.jpg"
          alt=""
          fill
          sizes="420px"
          className="object-cover"
        />
      </div>
      <div className="sd-geometry-blend-subtle absolute -right-20 -top-12 hidden h-[360px] w-[360px] scale-x-[-1] overflow-hidden rounded-[56px] opacity-70 [mask-image:radial-gradient(ellipse_68%_68%_at_50%_50%,#000_12%,transparent_100%)] md:block">
        <Image
          src="/brand/layered-geometry.jpg"
          alt=""
          fill
          sizes="360px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
