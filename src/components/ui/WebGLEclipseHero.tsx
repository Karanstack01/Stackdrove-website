"use client";

import { useEffect, useRef, useState } from "react";

const VERT_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

/**
 * Volumetric Solar Ember eclipse horizon shader (pure WebGL, zero external libs).
 * - Adapts seamlessly to Light (Warm Porcelain) and Dark (Warm Obsidian) themes.
 * - Responds gently to pointer position and vertical scroll offset.
 * - Crisp thin crescent corona + subtle organic plasma fBm shimmer.
 */
const FRAG_SHADER = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_pointer;
  uniform float u_scroll;
  uniform float u_dark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p = p * 2.03 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

    // Subtle pointer parallax & scroll-linked vertical shift
    vec2 shift = (u_pointer - 0.5) * vec2(0.08, -0.06);
    uv -= shift;
    uv.y += u_scroll * 0.14;

    float d = length(uv);
    float ang = atan(uv.y, uv.x);

    // Eclipse radius gently breathing
    float radius = 0.34 + 0.008 * sin(u_time * 0.8);

    // Organic flowing solar corona noise along the ring
    float flow = fbm(vec2(cos(ang) * 2.4 + u_time * 0.18, sin(ang) * 2.4 - u_time * 0.14));
    float arcBias = smoothstep(-0.35, 0.95, uv.x * 1.45 + 0.25);

    // Crisp right-weighted crescent rim + soft volumetric bloom
    float rimDist = abs(d - radius);
    float rim = exp(-rimDist * 34.0) * (0.45 + 0.75 * arcBias);
    float innerWarm = exp(-max(0.0, radius - d) * 6.5) * smoothstep(radius, radius - 0.34, d);
    float outerHalo = exp(-max(0.0, d - radius) * 5.2);

    // Delicate horizontal light streaks echoing cinematic lens flare
    float streakA = exp(-abs(uv.y - 0.04) * 90.0) * exp(-abs(uv.x) * 2.6) * 0.22;
    float streakB = exp(-abs(uv.y + 0.06) * 120.0) * exp(-abs(uv.x) * 3.4) * 0.15;

    // Sampled Solar Ember palette (#EA580C -> #FB923C -> #FDBA74)
    vec3 emberDeep = vec3(0.76, 0.25, 0.05);
    vec3 emberCore = vec3(0.92, 0.35, 0.05);
    vec3 emberHot  = vec3(0.99, 0.70, 0.42);

    float energy = (outerHalo * (0.28 + 0.24 * flow) * (0.55 + 0.45 * arcBias))
                 + (innerWarm * 0.22 * (0.6 + 0.4 * flow))
                 + (rim * 1.15)
                 + streakA + streakB;

    vec3 col = mix(emberDeep, emberCore, clamp(outerHalo * 1.4 + flow * 0.3, 0.0, 1.0));
    col = mix(col, emberHot, clamp(rim * 0.85 + streakA * 2.0, 0.0, 1.0));

    // Balanced alpha so text stays razor-sharp in BOTH light Porcelain & dark Obsidian
    float alpha = clamp(energy * mix(0.44, 0.82, u_dark), 0.0, 0.92);

    gl_FragColor = vec4(col * alpha, alpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function WebGLEclipseHero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: true,
      powerPreference: "low-power",
    });

    if (!gl) {
      const id = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(id);
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SHADER);
    if (!vs || !fs) {
      const id = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(id);
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const id = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(id);
    }

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uPointer = gl.getUniformLocation(program, "u_pointer");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uDark = gl.getUniformLocation(program, "u_dark");

    let targetPx = 0.5;
    let targetPy = 0.5;
    let px = 0.5;
    let py = 0.5;
    let targetDark =
      document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
    let darkMix = targetDark;
    let rafId = 0;
    let inView = true;
    let running = false;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Mobile uses 1.0 DPR to save 55-88% fragment shader fill rate on Retina phones with zero harshness
      const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (tSec: number) => {
      px += (targetPx - px) * 0.08;
      py += (targetPy - py) * 0.08;
      darkMix += (targetDark - darkMix) * 0.14;

      const scrollRatio = Math.min(1, (window.scrollY || 0) / Math.max(1, window.innerHeight));

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, tSec);
      gl.uniform2f(uPointer, px, py);
      gl.uniform1f(uScroll, scrollRatio);
      gl.uniform1f(uDark, darkMix);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetPx = e.clientX / Math.max(1, window.innerWidth);
      targetPy = e.clientY / Math.max(1, window.innerHeight);
    };

    const observer = new MutationObserver(() => {
      targetDark =
        document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
      if (reduced) {
        darkMix = targetDark;
        draw(0);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    draw(0);

    const start = performance.now();
    const tick = (now: number) => {
      if (!running) return;
      draw((now - start) / 1000);
      rafId = requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      const shouldRun = !reduced && inView && !document.hidden;
      if (shouldRun && !running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      } else if (!shouldRun && running) {
        running = false;
        cancelAnimationFrame(rafId);
      }
    };

    // Fully suspend GLSL shader rAF whenever the Hero scrolls off-screen or tab hides
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        syncLoop();
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(canvas);

    const onVisibility = () => syncLoop();
    document.addEventListener("visibilitychange", onVisibility);

    syncLoop();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      io.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-90 sm:h-[680px] sm:w-[680px] lg:h-[820px] lg:w-[820px]"
          style={{
            background:
              "radial-gradient(circle, rgba(234, 88, 12, 0.30) 0%, rgba(194, 65, 12, 0.14) 38%, rgba(194, 65, 12, 0.04) 58%, transparent 74%)",
          }}
        />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
