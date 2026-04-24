import { motion } from "motion/react";

type Node = {
  id: string;
  label: string;
  x: number; // %
  y: number; // %
  color: string;
  bg?: string;
  logo: React.ReactNode;
};

const LINKEDIN = (
  <svg viewBox="0 0 24 24" fill="white" className="h-5 w-5">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 11.01-4.14 2.07 2.07 0 01-.01 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
  </svg>
);

const SLACK = (
  <svg viewBox="0 0 24 24" className="h-5 w-5">
    <path fill="#E01E5A" d="M5.04 15.17a2.52 2.52 0 01-2.52 2.52A2.52 2.52 0 010 15.17a2.52 2.52 0 012.52-2.52h2.52v2.52zm1.27 0a2.52 2.52 0 012.52-2.52 2.52 2.52 0 012.52 2.52v6.31A2.52 2.52 0 018.83 24a2.52 2.52 0 01-2.52-2.52v-6.31z" />
    <path fill="#36C5F0" d="M8.83 5.04A2.52 2.52 0 016.31 2.52 2.52 2.52 0 018.83 0a2.52 2.52 0 012.52 2.52v2.52H8.83zm0 1.27a2.52 2.52 0 012.52 2.52 2.52 2.52 0 01-2.52 2.52H2.52A2.52 2.52 0 010 8.83a2.52 2.52 0 012.52-2.52h6.31z" />
    <path fill="#2EB67D" d="M18.96 8.83a2.52 2.52 0 012.52-2.52A2.52 2.52 0 0124 8.83a2.52 2.52 0 01-2.52 2.52h-2.52V8.83zm-1.27 0a2.52 2.52 0 01-2.52 2.52 2.52 2.52 0 01-2.52-2.52V2.52A2.52 2.52 0 0115.17 0a2.52 2.52 0 012.52 2.52v6.31z" />
    <path fill="#ECB22E" d="M15.17 18.96a2.52 2.52 0 012.52 2.52A2.52 2.52 0 0115.17 24a2.52 2.52 0 01-2.52-2.52v-2.52h2.52zm0-1.27a2.52 2.52 0 01-2.52-2.52 2.52 2.52 0 012.52-2.52h6.31A2.52 2.52 0 0124 15.17a2.52 2.52 0 01-2.52 2.52h-6.31z" />
  </svg>
);

const INSTAGRAM = (
  <svg viewBox="0 0 24 24" fill="white" className="h-5 w-5">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 01-1.38-.9 3.72 3.72 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 00-2.13 1.38A5.88 5.88 0 00.63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91a5.88 5.88 0 001.38 2.13 5.88 5.88 0 002.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 002.13-1.38 5.88 5.88 0 001.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 00-1.38-2.13A5.88 5.88 0 0019.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1018.16 12 6.16 6.16 0 0012 5.84zm0 10.16A4 4 0 1116 12a4 4 0 01-4 4zm6.41-11.85a1.44 1.44 0 11-1.44 1.44 1.44 1.44 0 011.44-1.44z" />
  </svg>
);

const MEDIUM = (
  <svg viewBox="0 0 24 24" fill="white" className="h-5 w-5">
    <path d="M13.54 12a6.8 6.8 0 11-13.6 0 6.8 6.8 0 0113.6 0zm7.46 0c0 3.54-1.52 6.41-3.4 6.41-1.88 0-3.4-2.87-3.4-6.41s1.52-6.41 3.4-6.41c1.88 0 3.4 2.87 3.4 6.41zm3 0c0 3.17-.54 5.74-1.2 5.74-.66 0-1.2-2.57-1.2-5.74s.54-5.74 1.2-5.74c.66 0 1.2 2.57 1.2 5.74z" />
  </svg>
);

const FACEBOOK = (
  <svg viewBox="0 0 24 24" fill="white" className="h-5 w-5">
    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07" />
  </svg>
);

const USER_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const nodes: Node[] = [
  { id: "linkedin", label: "LinkedIn", x: 8, y: 20, color: "#0A66C2", logo: LINKEDIN },
  { id: "instagram", label: "Instagram", x: 22, y: 68, color: "#E4405F", bg: "linear-gradient(135deg,#feda75,#d62976,#4f5bd5)", logo: INSTAGRAM },
  { id: "slack", label: "Slack", x: 78, y: 20, color: "#121212", logo: SLACK },
  { id: "medium", label: "Medium", x: 92, y: 50, color: "#111111", logo: MEDIUM },
  { id: "facebook", label: "Facebook", x: 78, y: 78, color: "#1877F2", logo: FACEBOOK },
];

const HUB = { x: 50, y: 50 };
const USER = { x: 4, y: 50 };

