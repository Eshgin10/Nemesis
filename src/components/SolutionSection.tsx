import { motion, AnimatePresence, useScroll } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ShieldCheck, User, Lock, FileText, Image as ImageIcon, Mic } from "lucide-react";

const ACCENT = "#dffb7a";

type Step = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
};

const STEPS: Step[] = [
  {
    id: "cloaking",
    number: "01",
    title: "3 methods of Cloaking in one API",
    subtitle: "Cloaking",
    description:
      "Nemesis wraps your text, audio, and images in adversarial layers that make them unusable for AI scraping, voice synthesis, or face cloning. One endpoint — three modalities — shipped in under a second.",
  },
  {
    id: "honeypots",
    number: "02",
    title: "Know the moment your identity is stolen",
    subtitle: "Honeypots",
    description:
      "Every cloaked asset carries an invisible canary. The instant a model, crawler, or impersonator touches it, we notify you in real time with full forensic context.",
  },
  {
    id: "consent",
    number: "03",
    title: "Consent is encrypted into your data",
    subtitle: "Consent Registry",
    description:
      "Each cloaked asset embeds a cryptographically signed consent record. Companies can verify — at training time — whether your data was ever legally available to them.",
  },
];

const getIsDesktop = () =>
  typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches;

export const SolutionSection = () => {
  const [isDesktop, setIsDesktop] = useState(getIsDesktop);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop ? <DesktopSolution /> : <MobileSolution />;
};

/* ─────────────────────── DESKTOP (sticky scroll) ─────────────────────── */

