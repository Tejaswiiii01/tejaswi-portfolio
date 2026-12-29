import { useEffect, useRef } from "react";

const HALF_WALK_MS = 13500; // 27s total active walking (1s slower than 26s)
const PAUSE_MS = 1000; // 1s stop at the center of the line
const CYCLE_MS = HALF_WALK_MS * 2 + PAUSE_MS;
const STRIDE_PERIOD_MS = 560; // Slightly calmer stride to match the slower walk
const EASE_WINDOW_MS = 240; // Smoothly settle paws when stopping & starting
const OFF_SCREEN_PX = 40;

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function WalkingCat() {
  const trackRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const leg1Ref = useRef<SVGGElement>(null);
  const leg2Ref = useRef<SVGGElement>(null);
  const leg3Ref = useRef<SVGGElement>(null);
  const leg4Ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const walker = walkerRef.current;
    const body = bodyRef.current;
    const leg1 = leg1Ref.current;
    const leg2 = leg2Ref.current;
    const leg3 = leg3Ref.current;
    const leg4 = leg4Ref.current;
    if (!track || !walker || !body || !leg1 || !leg2 || !leg3 || !leg4) return;

    if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      walker.style.transform = "translate3d(16vw, 0, 0)";
      return;
    }

    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let walkPhase = 0;

    const frame = (now: number) => {
      const dt = Math.min(now - lastTime, 100);
      lastTime = now;
      elapsed = (elapsed + dt) % CYCLE_MS;

      const trackWidth = track.clientWidth || window.innerWidth;
      const travel = trackWidth + OFF_SCREEN_PX * 2;
      const pauseStart = HALF_WALK_MS;
      const pauseEnd = HALF_WALK_MS + PAUSE_MS;

      let progress = 0;
      let strideAmp = 1;

      if (elapsed < pauseStart) {
        progress = (elapsed / HALF_WALK_MS) * 0.5;
        strideAmp = 1 - smoothstep(pauseStart - EASE_WINDOW_MS, pauseStart, elapsed);
      } else if (elapsed < pauseEnd) {
        progress = 0.5;
        strideAmp = 0;
      } else {
        const afterPause = elapsed - pauseEnd;
        progress = 0.5 + (afterPause / HALF_WALK_MS) * 0.5;
        strideAmp = smoothstep(0, EASE_WINDOW_MS, afterPause);
      }

      const x = -OFF_SCREEN_PX + progress * travel;
      walker.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

      if (strideAmp > 0.001) {
        walkPhase += (dt / STRIDE_PERIOD_MS) * Math.PI * 2;
      }

      const swingA = Math.sin(walkPhase) * 18 * strideAmp;
      const swingB = -swingA;
      const bob = -Math.abs(Math.sin(walkPhase)) * 0.9 * strideAmp;

      body.style.transform = `translateY(${bob.toFixed(2)}px)`;
      leg1.style.transform = `rotate(${swingA.toFixed(2)}deg)`;
      leg2.style.transform = `rotate(${swingB.toFixed(2)}deg)`;
      leg3.style.transform = `rotate(${swingB.toFixed(2)}deg)`;
      leg4.style.transform = `rotate(${swingA.toFixed(2)}deg)`;

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="cat-walk-track" ref={trackRef} aria-hidden="true">
      <div className="cat-walker" ref={walkerRef}>
        <svg className="cat-svg" viewBox="0 0 36 24" fill="currentColor">
          <g className="cat-body-group" ref={bodyRef}>
            <g className="cat-leg" ref={leg1Ref}>
              <line
                x1="10.5"
                y1="15.5"
                x2="10.0"
                y2="22.8"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
            <g className="cat-leg" ref={leg2Ref}>
              <line
                x1="12.9"
                y1="15.8"
                x2="12.5"
                y2="22.8"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
            <g className="cat-leg" ref={leg3Ref}>
              <line
                x1="21.8"
                y1="15.5"
                x2="21.6"
                y2="22.8"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
            <g className="cat-leg" ref={leg4Ref}>
              <line
                x1="24.1"
                y1="15.5"
                x2="24.6"
                y2="22.8"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
            <g className="cat-tail">
              <path
                d="M9.5 13.6 C5.8 12.6, 4.3 8.5, 5.9 4.5 C6.6 2.8, 8.7 2.5, 8.4 4.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
            <path d="M8.5 14.2 C8.5 11.4, 11.8 10.6, 16.5 10.9 C20.8 11.1, 24.2 10.6, 25.5 11.8 C26.6 12.8, 26.2 15.6, 24.2 16.5 C21.2 17.5, 14 17.4, 10.2 16.8 C8.8 16.5, 8.5 15.4, 8.5 14.2 Z" />
            <path d="M22.8 11.6 L25.6 8.2 L28.4 11.4 L25.5 14.5 Z" />
            <circle cx="27.2" cy="9.4" r="3.9" />
            <ellipse cx="30.5" cy="10.1" rx="1.6" ry="1.2" />
            <path d="M24.2 7.5 L24.6 3.0 L27.2 6.0 Z" />
            <path d="M26.8 6.4 L28.4 2.8 L29.7 6.8 Z" />
          </g>
        </svg>
      </div>
    </div>
  );
}
