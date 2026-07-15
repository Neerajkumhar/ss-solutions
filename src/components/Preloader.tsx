import { useEffect, useState } from "react";

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader = ({ onComplete }: PreloaderProps) => {
  const [progress, setProgress] = useState(0);
  const [isExpanding, setIsExpanding] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // 1. Ticking progress animation
    const startTime = Date.now();
    const duration = 1600; // 1.6 seconds loading ticks

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const percent = Math.min(100, Math.floor((elapsed / duration) * 100));
      
      setProgress(percent);

      if (percent < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        // Trigger satisfying explosion exit transition
        setTimeout(() => {
          setIsExpanding(true);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => {
              onComplete();
            }, 800); // Wait for background slide exit
          }, 350); // Scale up phase
        }, 150); // Small pause at 100%
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#090d16] select-none pointer-events-auto ${
        isExiting ? "translate-y-[-100%]" : ""
      }`}
      style={{
        transition: "transform 850ms cubic-bezier(0.85, 0, 0.15, 1)",
      }}
    >
      {/* Custom Styles for satisfy animation keyframes */}
      <style>{`
        @keyframes rotate-ring {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse-logo {
          0%, 100% { opacity: 0.85; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        .preloader-ring {
          transform-origin: center;
          animation: rotate-ring 8s linear infinite;
        }
        .preloader-logo {
          animation: pulse-logo 2s ease-in-out infinite;
        }
      `}</style>

      {/* Center Loader Box */}
      <div className="flex flex-col items-center justify-center relative">
        {/* SVG Emblem with Ring and stylized double-S logo */}
        <div
          className="relative transition-all ease-in-out flex items-center justify-center"
          style={{
            transform: isExpanding ? "scale(38)" : "scale(1)",
            opacity: isExpanding ? 0 : 1,
            transitionDuration: "750ms",
            transitionDelay: isExpanding ? "50ms" : "0ms",
            width: "120px",
            height: "120px",
          }}
        >
          {/* Progress Tracking Ring SVG */}
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0"
          >
            {/* Outer dotted tracking circle */}
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="rgba(37, 99, 235, 0.12)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
              className="preloader-ring"
            />

            {/* Core blue progress tracking arc */}
            <circle
              cx="60"
              cy="60"
              r="46"
              stroke="#2563eb"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="289"
              strokeDashoffset={289 - (289 * progress) / 100}
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "center",
                transition: "stroke-dashoffset 80ms ease-out",
              }}
            />
          </svg>

          {/* Official SS Solutions Logo Image */}
          <img
            src="/sslogo.png"
            alt="SS Solutions Logo"
            className="w-14 h-14 object-contain preloader-logo"
            style={{
              zIndex: 10,
              filter: "drop-shadow(0 0 10px rgba(37, 99, 235, 0.45))",
            }}
          />
        </div>

        {/* Text indicators (fade out as logo expands) */}
        <div
          className={`flex flex-col items-center transition-all duration-300 ${
            isExpanding ? "opacity-0 translate-y-4" : "opacity-100"
          }`}
        >
          {/* Main Title */}
          <h2 className="text-white font-sans text-sm font-bold tracking-[0.25em] mt-8 text-center uppercase">
            SS Solutions
          </h2>
          
          {/* Subtitle / Asset progress status */}
          <span className="text-slate-500 font-sans text-[8.5px] tracking-[0.3em] uppercase mt-2">
            Asset Core Architecture
          </span>

          {/* Satisfying Digital Percentage Counter */}
          <div className="mt-8 flex items-center justify-center px-4 py-1.5 rounded border border-slate-800/40 bg-slate-950/50">
            <span className="text-[10px] font-sans font-bold text-blue-500 tracking-[0.1em] uppercase">
              {progress === 100 ? "Ready" : `System Boot: ${progress}%`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
