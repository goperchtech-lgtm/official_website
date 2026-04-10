import type { CSSProperties } from "react";

type TraceSpec = {
  d: string;
  dur: number;
  delay: string;
  reverse?: boolean;
};

const BACK_TRACES: TraceSpec[] = [
  { d: "M 18 108 L 52 108 L 52 72 L 96 72 L 96 118 L 142 118 L 142 58 L 188 58", dur: 5.2, delay: "0s" },
  { d: "M 24 156 L 78 156 L 78 128 L 124 128 L 124 168 L 176 168", dur: 4.1, delay: "-1.2s", reverse: true },
  { d: "M 164 32 L 164 88 L 108 88 L 108 44 L 48 44", dur: 4.8, delay: "-2.4s" },
  { d: "M 32 48 L 32 92 L 88 92 L 88 52 L 132 52 L 132 96", dur: 3.9, delay: "-0.6s", reverse: true },
  { d: "M 148 142 L 148 98 L 188 98", dur: 2.8, delay: "-1.8s" },
];

const FRONT_TRACES: TraceSpec[] = [
  { d: "M 12 76 L 44 76 L 44 48 L 102 48 L 102 92 L 158 92 L 158 54 L 192 54", dur: 4.6, delay: "-0.8s" },
  { d: "M 56 164 L 56 132 L 118 132 L 118 176 L 184 176", dur: 3.6, delay: "-2.1s", reverse: true },
  { d: "M 172 28 L 172 74 L 130 74 L 130 36 L 76 36", dur: 4.3, delay: "-1.5s" },
  { d: "M 8 124 L 62 124 L 62 96 L 108 96 L 108 152 L 152 152 L 152 112", dur: 5.5, delay: "-3s", reverse: true },
];

function beamStyle(spec: TraceSpec): CSSProperties {
  return {
    "--beam-dur": `${spec.dur}s`,
    "--beam-delay": spec.delay,
    ...(spec.reverse ? { animationDirection: "reverse" as const } : {}),
  } as CSSProperties;
}

function TraceLayer({
  traces,
  layer,
}: {
  traces: TraceSpec[];
  layer: "back" | "front";
}) {
  const beamClass =
    layer === "back"
      ? "circuit-bg__trace-beam circuit-bg__trace-beam--back"
      : "circuit-bg__trace-beam circuit-bg__trace-beam--front";

  return (
    <>
      {traces.map((spec, i) => (
        <g key={`${layer}-${i}`} className="circuit-bg__trace">
          <path
            className={`circuit-bg__trace-base circuit-bg__trace-base--${layer}`}
            d={spec.d}
            pathLength={1000}
            stroke="url(#cb-trace)"
            filter="url(#cb-glow)"
          />
          <path
            className={`circuit-bg__trace-halo circuit-bg__trace-halo--${layer}`}
            d={spec.d}
            pathLength={1000}
            style={beamStyle(spec)}
          />
          <path
            className={beamClass}
            d={spec.d}
            pathLength={1000}
            style={beamStyle(spec)}
          />
        </g>
      ))}
    </>
  );
}

/**
 * Circuits with soft static traces + animated gold beams along each path.
 */
export function CircuitBackground() {
  return (
    <div className="circuit-bg" aria-hidden>
      <div className="circuit-bg__base" />
      <div className="circuit-bg__grid" />
      <svg
        className="circuit-bg__svg"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="cb-trace" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8a7a62" stopOpacity="0.38" />
            <stop offset="45%" stopColor="#a89878" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7d6f5a" stopOpacity="0.32" />
          </linearGradient>
          <filter
            id="cb-glow"
            x="-80%"
            y="-80%"
            width="260%"
            height="260%"
            filterUnits="objectBoundingBox"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="b" />
            <feColorMatrix
              in="b"
              type="matrix"
              values="1 0 0 0 0
                      0 1 0 0 0
                      0 0 1 0 0
                      0 0 0 0.5 0"
              result="g"
            />
            <feMerge>
              <feMergeNode in="g" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="circuit-bg__layer circuit-bg__layer--back">
          <TraceLayer traces={BACK_TRACES} layer="back" />
        </g>
        <g className="circuit-bg__layer circuit-bg__layer--front">
          <TraceLayer traces={FRONT_TRACES} layer="front" />
        </g>
      </svg>
      <div className="circuit-bg__glow" />
      <div className="circuit-bg__vignette" />
      <div className="circuit-bg__grain" />
    </div>
  );
}
