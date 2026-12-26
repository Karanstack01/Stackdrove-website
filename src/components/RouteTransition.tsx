"use client";

import { usePathname } from "next/navigation";

/**
 * Silky GPU-composited route/section entrance wrapper.
 * Keyed on pathname so every page switch animates smoothly at 60fps
 * with zero layout shift or blocking.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="sd-route-in flex-1">
      {children}
    </div>
  );
}
