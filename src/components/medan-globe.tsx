"use client";

import { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { site } from "@/content/site";
import { THEME_ATTRIBUTE } from "@/lib/theme";

const MEDAN_LAT = site.coordinates.lat; // 3.5894
const MEDAN_LNG = site.coordinates.lng; // 98.6739

const MIN_SCALE = 1;
const MAX_SCALE = 2.4;

function locationToAngles(lat: number, lng: number): [number, number] {
  return [
    Math.PI * 1.5 - (lng * Math.PI) / 180,
    (lat * Math.PI) / 180,
  ];
}

// Start centered right on Indonesia / Medan
const [MEDAN_PHI, MEDAN_THETA] = locationToAngles(MEDAN_LAT, MEDAN_LNG);

export function MedanGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const phiRef = useRef(MEDAN_PHI - 0.12);
  const thetaRef = useRef(MEDAN_THETA + 0.06);
  const scaleRef = useRef(MIN_SCALE);
  const targetScaleRef = useRef(MIN_SCALE);
  const velPhiRef = useRef(0);
  const velThetaRef = useRef(0);
  const draggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = container.offsetWidth || 540;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const onResize = () => {
      if (containerRef.current) {
        width = containerRef.current.offsetWidth || 540;
      }
    };
    window.addEventListener("resize", onResize);

    // Zoom into the map inside the fixed circular globe window when scrolling on the globe
    const onWheel = (e: WheelEvent) => {
      const zoomingIn = e.deltaY < 0;
      const zoomingOut = e.deltaY > 0;

      // Let normal page scroll work if already at minimum zoom and scrolling down
      if (zoomingOut && targetScaleRef.current <= MIN_SCALE + 0.001) {
        return;
      }

      if (zoomingIn || zoomingOut) {
        e.preventDefault();
        const zoomDelta = -e.deltaY * 0.0014;
        targetScaleRef.current = Math.max(
          MIN_SCALE,
          Math.min(MAX_SCALE, targetScaleRef.current + zoomDelta),
        );
      }
    };
    canvas.addEventListener("wheel", onWheel, { passive: false });

    const getGlobePalette = () => {
      const isLight = document.documentElement.getAttribute(THEME_ATTRIBUTE) === "light";
      return isLight
        ? {
            dark: 0,
            opacity: 0.92,
            mapBrightness: 3.5,
            baseColor: [0.84, 0.91, 0.99] as [number, number, number],
            markerColor: [0.06, 0.34, 0.78] as [number, number, number],
            glowColor: [0.68, 0.84, 1.0] as [number, number, number],
          }
        : {
            dark: 1,
            opacity: 0.25,
            mapBrightness: 8.5,
            baseColor: [0.04, 0.14, 0.3] as [number, number, number],
            markerColor: [0.45, 0.78, 1.0] as [number, number, number],
            glowColor: [0.1, 0.38, 0.78] as [number, number, number],
          };
    };

    let palette = getGlobePalette();
    const themeObserver = new MutationObserver(() => {
      palette = getGlobePalette();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: [THEME_ATTRIBUTE],
    });

    // See-through 60fps WebGL ocean globe (paired with dark:mix-blend-screen on canvas)
    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width: width * dpr,
      height: width * dpr,
      phi: phiRef.current,
      theta: thetaRef.current,
      scale: scaleRef.current,
      dark: palette.dark,
      diffuse: 1.5,
      opacity: palette.opacity,
      mapSamples: 32000,
      mapBrightness: palette.mapBrightness,
      mapBaseBrightness: 0.02,
      baseColor: palette.baseColor,
      markerColor: palette.markerColor,
      glowColor: palette.glowColor,
      markerElevation: 0,
      markers: [
        { id: "medan", location: [MEDAN_LAT, MEDAN_LNG], size: 0.022 },
      ],
    });

    canvas.style.opacity = "1";

    const findAnchor = () =>
      (canvas.parentElement?.querySelector('div[style*="anchor-name"]') as HTMLElement | null) ??
      null;
    let anchorEl = findAnchor();

    let rafId = 0;
    const animate = () => {
      if (!draggingRef.current) {
        phiRef.current += velPhiRef.current;
        thetaRef.current = Math.max(
          -0.85,
          Math.min(0.85, thetaRef.current + velThetaRef.current),
        );
        velPhiRef.current *= 0.92;
        velThetaRef.current *= 0.92;

        // Gentle idle rotation slows down while zoomed in
        if (!prefersReduced && Math.abs(velPhiRef.current) < 0.0008) {
          phiRef.current += 0.0016 / scaleRef.current;
        }
      }

      // Smoothly interpolate zoom scale
      scaleRef.current += (targetScaleRef.current - scaleRef.current) * 0.14;

      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
        scale: scaleRef.current,
        dark: palette.dark,
        opacity: palette.opacity,
        mapBrightness: palette.mapBrightness,
        baseColor: palette.baseColor,
        markerColor: palette.markerColor,
        glowColor: palette.glowColor,
        width: width * dpr,
        height: width * dpr,
      });

      // Sync blinking dot (always visible inside globe, even through the back)
      // and label (visible ONLY when Medan is on the front side of the globe)
      const pin = pinRef.current;
      const label = labelRef.current;
      if (!anchorEl) anchorEl = findAnchor();
      if (pin && anchorEl) {
        const isFront =
          getComputedStyle(document.documentElement)
            .getPropertyValue("--cobe-visible-medan")
            .trim().length > 0;

        const leftVal = parseFloat(anchorEl.style.left);
        const topVal = parseFloat(anchorEl.style.top);
        const distFromCenter =
          Number.isFinite(leftVal) && Number.isFinite(topVal)
            ? Math.hypot(leftVal - 50, topVal - 50)
            : 999;

        if (distFromCenter < 39.2) {
          pin.style.left = anchorEl.style.left;
          pin.style.top = anchorEl.style.top;
          // Dot stays visible through the see-through globe (slightly softer when behind)
          pin.style.opacity = isFront ? "1" : "0.52";
          if (label) {
            label.style.opacity = isFront && distFromCenter < 38 ? "1" : "0";
          }
        } else {
          pin.style.opacity = "0";
          if (label) {
            label.style.opacity = "0";
          }
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      canvas.removeEventListener("wheel", onWheel);
      globe.destroy();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  function handlePointerDown(e: React.PointerEvent<HTMLCanvasElement>) {
    draggingRef.current = true;
    velPhiRef.current = 0;
    velThetaRef.current = 0;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    const sensitivity = 0.006 / scaleRef.current;
    const dPhi = dx * sensitivity;
    const dTheta = dy * sensitivity;

    phiRef.current += dPhi;
    thetaRef.current = Math.max(-0.85, Math.min(0.85, thetaRef.current + dTheta));

    velPhiRef.current = dPhi * 0.65;
    velThetaRef.current = dTheta * 0.5;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  }

  return (
    <div className="relative mx-auto mt-2 flex w-full max-w-[480px] items-center justify-center lg:mx-0 lg:mt-4 lg:max-w-[520px] xl:max-w-[540px]">
      {/* Ambient deep ocean blue halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(29,116,232,0.3),rgba(14,165,233,0.1)_48%,transparent_72%)] blur-3xl"
      />

      {/* Fixed orbital & globe rim accents (224 / 560 = exact 40% globe radius) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 560 560"
        className="pointer-events-none absolute inset-0 z-10 size-full"
      >
        <circle
          cx="280"
          cy="280"
          r="258"
          fill="none"
          stroke="rgba(77,166,255,0.16)"
          strokeDasharray="4 10"
          strokeWidth="1"
        />
        <circle
          cx="280"
          cy="280"
          r="224"
          fill="none"
          stroke="rgba(116,194,255,0.28)"
          strokeWidth="1.2"
        />
      </svg>

      {/* Fixed-size circular globe viewport — zooming magnifies the map inside without growing the circle */}
      <div
        ref={containerRef}
        className="relative aspect-square w-full select-none"
        style={{ clipPath: "circle(40% at 50% 50%)" }}
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D see-through Earth globe pinpointing Medan, Indonesia. Drag to rotate, scroll to zoom in."
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`size-full touch-none opacity-0 transition-opacity duration-500 dark:mix-blend-screen ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        />

        {/* Small blinking light dot (visible front & back) + label (front only) */}
        <div
          ref={pinRef}
          className="pointer-events-none absolute z-20 transition-opacity duration-200"
          style={{ opacity: 0 }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2">
            <span
              aria-hidden="true"
              className="animate-light-emit absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ocean-bright/75"
            />
            <span
              aria-hidden="true"
              className="animate-light-blink relative block size-1.5 rounded-full bg-[#cfe8ff]"
            />
            <span
              ref={labelRef}
              style={{ opacity: 0 }}
              className="absolute top-1/2 left-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-ocean-bright/35 bg-bg/80 px-2 py-0.5 font-mono text-[10px] font-medium tracking-tight text-fg shadow-[0_0_16px_rgba(29,116,232,0.5)] backdrop-blur-md transition-opacity duration-200"
            >
              Medan, Indonesia
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
