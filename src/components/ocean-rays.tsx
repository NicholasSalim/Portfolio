export function OceanRays() {
  return (
    <div
      aria-hidden="true"
      className="ocean-depth-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <style>{`
        .ocean-depth-backdrop {
          background:
            radial-gradient(72% 40% at 50% -6%, rgba(56, 178, 245, 0.22) 0%, rgba(14, 78, 156, 0.1) 46%, transparent 78%),
            linear-gradient(180deg, #071b34 0%, #051022 34%, #040a15 70%, #02060e 100%);
          transition: background 300ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        html[data-theme="light"] .ocean-depth-backdrop {
          background:
            radial-gradient(72% 40% at 50% -6%, rgba(56, 166, 248, 0.22) 0%, rgba(14, 165, 233, 0.08) 48%, transparent 78%),
            linear-gradient(180deg, #e0f0ff 0%, #eff6ff 38%, #f6faff 76%, #edf4fe 100%);
        }
        .ocean-surface-shimmer {
          position: absolute;
          top: -110px;
          left: 50%;
          height: 300px;
          width: 115%;
          filter: blur(56px);
          background: radial-gradient(
            ellipse 50% 58% at 50% 34%,
            rgba(148, 230, 255, 0.28) 0%,
            rgba(38, 156, 240, 0.12) 44%,
            transparent 74%
          );
          animation: oceanSurfaceShimmer 14s ease-in-out infinite;
          will-change: transform, opacity;
        }
        html[data-theme="light"] .ocean-surface-shimmer {
          background: radial-gradient(
            ellipse 50% 58% at 50% 34%,
            rgba(56, 178, 248, 0.22) 0%,
            rgba(29, 116, 232, 0.08) 44%,
            transparent 74%
          );
        }
        .ocean-rays-blur-layer {
          position: absolute;
          inset: -6%;
          filter: blur(28px);
          mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.58) 50%, transparent 92%);
          -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.58) 50%, transparent 92%);
        }
        .ocean-god-ray {
          position: absolute;
          top: -8%;
          left: 50%;
          height: 120%;
          transform-origin: 50% 0%;
          will-change: transform, opacity;
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(72, 192, 255, 0.08) 24%,
            rgba(154, 234, 255, 0.22) 50%,
            rgba(72, 192, 255, 0.08) 76%,
            transparent 100%
          );
        }
        html[data-theme="light"] .ocean-god-ray {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(29, 138, 235, 0.07) 24%,
            rgba(14, 165, 233, 0.18) 50%,
            rgba(29, 138, 235, 0.07) 76%,
            transparent 100%
          );
        }
        @keyframes oceanSurfaceShimmer {
          0%, 100% {
            transform: translate3d(-56%, 0, 0) scaleX(0.95);
            opacity: 0.7;
          }
          50% {
            transform: translate3d(-44%, 0, 0) scaleX(1.12);
            opacity: 1;
          }
        }
        @keyframes oceanRay1 {
          0%, 100% { transform: translateX(-50%) rotate(-33deg) scaleX(0.82); opacity: 0.35; }
          50% { transform: translateX(-50%) rotate(-21deg) scaleX(1.15); opacity: 0.92; }
        }
        @keyframes oceanRay2 {
          0%, 100% { transform: translateX(-50%) rotate(-19deg) scaleX(1.1); opacity: 0.88; }
          50% { transform: translateX(-50%) rotate(-7deg) scaleX(0.82); opacity: 0.35; }
        }
        @keyframes oceanRay3 {
          0%, 100% { transform: translateX(-50%) rotate(-6deg) scaleX(0.88); opacity: 0.45; }
          50% { transform: translateX(-50%) rotate(7deg) scaleX(1.18); opacity: 0.95; }
        }
        @keyframes oceanRay4 {
          0%, 100% { transform: translateX(-50%) rotate(9deg) scaleX(1.12); opacity: 0.88; }
          50% { transform: translateX(-50%) rotate(22deg) scaleX(0.82); opacity: 0.35; }
        }
        @keyframes oceanRay5 {
          0%, 100% { transform: translateX(-50%) rotate(22deg) scaleX(0.85); opacity: 0.4; }
          50% { transform: translateX(-50%) rotate(34deg) scaleX(1.15); opacity: 0.9; }
        }
        @media (prefers-reduced-motion: reduce) {
          .ocean-surface-shimmer,
          .ocean-god-ray {
            animation: none !important;
          }
        }
      `}</style>

      <div className="ocean-surface-shimmer" />

      <div className="ocean-rays-blur-layer">
        <div
          className="ocean-god-ray"
          style={{ width: "16vw", minWidth: 150, animation: "oceanRay1 9.5s ease-in-out infinite" }}
        />
        <div
          className="ocean-god-ray"
          style={{ width: "20vw", minWidth: 190, animation: "oceanRay2 11.5s ease-in-out infinite -3s" }}
        />
        <div
          className="ocean-god-ray"
          style={{ width: "14vw", minWidth: 130, animation: "oceanRay3 8.5s ease-in-out infinite -1.5s" }}
        />
        <div
          className="ocean-god-ray"
          style={{ width: "19vw", minWidth: 180, animation: "oceanRay4 10.5s ease-in-out infinite -5s" }}
        />
        <div
          className="ocean-god-ray"
          style={{ width: "15vw", minWidth: 140, animation: "oceanRay5 9s ease-in-out infinite -4s" }}
        />
      </div>
    </div>
  );
}