const DesktopSolution = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const compute = (progress: number) => {
      // Leave a small entry zone so step 1 animates in before advancing.
      if (progress < 0.12) return 0;
      if (progress < 0.5) return 0;
      if (progress < 0.78) return 1;
      return 2;
    };

    setActive(compute(scrollYProgress.get()));
    const unsub = scrollYProgress.on("change", (progress) => {
      setActive(compute(progress));
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <section
      id="solution"
      ref={containerRef}
      className="relative bg-black text-white"
      style={{ height: "300vh" }}
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 50%, rgba(223,251,122,0.08), transparent 60%)",
          }}
        />

        {/* Scroll hint */}
        <motion.div
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] tracking-[0.3em] text-white/30"
          animate={{ opacity: active === 2 ? 0 : [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          SCROLL
        </motion.div>

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 px-10">
          <div className="col-span-2 text-center">
            <h2 className="font-serif text-4xl leading-tight text-white lg:text-5xl xl:text-6xl">
              How Nemesis protects your identity
            </h2>
          </div>

          <div className="relative flex h-[60vh] items-center justify-center">
            <AnimatePresence mode="wait">
              {active === 0 && <CloakingVisual key="cloak" />}
              {active === 1 && <HoneypotVisual key="honey" />}
              {active === 2 && <ConsentVisual key="consent" />}
            </AnimatePresence>
          </div>

          <div className="relative flex flex-col justify-center">
            <div className="mb-6 flex items-center gap-2 text-xs tracking-widest text-white/40">
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    const el = containerRef.current;
                    if (!el) return;
                    // Scroll to target progress: 0.2 / 0.6 / 0.9
                    const rect = el.getBoundingClientRect();
                    const sectionTop = window.scrollY + rect.top;
                    const scrollable = el.offsetHeight - window.innerHeight;
                    const targetProgress = i === 0 ? 0.1 : i === 1 ? 0.6 : 0.9;
                    window.scrollTo({
                      top: sectionTop + scrollable * targetProgress,
                      behavior: "smooth",
                    });
                  }}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <div
                    className={`h-[2px] w-8 transition-colors ${
                      i === active ? "bg-[color:var(--accent)]" : "bg-white/10"
                    }`}
                    style={{ ["--accent" as string]: ACCENT }}
                  />
                  <span className={i === active ? "text-white" : ""}>{s.number}</span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={STEPS[active].id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="space-y-5"
              >
                <div
                  className="text-sm tracking-[0.25em]"
                  style={{ color: ACCENT }}
                >
                  {STEPS[active].subtitle}
                </div>

                <h3 className="font-serif text-3xl leading-tight lg:text-4xl xl:text-5xl">
                  {STEPS[active].title}
                </h3>

                <p className="max-w-xl text-sm text-white/70 lg:text-base xl:text-lg">
                  {STEPS[active].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────── MOBILE (stacked, natural scroll) ─────────────────────── */

const MobileSolution = () => (
  <section id="solution" className="relative bg-black py-16 text-white">
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(circle at 30% 20%, rgba(223,251,122,0.08), transparent 60%)",
      }}
    />

    <div className="relative mx-auto w-full max-w-3xl px-4 sm:px-6">
      <h2 className="text-center font-serif text-3xl leading-tight text-white sm:text-4xl">
        How Nemesis protects your identity
      </h2>

      <div className="mt-10 space-y-12 sm:space-y-16">
        {STEPS.map((step, i) => {
          const Visual = i === 0 ? CloakingVisual : i === 1 ? HoneypotVisual : ConsentVisual;
          return (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-5"
            >
              <div className="flex items-center gap-3 text-[10px] tracking-widest text-white/40 sm:text-xs">
                <div
                  className="h-[2px] w-6 sm:w-8"
                  style={{ background: ACCENT }}
                />
                <span className="text-white">{step.number}</span>
                <span className="tracking-[0.25em]" style={{ color: ACCENT }}>
                  {step.subtitle}
                </span>
              </div>

              <h3 className="font-serif text-2xl leading-tight sm:text-3xl">
                {step.title}
              </h3>

              <p className="max-w-xl text-sm text-white/70 sm:text-base">
                {step.description}
              </p>

              <div className="relative flex h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] sm:h-72">
                <Visual />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

/* ─────────────────────── LEFT VISUALS ─────────────────────── */

/** Layer 1 — Cloaking: 3 modality triangles converge, 4th "API" triangle appears. */
const CloakingVisual = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35 }}
    className="relative h-full w-full"
  >
    <svg viewBox="0 0 400 400" className="h-full w-full">
      <defs>
        <filter id="soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>

      {/* outer triangles converge to center */}
      {/* TEXT — top */}
      <motion.g
        initial={{ x: 0, y: -110, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1.0, ease: "easeInOut" }}
      >
        <ModalityTriangle x={200} y={120} label="Text" />
      </motion.g>

      {/* AUDIO — bottom-left */}
      <motion.g
        initial={{ x: -130, y: 80, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: "easeInOut" }}
      >
        <ModalityTriangle x={130} y={260} label="Audio" />
      </motion.g>

      {/* IMAGE — bottom-right */}
      <motion.g
        initial={{ x: 130, y: 80, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.3, ease: "easeInOut" }}
      >
        <ModalityTriangle x={270} y={260} label="Image" />
      </motion.g>

      {/* connectors */}
      <motion.g
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.35 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        stroke={ACCENT}
        strokeWidth="1"
        strokeDasharray="3 4"
        fill="none"
      >
        <motion.line x1="200" y1="140" x2="200" y2="200" />
        <motion.line x1="150" y1="250" x2="200" y2="210" />
        <motion.line x1="250" y1="250" x2="200" y2="210" />
      </motion.g>

      {/* CENTER — API triangle (appears after merge) */}
      <motion.g
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4, ease: "backOut" }}
      >
        <polygon
          points="200,170 240,230 160,230"
          fill={ACCENT}
          opacity="0.15"
        />
        <polygon
          points="200,170 240,230 160,230"
          fill="none"
          stroke={ACCENT}
          strokeWidth="2"
        />
        <text
          x="200"
          y="215"
          textAnchor="middle"
          fill={ACCENT}
          fontSize="18"
          fontWeight="700"
          fontFamily="inherit"
        >
          API
        </text>
      </motion.g>
    </svg>
  </motion.div>
);

const ModalityTriangle = ({
  x,
  y,
  label,
}: {
  x: number;
  y: number;
  label: string;
}) => {
  const size = 48;
  const points = `${x},${y - size} ${x + size},${y + size * 0.6} ${x - size},${
    y + size * 0.6
  }`;
  const Icon =
    label === "Text" ? FileText : label === "Audio" ? Mic : ImageIcon;
  return (
    <g>
      <polygon
        points={points}
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.35)"
        strokeWidth="1.2"
      />
      <foreignObject x={x - 16} y={y - 22} width="32" height="24">
        {/* @ts-expect-error SVG FO child */}
        <div
          xmlns="http://www.w3.org/1999/xhtml"
          style={{
            color: "white",
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon size={18} />
        </div>
      </foreignObject>
      <text
        x={x}
        y={y + 10}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="12"
        fontWeight="600"
        fontFamily="inherit"
      >
        {label}
      </text>
    </g>
  );
};

/** Layer 2 — Honeypots: cloaked asset emits alert pulse, user gets notification. */
const HoneypotVisual = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35 }}
    className="relative flex h-full w-full items-center justify-center px-2"
  >
    <div className="relative flex flex-col items-center justify-center gap-5 sm:gap-7 md:flex-row md:gap-10">
      {/* cloaked asset */}
      <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-white/15 bg-white/5 sm:h-32 sm:w-32 md:h-40 md:w-40">
        <ImageIcon
          className="h-7 w-7 text-white/60 sm:h-9 sm:w-9 md:h-10 md:w-10"
          strokeWidth={1.2}
        />
        {/* ripple pulses */}
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute inset-0 rounded-2xl border"
            style={{ borderColor: ACCENT }}
            initial={{ opacity: 0.6, scale: 1 }}
            animate={{ opacity: 0, scale: 1.9 }}
            transition={{
              duration: 2.2,
              delay: i * 0.7,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <motion.div
        className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/80 px-3 py-2 shadow-xl backdrop-blur sm:gap-3 sm:px-4 sm:py-3"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
      >
        <User size={14} style={{ color: ACCENT }} />
        <div className="leading-tight">
          <div className="text-[10px] font-semibold sm:text-[11px]">Person notified</div>
          <div className="text-[9px] text-white/50 sm:text-[10px]">alert sent to account owner</div>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

/** Layer 3 — Consent Registry: data encrypts into a signed consent block. */
const ConsentVisual = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.35 }}
    className="relative flex h-full w-full items-center justify-center px-2"
  >
    <div className="relative flex items-center gap-4 sm:gap-8 md:gap-14">
      {/* raw data grid */}
      <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
        {Array.from({ length: 16 }).map((_, i) => (
          <motion.div
            key={i}
            className="h-4 w-4 rounded-sm border border-white/10 bg-white/5 text-center text-[8px] leading-4 text-white/40 sm:h-5 sm:w-5 sm:text-[9px] sm:leading-5"
            initial={{ opacity: 0.2 }}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.08,
            }}
          >
            {"01ABCF9E"[i % 8]}
          </motion.div>
        ))}
      </div>

      {/* arrow */}
      <motion.div
        className="h-px w-8 origin-left sm:w-12 md:w-16"
        style={{ background: ACCENT }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      />

      {/* signed consent block */}
      <motion.div
        className="relative flex h-24 w-24 flex-col items-center justify-center rounded-2xl border bg-black/60 sm:h-28 sm:w-28 md:h-32 md:w-32"
        style={{ borderColor: ACCENT }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <Lock className="h-4 w-4 sm:h-5 sm:w-5" style={{ color: ACCENT }} />
        <div className="mt-1.5 text-[9px] text-white/70 sm:mt-2 sm:text-[10px]">Consent</div>
        <div className="text-[8px] text-white/40 sm:text-[9px]">signed</div>
        <ShieldCheck
          size={12}
          className="absolute -right-2 -top-2 rounded-full bg-black p-0.5"
          style={{ color: ACCENT }}
        />
      </motion.div>
    </div>
  </motion.div>
);
