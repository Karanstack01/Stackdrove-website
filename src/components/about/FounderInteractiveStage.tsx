"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  BarChart3,
  Calendar,
  Check,
  Compass,
  Layers,
  Mail,
  Phone,
  Workflow,
  Wrench,
} from "lucide-react";
import { useDiscoveryCall } from "@/components/DiscoveryCallProvider";
import { SITE_CONFIG } from "@/lib/site-config";

type ScreenMode = 0 | 1 | 2 | 3;
type CrackLevel = 0 | 1 | 2;
type PreviewKey = "systems" | "automation" | "dashboards";

const SCREEN_MODES: { label: string; tag: string }[] = [
  { label: "SD Core", tag: "OS v1.0" },
  { label: "Ops Pulse", tag: "MIS" },
  { label: "Flow Map", tag: "RULES" },
  { label: "Terminal", tag: "CLI" },
];

const PC_W = 132;
const PC_H = 128;
const ROPE_NODES = 14;
const ROPE_MAX_LEN = 122;
const ROPE_SEG = ROPE_MAX_LEN / (ROPE_NODES - 1);
const SNAP_DIST = 44;
const GRAVITY = 1280; // px/s^2 for tossed PC
const SHATTER_SPEED_1 = 520;
const SHATTER_SPEED_2 = 900;

interface RopeNode {
  x: number;
  y: number;
  ox: number;
  oy: number;
}

interface ShardParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  size: number;
  alpha: number;
  el: HTMLDivElement | null;
}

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
        className="font-medium text-ink underline decoration-line-strong decoration-dotted underline-offset-[5px] transition-colors duration-200 hover:text-brand-text hover:decoration-brand"
      >
        {keyword}
      </Link>
      <span
        aria-hidden={!active}
        className={`pointer-events-none absolute bottom-full left-1/2 z-30 mb-3 hidden w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-line-strong bg-surface p-3 text-left shadow-[var(--sd-shadow-drop)] transition-[opacity,transform] duration-200 sm:block ${
          active
            ? "translate-y-0 rotate-[-2deg] scale-100 opacity-100"
            : "translate-y-2 rotate-[-4deg] scale-95 opacity-0"
        }`}
      >
        {children}
      </span>
    </span>
  );
}

