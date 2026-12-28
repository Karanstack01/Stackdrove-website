"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Calendar,
  Check,
  Compass,
  Layers,
  Mail,
  Phone,
  Plug,
  Workflow,
} from "lucide-react";
import { useDiscoveryCall } from "@/components/DiscoveryCallProvider";
import { SITE_CONFIG } from "@/lib/site-config";

type ScreenMode = 0 | 1 | 2 | 3;

const SCREEN_MODES: { label: string; tag: string }[] = [
  { label: "SD Core", tag: "OS v1.0" },
  { label: "Ops Pulse", tag: "MIS" },
  { label: "Flow Map", tag: "RULES" },
  { label: "Terminal", tag: "CLI" },
];

type PreviewKey = "systems" | "automation" | "dashboards";

const MAX_CORD_STRETCH = 116;

function KeywordPreview({
  keyword,
  href,
  active,
  onEnter,
  onLeave,
  children,
}: {
  keyword: string;
  href: string;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
  children: React.ReactNode;
}) {
  return (
    <span
      className="relative inline-block"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <Link
        href={href}
        onFocus={onEnter}
        onBlur={onLeave}
        className="font-medium text-[var(--sd-text)] underline decoration-[var(--sd-border-strong)] decoration-dotted underline-offset-[5px] transition-colors duration-200 hover:text-[#1D1D1F] hover:decoration-[#1D1D1F] dark:hover:text-[#FFFFFF] dark:hover:decoration-[#FFFFFF]"
      >
        {keyword}
      </Link>

      {/* Tilted floating miniature UI preview card (inspired by video 00:02) */}
      <span
        aria-hidden={!active}
        className={`pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 hidden w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] p-3 text-left shadow-[0_20px_48px_-16px_rgba(0,0,0,0.28)] transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:block dark:shadow-[0_22px_50px_-14px_rgba(0,0,0,0.8)] ${
          active
            ? "translate-y-0 rotate-[-2deg] scale-100 opacity-100"
            : "translate-y-2 rotate-[-5deg] scale-95 opacity-0"
        }`}
      >
        {children}
      </span>
    </span>
  );
}

function ScreenContent({ mode, powered }: { mode: ScreenMode; powered: boolean }) {
  if (!powered) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#09090B]">
        <span className="h-[1px] w-4 rounded-full bg-[#FFFFFF]/25" />
      </div>
    );
  }

  if (mode === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-between bg-[#000000] p-2 text-[#F5F5F7]">
        <div className="flex w-full items-center justify-between text-[7px] font-medium tracking-wider text-[#FFFFFF]/85">
          <span>SD OS</span>
          <span className="h-1 w-1 rounded-full bg-[#FFFFFF] sd-pulse" />
        </div>
        <div className="flex flex-col items-center gap-1">
          <Image
            src="/brand/sd-symbol-light.png"
            alt="StackDrove mark"
            width={64}
            height={64}
            unoptimized
            className="h-7 w-7 object-contain"
          />
          <span className="font-code text-[6.5px] tracking-[0.12em] text-[#FFFFFF]">
            STACKDROVE
          </span>
        </div>
        <span className="font-code text-[6px] text-[#A1A1A6]">
          Click to switch
        </span>
      </div>
    );
  }

  if (mode === 1) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#1D1D1F] p-2 text-[#F5F5F7]">
        <div className="flex items-center justify-between text-[7px] font-medium text-[#FFFFFF]">
          <span>OPS MIS</span>
          <span>LIVE</span>
        </div>
        <div className="flex h-9 items-end gap-1">
          {[42, 68, 54, 84, 72, 95].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-[2px] ${
                i === 5 ? "bg-[#FFFFFF]" : "bg-[#EBEBEF]/60"
              }`}
            />
          ))}
        </div>
        <span className="font-code text-[6px] text-[#EBEBEF]/80">
          Clear visibility
        </span>
      </div>
    );
  }

  if (mode === 2) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#EBEBEF] p-2 text-[#1D1D1F]">
        <div className="flex items-center justify-between text-[7px] font-semibold text-[#1D1D1F]">
          <span>FLOW</span>
          <span>3 NODES</span>
        </div>
        <div className="space-y-1">
          {["01 Intake", "02 Route", "03 Notify"].map((step, i) => (
            <div
              key={step}
              className={`rounded px-1.5 py-0.5 text-[6.5px] font-semibold ${
                i === 2
                  ? "bg-[#1D1D1F] text-[#FFFFFF]"
                  : "bg-white text-[#1D1D1F]"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
        <span className="font-code text-[6px] text-[#6E6E73]">Auto-synced</span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#09090B] p-2 font-code text-[6.5px] leading-snug text-[#FFFFFF]">
      <div className="flex items-center justify-between text-[6px] text-[#A1A1A6]">
        <span>karan@sd</span>
        <span>●</span>
      </div>
      <div className="space-y-0.5">
        <p>&gt; audit.flow()</p>
        <p className="text-[#EBEBEF]">&gt; fix.process()</p>
        <p>&gt; build.sys()</p>
      </div>
      <p className="text-[6px] text-[#A1A1A6]">ready_</p>
    </div>
  );
}

