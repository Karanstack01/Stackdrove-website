"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  HeroOperationsPreview,
  type ModuleKey,
} from "@/components/previews/HeroOperationsPreview";

interface MacBookWorkspaceStageProps {
  activeModule: ModuleKey;
  onModuleChange: (next: ModuleKey) => void;
}

const KEY_ROWS = [14, 14, 13, 12, 11] as const;

/**
 * Scroll-driven single-piece MacBook Pro clamshell:
 * - Zero Open/Close buttons — scrolling smoothly drives the physical bottom hinge!
 * - Single connected chassis: keyboard deck stays permanently anchored at the hinge seam
 *   while the dual-sided lid swings smoothly from closed (outer aluminum lid + SD emblem)
 *   to upright open (`rotateX(-82deg) -> 0deg`).
 * - Authentic Liquid Retina XDR notch cutting down into a slim macOS menu bar strip.
 * - Boot sequence: Lid opens -> StackDrove SD monogram boots inside screen -> live interactive
 *   Operations Workspace illuminates seamlessly edge-to-edge inside a fixed-size frame.
 */
export function MacBookWorkspaceStage({
  activeModule,
  onModuleChange,
}: MacBookWorkspaceStageProps) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      const id = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(id);
    }

    let rafId = 0;
    const measure = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Stay strictly closed until the section clearly appears in the viewport (top <= 62% vh),
      // then smoothly open flap -> boot SD logo -> illuminate dashboard right in front of the viewer.
      const raw = (vh * 0.62 - rect.top) / (vh * 0.48);
      setProgress(Math.min(1, Math.max(0, raw)));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Phase 1 (0.00 -> 0.56): Single lid flap hinges smoothly backward from closed to upright
  const lidT = Math.min(1, Math.max(0, progress / 0.56));
  const lidEased = 1 - Math.pow(1 - lidT, 3);
  const lidAngleDeg = -84 * (1 - lidEased); // -84deg folded down -> 0deg fully open

  // Phase 2 (0.44 -> 0.72): StackDrove SD monogram boot screen fades in, then dissolves cleanly
  const logoIn = Math.min(1, Math.max(0, (progress - 0.36) / 0.2));
  const logoOut = Math.min(1, Math.max(0, (progress - 0.62) / 0.16));
  const logoOpacity = Math.max(0, logoIn * (1 - logoOut));

  // Phase 3 (0.64 -> 0.94): Live StackDrove Operations Workspace illuminates to 100%
  const dashT = Math.min(1, Math.max(0, (progress - 0.62) / 0.28));
  const dashEased = 1 - Math.pow(1 - dashT, 2.2);

  // Subtle ambient backlight spill onto the keyboard keys as lid lifts
  const spillOpacity = Math.min(0.75, lidEased * 0.75);

  return (
    <div
      id="live-workspace"
      ref={sectionRef}
      className="relative mx-auto w-full max-w-[960px] scroll-mt-24 pt-1"
    >
      <div className="sd-mac-scroll-scene relative mx-auto w-full">
        {/* Soft studio catchlight halo behind right edge */}
        <div
          aria-hidden="true"
          style={{ opacity: 0.25 + lidEased * 0.5 }}
          className="pointer-events-none absolute -right-4 top-1/2 h-[260px] w-[260px] -translate-y-1/2 rounded-full bg-[#EA580C]/20 blur-[80px] sm:h-[340px] sm:w-[340px]"
        />

        {/* ONE UNIFIED MACBOOK CHASSIS — lid is physically hinged to the top edge of the keyboard deck */}
        <div className="relative mx-auto w-full max-w-[920px]">
          {/* HINGED LID — transform-origin locked at exact bottom seam meeting the deck */}
          <div className="sd-mac-hinge-outer relative z-20 mx-auto w-[96%]">
            <div
              className="sd-mac-hinge-flap relative w-full"
              style={{
                transform: `rotateX(${lidAngleDeg.toFixed(2)}deg)`,
              }}
            >
              {/* INNER FACE: Authentic Notched MacBook Pro Liquid Retina Display */}
              <div className="sd-mac-face-screen relative overflow-hidden rounded-t-[16px] rounded-b-[4px] border border-[#3E3B37]/80 bg-[#09090A] p-[6px] pb-[7px] shadow-[0_24px_56px_-22px_rgba(0,0,0,0.58),inset_0_1px_0_rgba(255,255,255,0.22)] sm:rounded-t-[20px] sm:p-[8px] sm:pb-[8px]">
                {/* Right-rim warm specular catchlight */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-4 right-0 w-[1.5px] bg-gradient-to-b from-transparent via-[#FDBA74]/50 to-transparent"
                />

                {/* Compact fixed-height Retina glass — entire MacBook fits cleanly in one viewport */}
                <div className="relative flex flex-col overflow-hidden rounded-[7px] bg-[#080706] sm:rounded-[9px] lg:h-[468px]">
                  {/* macOS Top Menu Bar + Authentic Centered Hardware Notch */}
                  <div
                    aria-hidden="true"
                    className="relative flex h-[22px] shrink-0 items-center justify-between bg-[#141312] px-3.5 text-[10px] font-medium text-[#E7E5E4]/80 sm:h-[26px]"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="font-heading font-semibold text-white">SD</span>
                      <span className="hidden sm:inline opacity-80">Operations</span>
                      <span className="hidden md:inline opacity-60">Workflows</span>
                    </div>

                    {/* REAL MacBook Pro Hardware Notch cutting down into menu bar */}
                    <div className="absolute left-1/2 top-0 z-20 flex h-[18px] w-[106px] -translate-x-1/2 items-center justify-center gap-2 rounded-b-[10px] bg-[#09090A] shadow-[0_1px_0_rgba(255,255,255,0.06)] sm:h-[22px] sm:w-[132px] sm:rounded-b-[12px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1F2430] ring-1 ring-white/10" />
                      <span className="h-1 w-1 rounded-full bg-[#22C55E] shadow-[0_0_5px_#22C55E]" />
                    </div>

                    <div className="flex items-center gap-2 text-[10px] opacity-80">
                      <span className="hidden sm:inline">Live</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
                    </div>
                  </div>

                  {/* Viewport hosting Boot Logo layer -> Full Operations Workspace */}
                  <div className="relative min-h-0 flex-1 bg-[#080706]">
                    {/* LAYER 1: Live Interactive StackDrove Operations Workspace */}
                    <div
                      className="h-full transition-[transform] duration-200 ease-out"
                      style={{
                        opacity: dashEased,
                        transform: `scale(${(0.985 + dashEased * 0.015).toFixed(4)})`,
                        pointerEvents: dashT > 0.5 ? "auto" : "none",
                      }}
                    >
                      <HeroOperationsPreview
                        embedded
                        activeModule={activeModule}
                        onModuleChange={onModuleChange}
                      />
                    </div>

                    {/* LAYER 2: StackDrove Logo Boot Screen (shows cleanly first, then fades into workspace) */}
                    {logoOpacity > 0.01 && (
                      <div
                        aria-hidden="true"
                        style={{ opacity: logoOpacity }}
                        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[#0B0A09]"
                      >
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#EA580C]/45 bg-[#161311] shadow-[0_0_48px_-8px_rgba(234,88,12,0.65)] sm:h-20 sm:w-20">
                          <Image
                            src="/brand/sd-symbol-light.png"
                            alt=""
                            width={52}
                            height={52}
                            unoptimized
                            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                          />
                        </div>
                        <span className="font-heading text-xs font-medium tracking-[0.26em] text-[#F7F5F2]/90 uppercase">
                          Stackdrove
                        </span>
                        <div className="h-[3px] w-36 overflow-hidden rounded-full bg-white/15 sm:w-44">
                          <div
                            className="h-full origin-left rounded-full bg-[#EA580C]"
                            style={{
                              transform: `scaleX(${Math.min(1, Math.max(0.08, (progress - 0.36) / 0.34)).toFixed(3)})`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* OUTER FACE (BACK OF LID): Solid Midnight anodized aluminum shell seen while closed/opening */}
              <div
                aria-hidden="true"
                className="sd-mac-face-lid-back absolute inset-0 flex items-center justify-center overflow-hidden rounded-[20px] border border-[#3E4554]/55 bg-gradient-to-br from-[#232936] via-[#171B24] to-[#0E1117] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.16),inset_-2px_0_0_rgba(251,146,60,0.45)] sm:rounded-[24px]"
              >
                <div className="flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                  <Image
                    src="/brand/sd-symbol-light.png"
                    alt=""
                    width={96}
                    height={96}
                    unoptimized
                    className="h-14 w-14 object-contain opacity-30 sm:h-20 sm:w-20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* PERMANENTLY ATTACHED KEYBOARD DECK BASE — anchored right on the hinge seam */}
          <div aria-hidden="true" className="relative z-10 mx-auto -mt-[2px] w-full">
            {/* Solid Hinge Cylinder physically joining lid to base */}
            <div className="mx-auto h-[6px] w-[78%] rounded-b-[3px] bg-gradient-to-b from-[#070708] via-[#1B1D22] to-[#0B0C0E] shadow-[0_2px_6px_rgba(0,0,0,0.5)] sm:h-[7px]" />

            {/* Perspective wider-at-front trapezoid aluminum unibody keyboard deck */}
            <div className="sd-mac-deck-perspective relative hidden sm:block sm:h-[78px] lg:h-[94px]">
              <div className="sd-mac-deck-plane absolute inset-x-0 top-0 mx-auto h-[112px] w-[96%] overflow-hidden rounded-b-[16px] border-x border-b border-black/25 bg-gradient-to-b from-[#2B2D33] via-[#3A3D45] to-[#23252A] px-6 pb-2.5 pt-2 shadow-[inset_0_2px_6px_rgba(0,0,0,0.45),inset_0_-1px_0_rgba(255,255,255,0.22)] lg:h-[136px] lg:px-8">
                {/* Warm amber screen light spilling dynamically onto keyboard */}
                <div
                  style={{ opacity: spillOpacity }}
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_85%_at_50%_18%,rgba(251,146,60,0.34),transparent_72%)]"
                />

                {/* Edge-to-edge Magic Keyboard well */}
                <div className="relative z-10 mx-auto flex h-[56%] w-full flex-col justify-between gap-[3px] rounded-[7px] bg-[#16171A]/90 p-[5px] shadow-[inset_0_1px_3px_rgba(0,0,0,0.75)]">
                  {KEY_ROWS.map((count, rIdx) => (
                    <div key={rIdx} className="flex flex-1 gap-[3px]">
                      {Array.from({ length: count }).map((_, kIdx) => (
                        <span
                          key={kIdx}
                          className="flex-1 rounded-[2.5px] bg-[#2C2F36]/95 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)]"
                        />
                      ))}
                    </div>
                  ))}
                  <div className="flex flex-1 gap-[3px]">
                    <span className="w-[13%] rounded-[2.5px] bg-[#2C2F36]/95" />
                    <span className="w-[11%] rounded-[2.5px] bg-[#2C2F36]/95" />
                    <span className="flex-1 rounded-[2.5px] bg-[#343840] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]" />
                    <span className="w-[11%] rounded-[2.5px] bg-[#2C2F36]/95" />
                    <span className="w-[13%] rounded-[2.5px] bg-[#2C2F36]/95" />
                  </div>
                </div>

                {/* Centered Glass Force Touch Trackpad */}
                <div className="relative z-10 mx-auto mt-2.5 h-[33%] w-[36%] rounded-[8px] border border-white/10 bg-gradient-to-b from-[#2A2C32]/90 to-[#33363D]/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.35)]" />
              </div>
            </div>

            {/* Machined Front Lip with Thumb Notch */}
            <div className="relative z-10 mx-auto -mt-[2px] h-[10px] w-full rounded-b-[14px] border-x border-b border-black/35 bg-gradient-to-b from-[#454851] via-[#26282E] to-[#111216] shadow-[0_18px_36px_-14px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] sm:h-[12px] sm:w-[99%] sm:rounded-b-[16px]">
              <div className="mx-auto h-[4px] w-20 rounded-b-md bg-gradient-to-b from-[#0A0A0C] to-[#23252A] sm:h-[5px] sm:w-28" />
            </div>
          </div>

          {/* Grounded ambient desk shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto -mt-1 h-7 w-[86%] rounded-full bg-black/26 blur-2xl dark:bg-black/80"
          />
        </div>
      </div>
    </div>
  );
}
