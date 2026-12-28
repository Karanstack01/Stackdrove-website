export type SectionArtKey = "architecture" | "systems" | "clarity" | "cta";

interface SectionArtworkProps {
  variant: SectionArtKey;
  opacity?: "subtle" | "balanced" | "rich";
  className?: string;
}

/**
 * Lightweight architectural vignette veil letting the unified global StealthMatrixField
 * animated dot-matrix flow continuously through every section while keeping copy razor-sharp.
 */
export function SectionArtwork({ className = "" }: SectionArtworkProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 72% 64% at 50% 50%, var(--sd-bg) 0%, transparent 100%)",
        }}
      />
    </div>
  );
}