function orthogonalPath(x1: number, y1: number, x2: number, y2: number) {
  const midX = x1 + (x2 - x1) * 0.55;
  const r = 2;
  if (Math.abs(y1 - y2) < 0.5) {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }
  // approach midX from the hub side
  const approachX = x1 < midX ? midX - r : midX + r;
  // leave midX toward the platform side
  const leaveX = x2 > midX ? midX + r : midX - r;
  const cornerY1 = y2 > y1 ? y1 + r : y1 - r;
  const cornerY2 = y2 > y1 ? y2 - r : y2 + r;
  return `M ${x1} ${y1} L ${approachX} ${y1} Q ${midX} ${y1} ${midX} ${cornerY1} L ${midX} ${cornerY2} Q ${midX} ${y2} ${leaveX} ${y2} L ${x2} ${y2}`;
}

export default function FanOutFlow() {
  return (
    <div className="relative mx-auto mt-10 w-full max-w-5xl">
      {/* faint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 45%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 45%, transparent 80%)",
        }}
      />

      <div className="relative aspect-[4/3] w-full sm:aspect-[2/1] md:aspect-[5/2]">
        <svg
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="pulse-grad" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#dffb7a" stopOpacity="0" />
              <stop offset="50%" stopColor="#dffb7a" stopOpacity="1" />
              <stop offset="100%" stopColor="#dffb7a" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* user -> hub */}
          <path
            d={`M ${USER.x} ${USER.y * 0.4} L ${HUB.x} ${HUB.y * 0.4}`}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="0.25"
            fill="none"
          />
          <motion.circle
            r="0.6"
            fill="#dffb7a"
            initial={{ cx: USER.x, opacity: 0 }}
            animate={{ cx: [USER.x, HUB.x], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            cy={USER.y * 0.4}
          />

          {/* hub -> each platform (orthogonal) */}
          {nodes.map((n, i) => {
            const x1 = HUB.x;
            const y1 = HUB.y * 0.4;
            const x2 = n.x;
            const y2 = n.y * 0.4;
            return (
              <g key={n.id}>
                <path
                  d={orthogonalPath(x1, y1, x2, y2)}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="0.25"
                  fill="none"
                />
                <motion.circle
                  r="0.5"
                  fill="#dffb7a"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 1.6,
                    delay: 0.9 + i * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <animateMotion
                    dur="1.6s"
                    repeatCount="indefinite"
                    begin={`${0.9 + i * 0.18}s`}
                    path={orthogonalPath(x1, y1, x2, y2)}
                  />
                </motion.circle>
              </g>
            );
          })}
        </svg>

        {/* User badge */}
        <NodeBadge
          x={USER.x}
          y={USER.y}
          label="Your app"
          small
          bg="#1a1a1a"
          border="rgba(255,255,255,0.2)"
        >
          {USER_ICON}
        </NodeBadge>

        {/* Hub */}
        <div
          className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
          style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}
        >
          <div
            className="relative flex h-10 w-10 items-center justify-center rounded-xl shadow-[0_0_40px_rgba(223,251,122,0.25)] sm:h-14 sm:w-14 md:h-16 md:w-16 md:rounded-2xl"
            style={{
              background:
                "linear-gradient(135deg, #dffb7a 0%, #b9e84f 100%)",
            }}
          >
            <span className="font-serif text-base text-black sm:text-lg md:text-xl">N</span>
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-2xl border border-[#dffb7a]/60"
              initial={{ scale: 1, opacity: 0.7 }}
              animate={{ scale: 1.35, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
          </div>
          <div className="mt-2 text-[11px] text-white/70">Nemesis API</div>
        </div>

        {/* Platform badges */}
        {nodes.map((n) => (
          <NodeBadge key={n.id} x={n.x} y={n.y} label={n.label} bg={n.bg ?? n.color} border={n.color}>
            {n.logo}
          </NodeBadge>
        ))}
      </div>
    </div>
  );
}

function NodeBadge({
  x,
  y,
  label,
  children,
  bg,
  border,
  small,
}: {
  x: number;
  y: number;
  label: string;
  children: React.ReactNode;
  bg: string;
  border?: string;
  small?: boolean;
}) {
  const size = small
    ? "h-7 w-7 sm:h-9 sm:w-9 md:h-10 md:w-10"
    : "h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12";
  return (
    <div
      className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div
        className={`relative flex ${size} items-center justify-center rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.5)] [&_svg]:h-3 [&_svg]:w-3 sm:[&_svg]:h-4 sm:[&_svg]:w-4 md:[&_svg]:h-5 md:[&_svg]:w-5`}
        style={{
          background: bg,
          border: `1px solid ${border ?? "rgba(255,255,255,0.15)"}`,
        }}
      >
        {children}
      </div>
      <div className="mt-1 hidden whitespace-nowrap text-[9px] text-white/60 sm:block sm:text-[10px]">
        {label}
      </div>
    </div>
  );
}