export function FounderInteractiveStage() {
  const { openDiscoveryModal } = useDiscoveryCall();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragOriginRef = useRef<{
    pointerX: number;
    pointerY: number;
    startX: number;
    startY: number;
  } | null>(null);

  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [plugged, setPlugged] = useState(true);
  const [screenMode, setScreenMode] = useState<ScreenMode>(0);
  const [bootFlash, setBootFlash] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<PreviewKey | null>(null);
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const flashBoot = () => {
    setBootFlash(true);
    window.setTimeout(() => setBootFlash(false), 380);
  };

  const reconnect = () => {
    setPos({ x: 0, y: 0 });
    setPlugged(true);
    flashBoot();
  };

  const unplug = () => {
    setPlugged(false);
  };

  const cycleScreen = () => {
    if (!plugged) {
      reconnect();
      return;
    }
    setScreenMode((m) => ((m + 1) % SCREEN_MODES.length) as ScreenMode);
    flashBoot();
  };

  const handlePcPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow clicking the screen button cleanly without hijacking small taps
    dragOriginRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: pos.x,
      startY: pos.y,
    };
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePcPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.pointerX;
    const dy = e.clientY - dragOriginRef.current.pointerY;
    const nextX = Math.max(-22, Math.min(130, dragOriginRef.current.startX + dx));
    const nextY = Math.max(-18, Math.min(24, dragOriginRef.current.startY + dy));
    setPos({ x: nextX, y: nextY });

    const dist = Math.hypot(nextX, nextY);
    if (plugged && dist > MAX_CORD_STRETCH) {
      setPlugged(false);
    }
  };

  const handlePcPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const moved =
      dragOriginRef.current &&
      Math.hypot(
        e.clientX - dragOriginRef.current.pointerX,
        e.clientY - dragOriginRef.current.pointerY
      ) > 5;
    setDragging(false);
    dragOriginRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!moved) {
      cycleScreen();
    } else if (!plugged && Math.hypot(pos.x, pos.y) < 36) {
      reconnect();
    }
  };

  const copyText = async (key: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      if (key === "email") window.location.href = `mailto:${value}`;
      else window.location.href = SITE_CONFIG.phoneHref;
    }
  };

  // Live elastic quadratic Bézier power cord connecting PC back to wall outlet
  const pcAnchorX = 112 + pos.x;
  const pcAnchorY = 104 + pos.y;
  const socketX = 216;
  const socketY = 82;
  const plugEndX = plugged ? socketX - 4 : pcAnchorX + 34;
  const plugEndY = plugged ? socketY + 2 : pcAnchorY + 28;
  const sag = plugged ? Math.max(12, 34 - Math.abs(pos.x) * 0.2) : 28;
  const midX = (pcAnchorX + plugEndX) / 2;
  const midY = Math.max(pcAnchorY, plugEndY) + sag;
  const cordPath = `M ${pcAnchorX} ${pcAnchorY} Q ${midX} ${midY} ${plugEndX} ${plugEndY}`;

  return (
    <div
      ref={stageRef}
      className="relative overflow-visible rounded-3xl border border-[var(--sd-border-strong)] bg-[var(--sd-surface)] px-6 py-10 shadow-[0_14px_40px_-24px_rgba(0,0,0,0.14)] sm:px-12 sm:py-14 lg:px-16"
    >
      {/* Subtle architectural corner status */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--sd-muted)]">
        <span className="font-heading font-semibold text-[#1D1D1F] dark:text-[#FFFFFF]">
          Founder Profile
        </span>
        <span className="font-code text-xs text-[var(--sd-muted)]">
          {plugged
            ? `CRT: ${SCREEN_MODES[screenMode].label} · click screen or drag`
            : "Power unplugged · click socket to reconnect"}
        </span>
      </div>

      {/* INTERACTIVE RETRO WORKSTATION + WALL SOCKET */}
      <div className="relative h-[152px] w-full max-w-[320px] select-none">
        {/* Live elastic SVG power cord */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          viewBox="0 0 320 152"
          fill="none"
          aria-hidden="true"
        >
          <path
            d={cordPath}
            stroke={plugged ? "#1D1D1F" : "#8E8E93"}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="dark:stroke-[#A1A1A6]"
            style={{
              transition: dragging ? "none" : "d 420ms cubic-bezier(0.22,1,0.36,1)",
            }}
          />
          {!plugged && (
            <g transform={`translate(${plugEndX - 5}, ${plugEndY - 3}) rotate(22)`}>
              <rect width="10" height="7" rx="1.8" fill="#1D1D1F" className="dark:fill-[#F5F5F7]" />
              <line x1="10" y1="2" x2="14" y2="2" stroke="#6E6E73" strokeWidth="1.4" />
              <line x1="10" y1="5" x2="14" y2="5" stroke="#6E6E73" strokeWidth="1.4" />
            </g>
          )}
        </svg>

        {/* Wall Power Outlet Socket (Click to unplug / reconnect) */}
        <button
          type="button"
          onClick={plugged ? unplug : reconnect}
          aria-label={plugged ? "Unplug power cord" : "Reconnect power cord"}
          className="focus-royal group absolute left-[204px] top-[68px] z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--sd-border-strong)] bg-[var(--sd-bg)] shadow-xs transition-[background-color,border-color,transform] duration-200 hover:border-[#1D1D1F] dark:hover:border-[#FFFFFF]"
        >
          <span className="flex items-center gap-1">
            <span
              className={`h-2 w-[2px] rounded-full transition-colors ${
                plugged ? "bg-[#1D1D1F] dark:bg-[#FFFFFF]" : "bg-[var(--sd-muted)]/60"
              }`}
            />
            <span
              className={`h-2 w-[2px] rounded-full transition-colors ${
                plugged ? "bg-[#1D1D1F] dark:bg-[#FFFFFF]" : "bg-[var(--sd-muted)]/60"
              }`}
            />
          </span>
        </button>

        {/* Quiet Reconnect Pill when unplugged */}
        {!plugged && (
          <button
            type="button"
            onClick={reconnect}
            className="sd-pop-confirm focus-royal absolute left-[176px] top-[34px] z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1D1D1F]/25 bg-[#1D1D1F] px-2.5 py-1 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#000000] dark:border-[#FFFFFF]/40 dark:bg-[#FFFFFF] dark:text-[#000000]"
          >
            <Plug className="h-3 w-3" aria-hidden="true" />
            <span>Reconnect</span>
          </button>
        )}

        {/* Draggable & Clickable Miniature Retro Desktop Workstation */}
        <div
          role="button"
          tabIndex={0}
          aria-label="Interactive StackDrove retro workstation — click to switch screen mode or drag to unplug"
          onPointerDown={handlePcPointerDown}
          onPointerMove={handlePcPointerMove}
          onPointerUp={handlePcPointerUp}
          onPointerCancel={handlePcPointerUp}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              cycleScreen();
            }
          }}
          style={{
            transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${(pos.x * 0.045).toFixed(2)}deg)`,
            transition: dragging
              ? "none"
              : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="focus-royal absolute left-0 top-1 z-20 w-[114px] cursor-grab rounded-[14px] border border-[#1D1D1F]/16 bg-[#E5E5EA] p-2.5 shadow-[0_14px_26px_-14px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.85)] active:cursor-grabbing touch-none dark:border-[#F5F5F7]/18 dark:bg-[#1C1C1E] dark:shadow-[0_18px_34px_-14px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          {/* Recessed CRT screen bezel */}
          <div
            className={`relative h-[74px] w-full overflow-hidden rounded-[8px] border border-[#1D1D1F]/25 bg-[#09090B] shadow-inner transition-[filter] duration-200 ${
              bootFlash ? "brightness-150" : "brightness-100"
            }`}
          >
            <ScreenContent mode={screenMode} powered={plugged} />
            {/* Subtle CRT scanlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 3px)",
              }}
            />
          </div>

          {/* Lower chassis floppy slot & power LED */}
          <div className="mt-2 flex items-center justify-between px-0.5">
            <span className="flex items-center gap-1">
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${
                  plugged
                    ? "bg-[#FFFFFF] shadow-[0_0_6px_rgba(255,255,255,0.8)]"
                    : "bg-[#6E6E73]/40"
                }`}
              />
              <span className="font-code text-[6px] font-semibold tracking-wider text-[#6E6E73] dark:text-[#A1A1A6]">
                SD-01
              </span>
            </span>
            <span className="h-[3px] w-8 rounded-full bg-[#1D1D1F]/35 dark:bg-[#000000]" />
          </div>

          {/* Subtle chassis base foot */}
          <span
            aria-hidden="true"
            className="mx-auto mt-1 block h-1 w-20 rounded-b-sm bg-[#1D1D1F]/12 dark:bg-black/35"
          />
        </div>
      </div>

      {/* EDITORIAL FOUNDER BIO & HOVER-PREVIEW KEYWORDS */}
      <div className="mt-8 max-w-2xl">
        <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[var(--sd-text)] sm:text-3xl">
          Hey, I&apos;m Karan
        </h2>
        <p className="mt-1 text-sm font-medium text-[#1D1D1F] dark:text-[#FFFFFF]">
          {SITE_CONFIG.founderTitle} · {SITE_CONFIG.location}
        </p>

        <p className="mt-5 text-[15px] leading-[1.7] text-[var(--sd-muted)] sm:text-base">
          I founded {SITE_CONFIG.company} to work at the intersection of
          day-to-day business operations and practical software engineering.
          Every engagement starts with operational analysis—removing manual
          friction and fixing handoffs before writing code—so teams get systems
          they actually rely on.
        </p>

        <p className="mt-4 text-[15px] leading-[1.7] text-[var(--sd-muted)] sm:text-base">
          I focus on{" "}
          <KeywordPreview
            keyword="business systems"
            href="/systems"
            active={hoveredKey === "systems"}
            onEnter={() => setHoveredKey("systems")}
            onLeave={() => setHoveredKey(null)}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1D1D1F] dark:text-[#FFFFFF]">
                12-System Portfolio
              </span>
              <Layers className="h-3.5 w-3.5 text-[var(--sd-muted)]" />
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-xs">
              {["CRM Pipeline", "HRMS Portal", "Billing Flow", "MIS Views"].map(
                (m) => (
                  <span
                    key={m}
                    className="rounded-lg bg-[var(--sd-surface-2)] px-2 py-1 text-[var(--sd-text)]"
                  >
                    {m}
                  </span>
                )
              )}
            </div>
          </KeywordPreview>
          ,{" "}
          <KeywordPreview
            keyword="workflow automation"
            href="/solutions/workflow-automation"
            active={hoveredKey === "automation"}
            onEnter={() => setHoveredKey("automation")}
            onLeave={() => setHoveredKey(null)}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1D1D1F] dark:text-[#FFFFFF]">
                Deterministic Flows
              </span>
              <Workflow className="h-3.5 w-3.5 text-[var(--sd-muted)]" />
            </div>
            <div className="mt-2.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-[var(--sd-surface-2)] px-2.5 py-1 text-[var(--sd-text)]">
                <span>Trigger → Rules</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-[#1D1D1F] px-2.5 py-1 text-white">
                <span>Email &amp; WhatsApp</span>
                <Check className="h-3 w-3 text-[#FFFFFF]" />
              </div>
            </div>
          </KeywordPreview>
          , and{" "}
          <KeywordPreview
            keyword="operational dashboards"
            href="/dme"
            active={hoveredKey === "dashboards"}
            onEnter={() => setHoveredKey("dashboards")}
            onLeave={() => setHoveredKey(null)}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1D1D1F] dark:text-[#FFFFFF]">
                MIS &amp; DME Clarity
              </span>
              <BarChart3 className="h-3.5 w-3.5 text-[var(--sd-muted)]" />
            </div>
            <div className="mt-2.5 flex h-12 items-end gap-1.5 rounded-lg bg-[var(--sd-surface-2)] p-2">
              {[45, 70, 58, 86, 96].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-[2px] ${
                    i === 4
                      ? "bg-[#1D1D1F] dark:bg-[#FFFFFF]"
                      : "bg-[#6E6E73]/45"
                  }`}
                />
              ))}
            </div>
          </KeywordPreview>
          .
        </p>

        {/* Minimal Dotted Icon Row (exact video 00:04–00:10 feel + copy tooltip!) */}
        <div className="mt-8 flex flex-wrap items-center gap-3 text-[var(--sd-muted)]">
          <Link
            href="/systems"
            aria-label="Systems Portfolio"
            className="focus-royal flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[var(--sd-muted)] transition-colors hover:border-[var(--sd-border-strong)] hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
          </Link>
          <span aria-hidden="true">·</span>

          <Link
            href="/how-we-work"
            aria-label="How We Work"
            className="focus-royal flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[var(--sd-muted)] transition-colors hover:border-[var(--sd-border-strong)] hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
          </Link>
          <span aria-hidden="true">·</span>

          <button
            type="button"
            onClick={() => copyText("phone", SITE_CONFIG.phone)}
            aria-label={`Copy phone number ${SITE_CONFIG.phone}`}
            className="focus-royal relative flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[var(--sd-muted)] transition-colors hover:border-[var(--sd-border-strong)] hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
          >
            {copiedKey === "phone" ? (
              <Check className="h-4 w-4 text-[#1D1D1F] dark:text-[#FFFFFF]" aria-hidden="true" />
            ) : (
              <Phone className="h-4 w-4" aria-hidden="true" />
            )}
            {copiedKey === "phone" && (
              <span className="sd-pop-confirm pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#1D1D1F] px-2.5 py-1 text-xs font-medium text-white shadow-sm dark:bg-[#FFFFFF] dark:text-[#000000]">
                Copied
              </span>
            )}
          </button>
          <span aria-hidden="true">·</span>

          <button
            type="button"
            onClick={() => copyText("email", SITE_CONFIG.email)}
            aria-label={`Copy email ${SITE_CONFIG.email}`}
            className="focus-royal relative flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[var(--sd-muted)] transition-colors hover:border-[var(--sd-border-strong)] hover:bg-[var(--sd-surface-2)] hover:text-[var(--sd-text)]"
          >
            {copiedKey === "email" ? (
              <Check className="h-4 w-4 text-[#1D1D1F] dark:text-[#FFFFFF]" aria-hidden="true" />
            ) : (
              <Mail className="h-4 w-4" aria-hidden="true" />
            )}
            {copiedKey === "email" && (
              <span className="sd-pop-confirm pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#1D1D1F] px-2.5 py-1 text-xs font-medium text-white shadow-sm dark:bg-[#FFFFFF] dark:text-[#000000]">
                Copied
              </span>
            )}
          </button>
          <span aria-hidden="true">·</span>

          <button
            type="button"
            onClick={() =>
              openDiscoveryModal(undefined, "About Founder — Discovery Call")
            }
            aria-label="Book a discovery call with Karan"
            className="focus-royal inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--sd-border-strong)] bg-[var(--sd-surface-2)]/70 px-3 text-xs font-medium text-[var(--sd-text)] transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink dark:hover:border-[#FFFFFF] dark:hover:bg-[#FFFFFF] dark:hover:text-[#000000]"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book call</span>
          </button>
        </div>
      </div>
    </div>
  );
}
