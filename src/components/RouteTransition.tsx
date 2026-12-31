"use client";

import { usePathname } from "next/navigation";

/**
 * Route-to-route page transition wrapper:
 * - Keyed on pathname so every navigation triggers a crisp GPU pop-up rise
 *   (`sd-route-in`) and a Solar Ember top-edge travel bar (`sd-route-bar`).
 * - Respects `prefers-reduced-motion: reduce` and keeps content visible with JS off.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="sd-route-in flex-1">
      <span aria-hidden="true" className="sd-route-bar" />
      {children}
    </div>
  );
}