function ScreenContent({
  mode,
  powered,
  crackLevel,
}: {
  mode: ScreenMode;
  powered: boolean;
  crackLevel: CrackLevel;
}) {
  if (crackLevel === 2) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[var(--sd-takeover-bg)]">
        <span className="h-[1px] w-7 bg-brand/50" />
        <span className="sr-only">CRT glass shattered</span>
      </div>
    );
  }

  if (!powered) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[var(--sd-takeover-bg)]">
        <span className="h-[1px] w-5 rounded-full bg-white/25" />
      </div>
    );
  }

  if (mode === 0) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-between bg-[var(--sd-takeover-bg)] p-2 text-[var(--sd-takeover-ink)]">
        <div className="flex w-full items-center justify-between text-[7px] font-medium opacity-85">
          <span>SD OS</span>
          <span className="sd-pulse h-1.5 w-1.5 rounded-full bg-brand" />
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
          <span className="font-code text-[6.5px]">
            Stackdrove
          </span>
        </div>
        <span className="font-code text-[6px] opacity-65">Tap screen</span>
      </div>
    );
  }

  if (mode === 1) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[var(--sd-takeover-bg)] p-2 text-[var(--sd-takeover-ink)]">
        <div className="flex items-center justify-between text-[7px] font-medium">
          <span>OPS MIS</span>
          <span className="text-[var(--sd-takeover-accent)]">LIVE</span>
        </div>
        <div className="flex h-10 items-end gap-1">
          {[42, 68, 54, 84, 72, 95].map((h, i) => (
            <span
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-t-[2px] ${
                i === 5 ? "bg-brand" : "bg-white/55"
              }`}
            />
          ))}
        </div>
        <span className="font-code text-[6px] opacity-70">Clear views</span>
      </div>
    );
  }

  if (mode === 2) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-surface-2 p-2 text-ink">
        <div className="flex items-center justify-between text-[7px] font-semibold">
          <span>FLOW</span>
          <span className="text-brand-text">3 NODES</span>
        </div>
        <div className="space-y-1">
          {["01 Intake", "02 Route", "03 Notify"].map((step, i) => (
            <div
              key={step}
              className={`rounded px-1.5 py-0.5 text-[6.5px] font-semibold ${
                i === 2
                  ? "bg-brand text-brand-ink"
                  : "bg-surface text-ink"
              }`}
            >
              {step}
            </div>
          ))}
        </div>
        <span className="font-code text-[6px] text-muted">Auto-synced</span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--sd-takeover-bg)] p-2 font-code text-[6.5px] leading-snug text-[var(--sd-takeover-ink)]">
      <div className="flex items-center justify-between text-[6px] opacity-70">
        <span>karan@sd</span>
        <span className="text-[var(--sd-takeover-accent)]">ok</span>
      </div>
      <div className="space-y-0.5">
        <p>&gt; audit.flow()</p>
        <p className="opacity-85">&gt; fix.process()</p>
        <p className="text-[var(--sd-takeover-accent)]">&gt; build.sys()</p>
      </div>
      <p className="text-[6px] opacity-65">ready_</p>
    </div>
  );
}

/** Realistic SVG spiderweb glass fracture lines overlaid on CRT bezel */
function GlassCrackOverlay({ level }: { level: CrackLevel }) {
  if (level === 0) return null;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 112 78"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    >
      {/* Impact spiderweb core */}
      <g
        stroke="rgba(255,255,255,0.88)"
        strokeWidth={level === 2 ? "1.3" : "0.95"}
        strokeLinecap="round"
        fill="none"
      >
        <path d="M58 36 L22 10 M58 36 L8 42 M58 36 L30 74 M58 36 L92 12 M58 36 L108 44 M58 36 L84 74" />
        <path d="M40 23 L32 40 L44 55 L70 55 L82 40 L74 23 Z" strokeOpacity="0.65" />
        {level === 2 && (
          <>
            <path d="M58 36 L54 2 M58 36 L2 18 M58 36 L106 66 M58 36 L50 78" strokeWidth="1.1" />
            <path d="M26 14 L18 41 L34 66 L76 68 L98 42 L86 15 Z" strokeOpacity="0.78" />
            <path d="M52 32 L64 31 L66 43 L54 44 Z" fill="rgba(255,255,255,0.16)" />
          </>
        )}
      </g>
      {level === 2 && (
        <g fill="rgba(8,7,6,0.72)">
          <polygon points="52,32 64,31 62,40 55,41" />
          <polygon points="36,42 44,50 38,54 32,48" />
        </g>
      )}
    </svg>
  );
}

/**
 * Full-section interactive physics playground:
 * - Real 14-node Verlet physics power cord swaying under cursor, grabbable plug, magnetic wall socket!
 * - Entire SD-01 retro PC draggable & throwable across the full About Founder section with gravity,
 *   wall/floor/ceiling bouncing, velocity tracking, and realistic impact glass cracking & shattering!
 * - Real Power ON/OFF button on chassis + Reset + Repair CRT controls.
 * - Direct DOM transforms inside rAF -> locked 60fps with ZERO React re-renders during physics!
 */
export function FounderInteractiveStage() {
  const { openDiscoveryModal } = useDiscoveryCall();
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const pcRef = useRef<HTMLDivElement | null>(null);
  const cordPathRef = useRef<SVGPathElement | null>(null);
  const plugRef = useRef<SVGGElement | null>(null);
  const plugHitRef = useRef<HTMLButtonElement | null>(null);
  const sparkRef = useRef<HTMLDivElement | null>(null);
  const shardLayerRef = useRef<HTMLDivElement | null>(null);

  // React state ONLY for discrete UI modes (never per-frame coordinates!)
  const [plugged, setPlugged] = useState(true);
  const [powerOn, setPowerOn] = useState(true);
  const [crackLevel, setCrackLevel] = useState<CrackLevel>(0);
  const [screenMode, setScreenMode] = useState<ScreenMode>(0);
  const [bootFlash, setBootFlash] = useState(false);
  const [plugHover, setPlugHover] = useState(false);
  const [nearSocket, setNearSocket] = useState(false);
  const [hoveredKey, setHoveredKey] = useState<PreviewKey | null>(null);
  const [copiedKey, setCopiedKey] = useState<"email" | "phone" | null>(null);
  const [statusNote, setStatusNote] = useState("Drag PC, toss it, grab the plug, or switch power.");

  const pluggedRef = useRef(true);
  const powerOnRef = useRef(true);
  const crackRef = useRef<CrackLevel>(0);
  const copyTimerRef = useRef<number | null>(null);

  // Mutable physics state (zero React re-render overhead!)
  const physRef = useRef({
    arenaW: 800,
    arenaH: 520,
    socketX: 300,
    socketY: 132,
    pcX: 48,
    pcY: 74,
    pcVx: 0,
    pcVy: 0,
    pcRot: 0,
    pcVrot: 0,
    pcRestY: 74,
    grounded: true,
    draggingPc: false,
    draggingPlug: false,
    dragOffX: 0,
    dragOffY: 0,
    pointerX: -999,
    pointerY: -999,
    pointerVx: 0,
    pointerVy: 0,
    lastPointerX: 0,
    lastPointerY: 0,
    lastPointerT: 0,
    downX: 0,
    downY: 0,
    movedEnough: false,
    rope: [] as RopeNode[],
    shards: [] as ShardParticle[],
    shake: 0,
    nearSocketNow: false,
  });

  const flashBoot = useCallback(() => {
    setBootFlash(true);
    window.setTimeout(() => setBootFlash(false), 320);
  }, []);

  const emitSparks = useCallback((x: number, y: number) => {
    const el = sparkRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${(x - 16).toFixed(1)}px, ${(y - 16).toFixed(1)}px, 0) scale(1)`;
    el.style.opacity = "1";
    window.setTimeout(() => {
      if (sparkRef.current) {
        sparkRef.current.style.opacity = "0";
        sparkRef.current.style.transform = `translate3d(${(x - 16).toFixed(1)}px, ${(y - 16).toFixed(1)}px, 0) scale(1.8)`;
      }
    }, 180);
  }, []);

  const spawnShards = useCallback((cx: number, cy: number, count: number) => {
    const layer = shardLayerRef.current;
    if (!layer) return;
    const p = physRef.current;
    for (let i = 0; i < count; i++) {
      const div = document.createElement("div");
      const size = 4 + Math.random() * 8;
      div.className = "pointer-events-none absolute left-0 top-0";
      div.style.width = `${size}px`;
      div.style.height = `${size * (0.65 + Math.random() * 0.6)}px`;
      div.style.background =
        i % 3 === 0 ? "rgba(255,255,255,0.82)" : "rgba(220,232,245,0.68)";
      div.style.clipPath =
        i % 2 === 0
          ? "polygon(10% 0%, 100% 25%, 65% 100%, 0% 80%)"
          : "polygon(0% 20%, 88% 0%, 100% 90%, 28% 100%)";
      div.style.boxShadow = "0 1px 4px rgba(0,0,0,0.28)";
      layer.appendChild(div);

      const angle = Math.random() * Math.PI * 2;
      const spd = 140 + Math.random() * 340;
      p.shards.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 28,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd - 140,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 580,
        size,
        alpha: 1,
        el: div,
      });
    }
  }, []);

  const initRope = useCallback(() => {
    const p = physRef.current;
    const ax = p.pcX + PC_W - 6;
    const ay = p.pcY + PC_H - 36;
    const bx = p.socketX;
    const by = p.socketY;
    p.rope = Array.from({ length: ROPE_NODES }, (_, i) => {
      const t = i / (ROPE_NODES - 1);
      const x = ax + (bx - ax) * t;
      const y = ay + (by - ay) * t + Math.sin(t * Math.PI) * 16;
      return { x, y, ox: x, oy: y };
    });
  }, []);

  const setPlugState = useCallback(
    (next: boolean, reason?: string) => {
      if (pluggedRef.current === next) return;
      pluggedRef.current = next;
      setPlugged(next);
      const p = physRef.current;
      if (next) {
        emitSparks(p.socketX, p.socketY);
        if (powerOnRef.current && crackRef.current < 2) flashBoot();
        setStatusNote(reason ?? "Plugged into socket — power restored.");
      } else {
        setStatusNote(reason ?? "Cord unplugged — grab the plug to reconnect.");
      }
    },
    [emitSparks, flashBoot]
  );

  const registerImpact = useCallback(
    (speed: number, hitX: number, hitY: number) => {
      if (speed < SHATTER_SPEED_1) return;
      const p = physRef.current;
      p.shake = Math.min(10, speed / 95);
      const prev = crackRef.current;

      if (speed >= SHATTER_SPEED_2 && prev < 2) {
        crackRef.current = 2;
        setCrackLevel(2);
        spawnShards(hitX + PC_W / 2, hitY + PC_H / 2, 16);
        emitSparks(hitX + PC_W / 2, hitY + PC_H / 2);
        setStatusNote("CRT shattered! Click Repair CRT to fix the glass.");
      } else if (prev === 0) {
        crackRef.current = 1;
        setCrackLevel(1);
        spawnShards(hitX + PC_W / 2, hitY + PC_H / 2, 7);
        setStatusNote("Glass cracked! Toss harder to shatter or click Repair CRT.");
      } else if (prev === 1) {
        crackRef.current = 2;
        setCrackLevel(2);
        spawnShards(hitX + PC_W / 2, hitY + PC_H / 2, 14);
        emitSparks(hitX + PC_W / 2, hitY + PC_H / 2);
        setStatusNote("CRT shattered! Click Repair CRT to fix the glass.");
      }
    },
    [emitSparks, spawnShards]
  );

  const handleTogglePower = () => {
    const next = !powerOnRef.current;
    powerOnRef.current = next;
    setPowerOn(next);
    if (!pluggedRef.current) {
      setStatusNote(next ? "Switch ON, but cord is unplugged." : "Power switch OFF.");
    } else if (crackRef.current === 2) {
      emitSparks(physRef.current.pcX + PC_W / 2, physRef.current.pcY + 46);
      setStatusNote("Glass shattered — repair CRT before booting.");
    } else if (next) {
      flashBoot();
      setStatusNote(`Powered ON · ${SCREEN_MODES[screenMode].label}`);
    } else {
      setStatusNote("Powered OFF.");
    }
  };

  const handleRepair = () => {
    crackRef.current = 0;
    setCrackLevel(0);
    const p = physRef.current;
    p.shards.forEach((s) => s.el?.remove());
    p.shards = [];
    if (pluggedRef.current && powerOnRef.current) flashBoot();
    setStatusNote("CRT glass replaced and calibrated.");
  };

  const cycleScreen = () => {
    if (!pluggedRef.current) {
      setStatusNote("Unplugged — grab the plug and connect to socket.");
      return;
    }
    if (!powerOnRef.current) {
      powerOnRef.current = true;
      setPowerOn(true);
      flashBoot();
      setStatusNote(`Powered ON · ${SCREEN_MODES[screenMode].label}`);
      return;
    }
    if (crackRef.current === 2) {
      setStatusNote("CRT shattered — click Repair CRT.");
      return;
    }
    setScreenMode((m) => {
      const next = ((m + 1) % SCREEN_MODES.length) as ScreenMode;
      setStatusNote(`CRT: ${SCREEN_MODES[next].label}`);
      return next;
    });
    flashBoot();
  };

  // Main 60fps Verlet rope + PC bounce + shard particle loop (zero React re-renders!)
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const measure = () => {
      const rect = arena.getBoundingClientRect();
      const p = physRef.current;
      p.arenaW = Math.max(300, rect.width);
      p.arenaH = Math.max(460, rect.height);
      const isNarrow = p.arenaW < 640;
      p.socketX = isNarrow ? Math.min(p.arenaW - 34, 240) : 254;
      p.socketY = 142;
      if (p.rope.length === 0) {
        p.pcX = isNarrow ? 16 : 32;
        p.pcY = 76;
        p.pcRestY = p.pcY;
        initRope();
      }
      // Keep PC clamped cleanly inside resized arena
      p.pcX = Math.max(0, Math.min(p.arenaW - PC_W, p.pcX));
      p.pcY = Math.max(0, Math.min(p.arenaH - PC_H, p.pcY));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(arena);

    let rafId = 0;
    let lastT = performance.now();

    const step = (now: number) => {
      rafId = requestAnimationFrame(step);
      if (document.hidden) {
        lastT = now;
        return;
      }
      const dt = Math.min(0.032, Math.max(0.001, (now - lastT) / 1000));
      lastT = now;
      const p = physRef.current;

      // 1. Update PC rigid body physics when not dragging
      if (!p.draggingPc && !p.grounded) {
        p.pcVy += GRAVITY * dt;
        p.pcVx *= Math.pow(0.88, dt * 60 * 0.16);
        p.pcX += p.pcVx * dt;
        p.pcY += p.pcVy * dt;
        p.pcRot += p.pcVrot * dt;
        p.pcVrot *= 0.985;

        const maxX = Math.max(0, p.arenaW - PC_W);
        const maxY = Math.max(0, p.arenaH - PC_H);

        // Bounce off Left / Right walls
        if (p.pcX < 0) {
          p.pcX = 0;
          const impact = Math.abs(p.pcVx);
          p.pcVx = Math.abs(p.pcVx) * 0.56;
          p.pcVrot += p.pcVy * 0.04;
          registerImpact(impact, p.pcX, p.pcY);
        } else if (p.pcX > maxX) {
          p.pcX = maxX;
          const impact = Math.abs(p.pcVx);
          p.pcVx = -Math.abs(p.pcVx) * 0.56;
          p.pcVrot -= p.pcVy * 0.04;
          registerImpact(impact, p.pcX, p.pcY);
        }

        // Bounce off Ceiling / Floor
        if (p.pcY < 0) {
          p.pcY = 0;
          const impact = Math.abs(p.pcVy);
          p.pcVy = Math.abs(p.pcVy) * 0.48;
          registerImpact(impact, p.pcX, p.pcY);
        } else if (p.pcY > maxY) {
          p.pcY = maxY;
          const impact = Math.abs(p.pcVy);
          registerImpact(impact, p.pcX, p.pcY);
          p.pcVy = -Math.abs(p.pcVy) * 0.46;
          p.pcVx *= 0.78;
          p.pcRot *= 0.7;
          p.pcVrot *= 0.55;
          if (Math.abs(p.pcVy) < 55 && Math.abs(p.pcVx) < 30) {
            p.pcVy = 0;
            p.pcVx = 0;
            p.pcRot = 0;
            p.pcVrot = 0;
            p.grounded = true;
          }
        }
      } else if (p.draggingPc) {
        p.pcRot = Math.max(-16, Math.min(16, p.pointerVx * 0.012));
      } else {
        p.pcRot *= 0.85;
      }

      // Decay screen impact shake
      let sx = 0;
      let sy = 0;
      if (p.shake > 0.2) {
        sx = (Math.random() - 0.5) * p.shake;
        sy = (Math.random() - 0.5) * p.shake;
        p.shake *= 0.82;
      } else {
        p.shake = 0;
      }

      // PC cord anchor point (lower right side of chassis)
      const anchorX = p.pcX + PC_W - 6;
      const anchorY = p.pcY + PC_H - 36;

      // Yank cord out automatically if PC is pulled too far from socket!
      if (pluggedRef.current) {
        const cordDist = Math.hypot(p.socketX - anchorX, p.socketY - anchorY);
        if (cordDist > ROPE_MAX_LEN * 1.04) {
          setPlugState(false, "Cord yanked out! Grab the plug to reconnect.");
          const last = p.rope[ROPE_NODES - 1];
          if (last) {
            const dx = anchorX - p.socketX;
            const dy = anchorY - p.socketY;
            const d = Math.max(1, Math.hypot(dx, dy));
            last.ox = last.x - (dx / d) * 14;
            last.oy = last.y - (dy / d) * 14;
          }
        }
      }

      // 2. Verlet integration for REAL hanging, swaying, cursor-reactive power wire
      const rope = p.rope;
      if (rope.length === ROPE_NODES) {
        for (let i = 1; i < ROPE_NODES; i++) {
          if (i === ROPE_NODES - 1 && (pluggedRef.current || p.draggingPlug)) continue;
          const n = rope[i];
          const vx = (n.x - n.ox) * 0.965;
          const vy = (n.y - n.oy) * 0.965;
          n.ox = n.x;
          n.oy = n.y;
          n.x += vx;
          n.y += vy + 0.52; // real gravity sag

          // Cursor gently bats/sways the real cord when moving past it!
          if (!p.draggingPc && !p.draggingPlug && p.pointerX > -500) {
            const cdx = n.x - p.pointerX;
            const cdy = n.y - p.pointerY;
            const distSq = cdx * cdx + cdy * cdy;
            if (distSq < 1800) {
              const dist = Math.max(4, Math.sqrt(distSq));
              const push = (1 - dist / 42.4) * 2.1;
              n.x += (cdx / dist) * push + p.pointerVx * 0.0022;
              n.y += (cdy / dist) * push + p.pointerVy * 0.0022;
            }
          }
        }

        // Distance constraint solver (6 iterations for crisp inelastic wire feel)
        for (let iter = 0; iter < 6; iter++) {
          rope[0].x = anchorX;
          rope[0].y = anchorY;
          if (pluggedRef.current) {
            rope[ROPE_NODES - 1].x = p.socketX;
            rope[ROPE_NODES - 1].y = p.socketY;
          }
          for (let i = 0; i < ROPE_NODES - 1; i++) {
            const a = rope[i];
            const b = rope[i + 1];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const d = Math.max(0.001, Math.hypot(dx, dy));
            const diff = (d - ROPE_SEG) / d;
            const pinA = i === 0;
            const pinB =
              i + 1 === ROPE_NODES - 1 && (pluggedRef.current || p.draggingPlug);
            if (!pinA && !pinB) {
              a.x += dx * 0.5 * diff;
              a.y += dy * 0.5 * diff;
              b.x -= dx * 0.5 * diff;
              b.y -= dy * 0.5 * diff;
            } else if (pinA && !pinB) {
              b.x -= dx * diff;
              b.y -= dy * diff;
            } else if (!pinA && pinB) {
              a.x += dx * diff;
              a.y += dy * diff;
            }
          }
        }

        // Keep rope inside arena floor
        for (let i = 1; i < ROPE_NODES; i++) {
          const n = rope[i];
          if (n.y > p.arenaH - 6) {
            n.y = p.arenaH - 6;
          }
          n.x = Math.max(4, Math.min(p.arenaW - 4, n.x));
        }

        // Render smooth quadratic curve path through Verlet nodes directly onto SVG
        if (cordPathRef.current) {
          let dStr = `M ${rope[0].x.toFixed(1)} ${rope[0].y.toFixed(1)}`;
          for (let i = 1; i < ROPE_NODES - 1; i++) {
            const mx = (rope[i].x + rope[i + 1].x) * 0.5;
            const my = (rope[i].y + rope[i + 1].y) * 0.5;
            dStr += ` Q ${rope[i].x.toFixed(1)} ${rope[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
          }
          const last = rope[ROPE_NODES - 1];
          dStr += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
          cordPathRef.current.setAttribute("d", dStr);
        }

        const plugEnd = rope[ROPE_NODES - 1];
        const prevNode = rope[ROPE_NODES - 2];
        const ang = pluggedRef.current
          ? 0
          : (Math.atan2(plugEnd.y - prevNode.y, plugEnd.x - prevNode.x) * 180) / Math.PI;

        if (plugRef.current) {
          plugRef.current.setAttribute(
            "transform",
            `translate(${plugEnd.x.toFixed(1)}, ${plugEnd.y.toFixed(1)}) rotate(${ang.toFixed(1)})`
          );
        }
        if (plugHitRef.current) {
          plugHitRef.current.style.transform = `translate3d(${(plugEnd.x - 18).toFixed(1)}px, ${(plugEnd.y - 18).toFixed(1)}px, 0)`;
        }

        // Socket proximity feedback while dragging plug
        const distToSocket = Math.hypot(plugEnd.x - p.socketX, plugEnd.y - p.socketY);
        const nowNear = p.draggingPlug && distToSocket < SNAP_DIST;
        if (nowNear !== p.nearSocketNow) {
          p.nearSocketNow = nowNear;
          setNearSocket(nowNear);
        }
      }

      // 3. Paint PC transform directly (zero React re-renders!)
      if (pcRef.current) {
        pcRef.current.style.transform = `translate3d(${(p.pcX + sx).toFixed(1)}px, ${(p.pcY + sy).toFixed(1)}px, 0) rotate(${p.pcRot.toFixed(2)}deg)`;
      }

      // 4. Update flying glass shard particles
      if (p.shards.length > 0) {
        for (let i = p.shards.length - 1; i >= 0; i--) {
          const s = p.shards[i];
          s.vy += 980 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.rot += s.vrot * dt;
          if (s.y > p.arenaH - s.size) {
            s.y = p.arenaH - s.size;
            s.vy *= -0.35;
            s.vx *= 0.72;
            s.vrot *= 0.5;
            s.alpha -= dt * 0.45;
          } else {
            s.alpha -= dt * 0.16;
          }
          if (s.alpha <= 0.02) {
            s.el?.remove();
            p.shards.splice(i, 1);
          } else if (s.el) {
            s.el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) rotate(${s.rot.toFixed(1)}deg)`;
            s.el.style.opacity = s.alpha.toFixed(2);
          }
        }
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [initRope, registerImpact, setPlugState]);

  const onArenaPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const p = physRef.current;
    const now = performance.now();
    const dt = Math.max(0.008, (now - p.lastPointerT) / 1000);
    p.pointerVx = ((px - p.lastPointerX) / dt) * 0.55 + p.pointerVx * 0.45;
    p.pointerVy = ((py - p.lastPointerY) / dt) * 0.55 + p.pointerVy * 0.45;
    p.lastPointerX = px;
    p.lastPointerY = py;
    p.lastPointerT = now;
    p.pointerX = px;
    p.pointerY = py;

    if (p.draggingPc) {
      if (Math.hypot(px - p.downX, py - p.downY) > 6) p.movedEnough = true;
      p.pcX = Math.max(0, Math.min(p.arenaW - PC_W, px - p.dragOffX));
      p.pcY = Math.max(0, Math.min(p.arenaH - PC_H, py - p.dragOffY));
    } else if (p.draggingPlug && p.rope.length === ROPE_NODES) {
      const end = p.rope[ROPE_NODES - 1];
      end.x = Math.max(8, Math.min(p.arenaW - 8, px));
      end.y = Math.max(8, Math.min(p.arenaH - 8, py));
      end.ox = end.x;
      end.oy = end.y;
    }
  };

  const onPcPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-power-btn='true']")) return;
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const p = physRef.current;
    p.draggingPc = true;
    p.grounded = false;
    p.movedEnough = false;
    p.downX = px;
    p.downY = py;
    p.dragOffX = px - p.pcX;
    p.dragOffY = py - p.pcY;
    p.lastPointerX = px;
    p.lastPointerY = py;
    p.lastPointerT = performance.now();
    p.pointerVx = 0;
    p.pointerVy = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPcPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physRef.current;
    if (!p.draggingPc) return;
    p.draggingPc = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!p.movedEnough) {
      p.grounded = true;
      cycleScreen();
    } else {
      // Throw PC with real release velocity!
      p.pcVx = Math.max(-1400, Math.min(1400, p.pointerVx));
      p.pcVy = Math.max(-1200, Math.min(1400, p.pointerVy));
      p.pcVrot = p.pcVx * 0.08;
      p.grounded = false;
    }
  };

  const onPlugPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const p = physRef.current;
    p.draggingPlug = true;
    p.lastPointerX = e.clientX - rect.left;
    p.lastPointerY = e.clientY - rect.top;
    p.lastPointerT = performance.now();
    if (pluggedRef.current) {
      setPlugState(false, "Plug grabbed — drop near socket to plug back in.");
    }
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPlugPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const p = physRef.current;
    if (!p.draggingPlug) return;
    p.draggingPlug = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const end = p.rope[ROPE_NODES - 1];
    if (end && Math.hypot(end.x - p.socketX, end.y - p.socketY) < SNAP_DIST) {
      setPlugState(true, "Clicked cleanly into socket — power restored.");
    } else {
      setNearSocket(false);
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

  const effectivePowered = plugged && powerOn && crackLevel < 2;

  return (
    <div
      ref={arenaRef}
      onPointerMove={onArenaPointerMove}
      onPointerLeave={() => {
        physRef.current.pointerX = -999;
        physRef.current.pointerY = -999;
      }}
      className="relative mx-auto flex min-h-[520px] w-full max-w-[720px] flex-col overflow-hidden rounded-3xl border border-line-strong bg-surface px-5 py-7 shadow-[var(--sd-shadow-card)] sm:min-h-[520px] sm:px-9 sm:py-8"
    >
      {/* Clean Top Header (zero toolbar clutter — PC switch & plug are directly interactive!) */}
      <div className="relative z-30 flex flex-wrap items-center justify-between gap-2.5">
        <span className="font-heading text-sm font-semibold text-ink">
          Founder Profile
        </span>

        <div className="flex items-center gap-2.5">
          {crackLevel > 0 && (
            <button
              type="button"
              onClick={handleRepair}
              className="focus-royal inline-flex h-7 items-center gap-1.5 rounded-full border border-brand bg-brand-soft px-3 text-xs font-semibold text-brand-text transition-colors hover:bg-brand hover:text-brand-ink"
            >
              <Wrench className="h-3 w-3" aria-hidden="true" />
              <span>Repair CRT</span>
            </button>
          )}
          <span className="font-code hidden text-[11px] text-muted sm:inline">
            {statusNote}
          </span>
        </div>
      </div>

      {/* Mobile compact live hint */}
      <p className="font-code relative z-30 mt-1.5 text-[11px] text-muted sm:hidden">
        {statusNote}
      </p>

      {/* Wall Power Outlet Socket (fixed coordinate matched to physics loop) */}
      <button
        type="button"
        onClick={() =>
          setPlugState(
            !pluggedRef.current,
            !pluggedRef.current ? "Plugged into socket." : "Unplugged from socket."
          )
        }
        aria-label={plugged ? "Unplug power cord from socket" : "Plug power cord into socket"}
        className={`focus-royal absolute left-[224px] top-[126px] z-20 flex h-8 w-8 items-center justify-center rounded-lg border bg-[var(--sd-bg)] shadow-xs transition-[border-color,transform] duration-200 sm:left-[238px] sm:top-[126px] ${
          nearSocket
            ? "scale-125 border-brand ring-4 ring-brand/30"
            : plugged
            ? "border-brand/55"
            : "border-line-strong hover:border-brand"
        }`}
      >
        <span className="flex items-center gap-1">
          <span
            className={`h-2.5 w-[2px] rounded-full ${
              plugged ? "bg-brand" : "bg-muted/60"
            }`}
          />
          <span
            className={`h-2.5 w-[2px] rounded-full ${
              plugged ? "bg-brand" : "bg-muted/60"
            }`}
          />
        </span>
      </button>

      {/* Live Verlet Physics Wire Overlay spanning the ENTIRE playground */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      >
        <path
          ref={cordPathRef}
          d="M 158 168 Q 206 196 254 142"
          fill="none"
          stroke={plugged ? "var(--sd-text)" : "var(--sd-muted)"}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={plugged ? "0.9" : "0.78"}
        />
        {/* 2-prong electrical plug head attached straight to end of wire */}
        <g ref={plugRef} transform="translate(254, 142)">
          <rect
            x="-6"
            y="-4.5"
            width="12"
            height="9"
            rx="2"
            fill={plugged ? "var(--sd-accent)" : "var(--sd-text)"}
          />
          <line
            x1="6"
            y1="-2"
            x2="11"
            y2="-2"
            stroke="var(--sd-muted)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            x1="6"
            y1="2"
            x2="11"
            y2="2"
            stroke="var(--sd-muted)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Generous invisible grabbable hit handle synced directly onto the plug */}
      <button
        ref={plugHitRef}
        type="button"
        aria-label="Grab and drag power plug"
        onPointerEnter={() => setPlugHover(true)}
        onPointerLeave={() => setPlugHover(false)}
        onPointerDown={onPlugPointerDown}
        onPointerUp={onPlugPointerUp}
        onPointerCancel={onPlugPointerUp}
        className={`absolute left-0 top-0 z-40 h-9 w-9 cursor-grab touch-none rounded-full transition-colors active:cursor-grabbing ${
          plugHover ? "bg-brand/15 ring-2 ring-brand/50" : "bg-transparent"
        }`}
      />

      {/* Solar Ember spark burst on plug-in / shatter */}
      <div
        ref={sparkRef}
        aria-hidden="true"
        style={{
          opacity: 0,
          background:
            "radial-gradient(circle, rgba(251,146,60,0.95) 0%, rgba(234,88,12,0.5) 45%, transparent 74%)",
        }}
        className="pointer-events-none absolute left-0 top-0 z-50 h-8 w-8 rounded-full transition-[opacity,transform] duration-200"
      />

      {/* Flying glass shards container */}
      <div
        ref={shardLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 overflow-hidden"
      />

      {/* Draggable & Throwable SD-01 Retro Workstation */}
      <div
        ref={pcRef}
        role="group"
        aria-label="Interactive SD-01 retro workstation — drag and toss across section, tap screen to switch modes"
        onPointerDown={onPcPointerDown}
        onPointerUp={onPcPointerUp}
        onPointerCancel={onPcPointerUp}
        style={{ width: `${PC_W}px`, height: `${PC_H}px`, transform: "translate3d(32px, 76px, 0)" }}
        className="absolute left-0 top-0 z-30 flex cursor-grab touch-none select-none flex-col rounded-[16px] border border-line-strong bg-surface-2 p-2.5 shadow-[var(--sd-shadow-drop)] active:cursor-grabbing"
      >
        {/* Recessed CRT screen bezel */}
        <button
          type="button"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              cycleScreen();
            }
          }}
          aria-label="Switch CRT display mode"
          className={`relative h-[78px] w-full overflow-hidden rounded-[9px] border border-line-strong bg-[var(--sd-takeover-bg)] text-left shadow-inner transition-opacity duration-150 ${
            bootFlash ? "opacity-85" : "opacity-100"
          }`}
        >
          <ScreenContent
            mode={screenMode}
            powered={effectivePowered}
            crackLevel={crackLevel}
          />
          <GlassCrackOverlay level={crackLevel} />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.5) 2px, rgba(0,0,0,0.5) 3px)",
            }}
          />
        </button>

        {/* Lower chassis: real Power button + LED + floppy slot */}
        <div className="mt-2 flex items-center justify-between px-0.5">
          <button
            type="button"
            data-power-btn="true"
            onClick={(e) => {
              e.stopPropagation();
              handleTogglePower();
            }}
            aria-label={powerOn ? "Turn PC power off" : "Turn PC power on"}
            className="focus-royal inline-flex items-center gap-1 rounded px-1 py-0.5 transition-colors hover:bg-surface"
          >
            <span
              className={`h-2 w-2 rounded-full transition-colors ${
                effectivePowered ? "bg-brand" : "bg-muted/45"
              }`}
            />
            <span className="font-code text-[7px] font-semibold text-muted">
              SD-01
            </span>
          </button>
          <span className="h-[3px] w-9 rounded-full bg-line-strong" />
        </div>
      </div>

      {/* Editorial Founder Bio Positioned Cleanly Below Short Cord */}
      <div className="relative z-10 mt-[188px] sm:mt-[192px]">
        <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
          Hey, I&apos;m Karan
        </h2>
        <p className="mt-1 text-sm font-medium text-brand-text">
          {SITE_CONFIG.founderTitle} · {SITE_CONFIG.location}
        </p>

        <p className="mt-5 text-[15px] leading-[1.7] text-muted sm:text-base">
          I founded {SITE_CONFIG.company} to work at the intersection of
          day-to-day business operations and practical software engineering.
          Every engagement starts with operational analysis: removing manual
          friction and fixing handoffs before writing code, so teams get systems
          they actually rely on.
        </p>

        <p className="mt-4 text-[15px] leading-[1.7] text-muted sm:text-base">
          I focus on{" "}
          <KeywordPreview
            keyword="business systems"
            href="/systems"
            active={hoveredKey === "systems"}
            onEnter={() => setHoveredKey("systems")}
            onLeave={() => setHoveredKey(null)}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-ink">
                12-System Portfolio
              </span>
              <Layers className="h-3.5 w-3.5 text-muted" />
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-xs">
              {["CRM Pipeline", "HRMS Portal", "Billing Flow", "MIS Views"].map(
                (m) => (
                  <span
                    key={m}
                    className="rounded-lg bg-surface-2 px-2 py-1 text-ink"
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
              <span className="font-semibold text-ink">
                Deterministic Flows
              </span>
              <Workflow className="h-3.5 w-3.5 text-muted" />
            </div>
            <div className="mt-2.5 space-y-1.5 text-xs">
              <div className="flex items-center justify-between rounded-lg bg-surface-2 px-2.5 py-1 text-ink">
                <span>Trigger → Rules</span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              </div>
              <div className="flex items-center justify-between rounded-lg bg-inverse px-2.5 py-1 text-inverse-ink">
                <span>Email &amp; WhatsApp</span>
                <Check className="h-3 w-3" />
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
              <span className="font-semibold text-ink">
                MIS &amp; DME Clarity
              </span>
              <BarChart3 className="h-3.5 w-3.5 text-muted" />
            </div>
            <div className="mt-2.5 flex h-12 items-end gap-1.5 rounded-lg bg-surface-2 p-2">
              {[45, 70, 58, 86, 96].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-[2px] ${
                    i === 4 ? "bg-brand" : "bg-muted/45"
                  }`}
                />
              ))}
            </div>
          </KeywordPreview>
          .
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-muted">
          <Link
            href="/systems"
            aria-label="Systems Portfolio"
            className="focus-royal flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-ink"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/how-we-work"
            aria-label="How We Work"
            className="focus-royal flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-ink"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => copyText("phone", SITE_CONFIG.phone)}
            aria-label={`Copy phone number ${SITE_CONFIG.phone}`}
            className="focus-royal relative flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-ink"
          >
            {copiedKey === "phone" ? (
              <Check className="h-4 w-4 text-brand-text" aria-hidden="true" />
            ) : (
              <Phone className="h-4 w-4" aria-hidden="true" />
            )}
            {copiedKey === "phone" && (
              <span className="sd-pop-confirm pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-inverse px-2.5 py-1 text-xs font-medium text-inverse-ink shadow-sm">
                Copied
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText("email", SITE_CONFIG.email)}
            aria-label={`Copy email ${SITE_CONFIG.email}`}
            className="focus-royal relative flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-muted transition-colors hover:border-line-strong hover:bg-surface-2 hover:text-ink"
          >
            {copiedKey === "email" ? (
              <Check className="h-4 w-4 text-brand-text" aria-hidden="true" />
            ) : (
              <Mail className="h-4 w-4" aria-hidden="true" />
            )}
            {copiedKey === "email" && (
              <span className="sd-pop-confirm pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-inverse px-2.5 py-1 text-xs font-medium text-inverse-ink shadow-sm">
                Copied
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              openDiscoveryModal(undefined, "About Founder — Discovery Call")
            }
            aria-label="Book a discovery call with Karan"
            className="focus-royal inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface-2 px-3 text-xs font-medium text-ink transition-colors hover:border-brand hover:bg-brand hover:text-brand-ink"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Book call</span>
          </button>
        </div>
      </div>
    </div>
  );
}
