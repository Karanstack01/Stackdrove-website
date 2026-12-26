interface LayeredGeometryProps {
  variant?: "hero-right" | "hero-left" | "section";
  className?: string;
}

/**
 * Architectural layered isometric block geometry — rendered in calm
 * Mist (#F5F4EC), White (#FFFFFF), Slate (#4E5A53), and Midnight (#242B27)
 * with one selective Forest Green (#263F35) accent cap.
 */
export function LayeredGeometry({
  variant = "section",
  className = "",
}: LayeredGeometryProps) {
  if (variant === "hero-right") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <svg viewBox="0 0 420 420" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="sd-mist-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#E9F0E9" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="sd-slate-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4E5A53" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#242B27" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="sd-midnight-side" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#242B27" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#4E5A53" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="sd-orange-accent" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#263F35" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#263F35" stopOpacity="0.22" />
            </linearGradient>
          </defs>

          {/* Back tall column — pure architectural neutral */}
          <g opacity="0.9">
            <path d="M210 26L288 71L210 116L132 71Z" fill="url(#sd-mist-top)" stroke="#242B27" strokeOpacity="0.1" />
            <path d="M132 71L210 116V236L132 191Z" fill="url(#sd-midnight-side)" stroke="#242B27" strokeOpacity="0.08" />
            <path d="M288 71L210 116V236L288 191Z" fill="url(#sd-slate-side)" stroke="#4E5A53" strokeOpacity="0.1" />
          </g>

          {/* Mid staggered column — calm slate & mist */}
          <g opacity="0.92">
            <path d="M298 98L376 143L298 188L220 143Z" fill="url(#sd-mist-top)" stroke="#242B27" strokeOpacity="0.12" />
            <path d="M220 143L298 188V308L220 263Z" fill="url(#sd-midnight-side)" stroke="#242B27" strokeOpacity="0.1" />
            <path d="M376 143L298 188V308L376 263Z" fill="url(#sd-slate-side)" stroke="#4E5A53" strokeOpacity="0.12" />
          </g>

          {/* Left stepping pillar — calm mist */}
          <g opacity="0.88">
            <path d="M136 142L214 187L136 232L58 187Z" fill="url(#sd-mist-top)" stroke="#242B27" strokeOpacity="0.1" />
            <path d="M58 187L136 232V334L58 289Z" fill="url(#sd-midnight-side)" stroke="#242B27" strokeOpacity="0.08" />
            <path d="M214 187L136 232V334L214 289Z" fill="url(#sd-slate-side)" stroke="#4E5A53" strokeOpacity="0.1" />
          </g>

          {/* Single subtle Forest Green cap for balanced focal harmony */}
          <g>
            <path d="M228 214L306 259L228 304L150 259Z" fill="url(#sd-orange-accent)" stroke="#263F35" strokeOpacity="0.28" />
            <path d="M150 259L228 304V386L150 341Z" fill="url(#sd-midnight-side)" stroke="#242B27" strokeOpacity="0.12" />
            <path d="M306 259L228 304V386L306 341Z" fill="url(#sd-slate-side)" stroke="#4E5A53" strokeOpacity="0.14" />
          </g>

          {/* Fine architectural dashed guide edges */}
          <path d="M228 304L376 218" stroke="#4E5A53" strokeOpacity="0.16" strokeDasharray="3 4" />
          <path d="M136 232L210 189" stroke="#4E5A53" strokeOpacity="0.14" strokeDasharray="3 4" />
        </svg>
      </div>
    );
  }

  if (variant === "hero-left") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <svg viewBox="0 0 340 340" className="h-full w-full" fill="none">
          <g opacity="0.88">
            <path d="M126 42L204 87L126 132L48 87Z" fill="#FFFFFF" fillOpacity="0.82" stroke="#242B27" strokeOpacity="0.1" />
            <path d="M48 87L126 132V214L48 169Z" fill="#242B27" fillOpacity="0.06" stroke="#242B27" strokeOpacity="0.08" />
            <path d="M204 87L126 132V214L204 169Z" fill="#4E5A53" fillOpacity="0.1" stroke="#4E5A53" strokeOpacity="0.12" />

            <path d="M178 158L256 203L178 248L100 203Z" fill="#FFFFFF" fillOpacity="0.7" stroke="#242B27" strokeOpacity="0.1" />
            <path d="M100 203L178 248V312L100 267Z" fill="#242B27" fillOpacity="0.07" stroke="#242B27" strokeOpacity="0.1" />
            <path d="M256 203L178 248V312L256 267Z" fill="#263F35" fillOpacity="0.14" stroke="#263F35" strokeOpacity="0.2" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <svg viewBox="0 0 280 280" className="h-full w-full" fill="none">
        <path d="M140 30L220 76L140 122L60 76Z" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M140 76L220 122L140 168L60 122Z" fill="#4E5A53" fillOpacity="0.1" stroke="#4E5A53" strokeOpacity="0.18" />
        <path d="M140 122L220 168L140 214L60 168Z" stroke="currentColor" strokeOpacity="0.12" />
        <path d="M140 168L220 214L140 260L60 214Z" stroke="currentColor" strokeOpacity="0.08" />
      </svg>
    </div>
  );
}
