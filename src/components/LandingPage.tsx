import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState, useRef, type ChangeEvent, type ReactNode } from "react";
import {
  Image as ImageIcon,
  Mic,
  Type,
  Upload,
  ShieldCheck,
  Loader2,
  Building2,
  Clapperboard,
  Megaphone,
  Gem,
  Landmark,
  type LucideIcon,
  ChevronDown,
} from "lucide-react";
import { Section } from "./Section";
import { MatrixRain } from "./MatrixRain";
import { SolutionSection } from "./SolutionSection";
import FanOutFlow from "./FanOutFlow";

type ContentType = "image" | "voice" | "text";

const MOCK_RESPONSE = {
  request_id: "nems_7f3e9a2b",
  status: "cloaked",
  content_type: "image",
  layers_applied: ["face_cloak", "canary_token"],
  message: "This content cannot be cloned by AI.",
  timestamp: new Date().toISOString(),
};

const IMPLEMENTATIONS = [
  {
    language: "JavaScript",
    snippet: `<span class="text-fuchsia-300">import</span> Nemesis <span class="text-fuchsia-300">from</span> <span class="text-emerald-300">"@nemesis/sdk"</span>;

<span class="text-fuchsia-300">const</span> nemesis = <span class="text-fuchsia-300">new</span> Nemesis({ apiKey: process.env.NEMESIS_API_KEY });

<span class="text-fuchsia-300">const</span> result = <span class="text-fuchsia-300">await</span> nemesis.cloak.image({
  url: <span class="text-emerald-300">"https://example.com/photo.jpg"</span>
});
<span class="text-sky-300">console</span>.log(result.status);`,
  },
  {
    language: "Python",
    snippet: `<span class="text-fuchsia-300">from</span> nemesis <span class="text-fuchsia-300">import</span> Nemesis
<span class="text-fuchsia-300">import</span> os

client = Nemesis(api_key=os.getenv(<span class="text-emerald-300">"NEMESIS_API_KEY"</span>))

result = client.cloak.image(
    url=<span class="text-emerald-300">"https://example.com/photo.jpg"</span>
)
<span class="text-sky-300">print</span>(result[<span class="text-emerald-300">"status"</span>])`,
  },
  {
    language: "Go",
    snippet: `<span class="text-fuchsia-300">package</span> main

client := nemesis.NewClient(os.Getenv(<span class="text-emerald-300">"NEMESIS_API_KEY"</span>))
result, err := client.CloakImage(ctx, nemesis.CloakRequest{
    URL: <span class="text-emerald-300">"https://example.com/photo.jpg"</span>,
})
<span class="text-fuchsia-300">if</span> err != <span class="text-fuchsia-300">nil</span> { panic(err) }`,
  },
  {
    language: "Java",
    snippet: `<span class="text-fuchsia-300">var</span> client = NemesisClient.builder()
    .apiKey(System.getenv(<span class="text-emerald-300">"NEMESIS_API_KEY"</span>))
    .build();

<span class="text-fuchsia-300">var</span> result = client.cloakImage(
    <span class="text-emerald-300">"https://example.com/photo.jpg"</span>
);
System.out.println(result.getStatus());`,
  },
  {
    language: "Rust",
    snippet: `<span class="text-fuchsia-300">let</span> client = nemesis::Client::new(
    std::env::var(<span class="text-emerald-300">"NEMESIS_API_KEY"</span>)?
);

<span class="text-fuchsia-300">let</span> result = client.cloak_image(
    <span class="text-emerald-300">"https://example.com/photo.jpg"</span>
).await?;
println!(<span class="text-emerald-300">"{:?}"</span>, result.status);`,
  },
];

type AudienceSegment = {
  title: string;
  subtitle: string;
  items: string[];
  Icon: LucideIcon;
};

const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    title: "Enterprises",
    subtitle: "Fortune 500, Global 2000",
    Icon: Building2,
    items: [
      "Protect executives from CEO fraud deepfakes",
      "Protect all employees from spear phishing",
      "Compliance with SEC disclosure rules",
    ],
  },
  {
    title: "Content Creators",
    subtitle: "TikTok, YouTube, Instagram",
    Icon: Clapperboard,
    items: [
      "Face and voice are their brand",
      "Prevent unauthorized cloning for fake endorsements or scams",
    ],
  },
  {
    title: "Political candidates & public figures",
    subtitle: "Campaigns & media",
    Icon: Megaphone,
    items: [
      "Prevent deepfake propaganda",
      "Stop fake videos saying things they never said",
    ],
  },
  {
    title: "High-net-worth individuals",
    subtitle: "Private wealth & family offices",
    Icon: Gem,
    items: [
      "Targeted for financial impersonation",
      "Clones used to authorize payments or access accounts",
    ],
  },
  {
    title: "Banks & financial institutions",
    subtitle: "Retail & corporate banking",
    Icon: Landmark,
    items: [
      "Protect customers from voice cloning fraud",
      "Consent registry for payment authorization",
    ],
  },
];

const PRICING_PLANS = [
  {
    name: "Beginner",
    price: "$0",
    period: "per month",
    description: "Try Nemesis on your own content with generous free limits.",
    features: [
      "1,000 cloak requests / month",
      "Text, image, and voice",
      "Community support",
    ],
    cta: "Start free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$99",
    period: "per month",
    description: "Production-ready volume, teams, and priority support.",
    features: [
      "100,000 cloak requests / month",
      "API keys & webhooks",
      "Honeypots & consent registry",
      "Email support, SLA options",
    ],
    cta: "Go Pro",
    highlighted: false,
  },
  {
    name: "Blaze",
    price: "Custom",
    period: "usage-based",
    description: "Scale without a fixed cap. Billed for what you actually use.",
    features: [
      "Per-request pricing after free tier",
      "Enterprise contracts & volume discounts",
      "Dedicated success engineer",
    ],
    cta: "Contact sales",
    highlighted: true,
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "How can we know Nemesis really maximizes security by cloaking our content?",
    a: "The more cloaked content you have online, the stronger your defense becomes. Scammers do not usually collect data manually - they run automated agents that scrape everything they can. Those systems pull both normal and cloaked content because they cannot reliably tell the difference. Cloaked data acts like poisoned training input, which degrades model quality and makes cloning attempts less reliable. Even if only part of your public data is cloaked, it still raises attacker cost and friction, and most bots shift to easier targets instead of spending more effort on one person.",
  },
  {
    q: "Is cloaking 100% effective?",
    a: "No. There is no guaranteed way to stop every scam on the internet or to fully prevent someone from trying to clone you. But cloaking is a strong protection layer that can reduce the chance of misuse dramatically.",
  },
  {
    q: "What does cloaking change in my content?",
    a: "Cloaking adds carefully tuned noise and transformations that are designed to be hard for machines to use for training or copying, while staying visually the same to you. To a human, your content still looks and reads like the original. To many models, the signal becomes much harder to exploit.",
  },
  {
    q: "Is this technically real?",
    a: "Yes. Cloaking is a scientifically studied approach, and companies have used similar ideas for many different goals. In Nemesis we combine cloaking with other privacy tools like a consent registry so you get layered protection, not a single point of failure, against cloning-style abuse.",
  },
  {
    q: "Why is it necessary to use it?",
    a: "It is one of the few practical ways to protect the large amount of your data that is already spread across the internet from being used against you at scale, whether for scams, model training, or impersonation.",
  },
  {
    q: "How does the workflow work?",
    a: "When you subscribe and your company integrates the API, you get access to Nemesis power. Then you download the Nemesis interface to your device and share your content through this channel to your social accounts. Nemesis cloaks the content and uploads it automatically.",
  },
  {
    q: "How does the API work?",
    a: "Nemesis is built for real teams, not one-off scripts. You connect it like any other production API, typically from your own backend or integration layer. It can run alongside the cloud you already use (for example Microsoft Azure or AWS), so you can host, observe, and operate it in the same place as the rest of your stack, with the usual tools for keys, access, and day-to-day operations.",
  },
];

export const LandingPage = () => {
  const [contentType, setContentType] = useState<ContentType>("image");
  const [selectedImplementation, setSelectedImplementation] = useState(0);
  const [input, setInput] = useState("");
  const [fileName, setFileName] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<typeof MOCK_RESPONSE | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const activeImplementation = IMPLEMENTATIONS[selectedImplementation];

  useEffect(() => {
    return () => {
      if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
    };
  }, [uploadedImageUrl]);

  const typeConfig: Record<ContentType, { icon: ReactNode; placeholder: string; label: string }> = {
    image: { icon: <ImageIcon size={14} />, placeholder: "Paste image URL or upload a file…", label: "Image" },
    voice: { icon: <Mic size={14} />, placeholder: "Paste TikTok / audio URL or upload a file…", label: "Voice" },
    text:  { icon: <Type size={14} />, placeholder: "Paste a sentence or LinkedIn bio…", label: "Text" },
  };

  const handleCloak = async () => {
    if (!input && !fileName) return;
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 2200));
    setLoading(false);
    setResult({ ...MOCK_RESPONSE, content_type: contentType, timestamp: new Date().toISOString() });
  };

  const handleFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    setInput("");
    setResult(null);

    if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
    if (file.type.startsWith("image/")) {
      setUploadedImageUrl(URL.createObjectURL(file));
    } else {
      setUploadedImageUrl("");
    }
  };

  return (
    <div className="scroll-smooth bg-black">
      {/* 1. Hero Section */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-black px-4 pb-16 pt-24 text-center text-white"
      >
        <MatrixRain />

        <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center">
          <div className="-mt-8 flex w-full flex-col items-center gap-5">
            <motion.h1
              className="font-serif text-2xl font-semibold leading-tight tracking-tight md:text-4xl lg:text-5xl"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Cloak your identity.<br />
              <span className="text-[#dffb7a]">Stay invisible to AI.</span>
            </motion.h1>

            <motion.p
              className="max-w-lg text-sm text-white/75 md:text-base"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Nemesis wraps your content in adversarial layers that prevent AI scraping, face cloning, and voice synthesis.
            </motion.p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button className="cursor-pointer rounded-md border border-white/30 bg-white px-5 py-2 text-xs font-serif font-semibold tracking-tight text-black shadow-sm transition hover:bg-white/90">
                Try API for free
              </button>
            <button className="cursor-pointer rounded-md border border-white/30 bg-black px-5 py-2 text-xs font-serif font-semibold tracking-tight text-white shadow-sm transition hover:bg-black/85">
              Join waitlist
            </button>
            </div>
          </div>

          {/* ── Cloaking Demo Panel ── */}
          <motion.div
            className="mt-8 w-full rounded-2xl border border-white/10 bg-[#111111] p-4 text-left"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Step 2 — main text input */}
            <div className="relative">
              <input
                className="w-full bg-transparent pb-10 pt-1 text-sm text-white/80 outline-none placeholder:text-white/25"
                placeholder={typeConfig[contentType].placeholder}
                value={input}
                onChange={(e) => { setInput(e.target.value); setFileName(""); setResult(null); }}
              />
              {fileName && (
                <span className="absolute left-0 top-1 max-w-[180px] truncate rounded-md bg-white/10 px-2 py-0.5 text-[10px] text-white">
                  {fileName}
                </span>
              )}
            </div>

            {/* Bottom bar — tabs left, actions right */}
            <div className="flex items-center justify-between gap-2">
              {/* Step 1 — content type: dropdown on mobile, tabs on sm+ */}
              <div className="relative sm:hidden">
                <span className="pointer-events-none absolute left-2.5 top-1/2 flex -translate-y-1/2 items-center text-white/60">
                  {typeConfig[contentType].icon}
                </span>
                <select
                  value={contentType}
                  onChange={(e) => {
                    const t = e.target.value as ContentType;
                    setContentType(t);
                    setInput("");
                    setFileName("");
                    setResult(null);
                    if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
                    setUploadedImageUrl("");
                  }}
                  className="cursor-pointer appearance-none rounded-lg border border-white/10 bg-[#1e1e1e] py-1.5 pl-7 pr-6 text-[11px] font-medium text-white outline-none focus:border-white/30"
                  aria-label="Select content type"
                >
                  {(["image", "voice", "text"] as ContentType[]).map((t) => (
                    <option key={t} value={t} className="bg-[#1e1e1e] text-white">
                      {typeConfig[t].label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={12}
                  className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-white/60"
                />
              </div>
              <div className="hidden items-center gap-1 rounded-lg bg-white/5 p-1 sm:flex">
                {(["image", "voice", "text"] as ContentType[]).map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setContentType(t);
                      setInput("");
                      setFileName("");
                      setResult(null);
                      if (uploadedImageUrl) URL.revokeObjectURL(uploadedImageUrl);
                      setUploadedImageUrl("");
                    }}
                    className={`cursor-pointer flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium transition sm:px-3 sm:text-xs
                      ${contentType === t ? "bg-[#1e1e1e] text-white shadow-sm" : "text-white/35 hover:text-white/60"}`}
                  >
                    {typeConfig[t].icon}
                    {typeConfig[t].label}
                  </button>
                ))}
              </div>

              {/* Step 3 — upload + cloak button */}
              <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                <button
                  onClick={() => fileRef.current?.click()}
                  className="cursor-pointer flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium text-white/40 transition hover:bg-white/5 hover:text-white/70 sm:px-2.5 sm:text-xs"
                  title="Upload file"
                >
                  <Upload size={12} />
                  <span>Upload</span>
                </button>
                <input ref={fileRef} type="file" className="hidden" onChange={handleFile} />

                <button
                  onClick={handleCloak}
                  disabled={loading || (!input && !fileName)}
                  className={`cursor-pointer flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition
                    ${loading || (!input && !fileName)
                      ? "bg-white/5 text-white/20 cursor-not-allowed"
                      : "bg-white text-black hover:bg-white/90"}`}
                  aria-label="Cloak with Nemesis"
                >
                  {loading
                    ? <Loader2 size={14} className="animate-spin" />
                    : <ShieldCheck size={14} />
                  }
                </button>
              </div>
            </div>

            {/* Step 4 — response */}
            <AnimatePresence>
              {loading && contentType === "image" && uploadedImageUrl && (
                <motion.div
                  key="image-processing"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black"
                >
                  <div className="flex items-center gap-2 border-b border-white/5 px-3 py-1.5">
                    <Loader2 size={12} className="animate-spin text-[#dffb7a]" />
                    <span className="text-[10px] font-medium tracking-tight text-white">
                      Running cloak pipeline on uploaded image...
                    </span>
                  </div>
                  <div className="grid gap-3 p-3 md:grid-cols-2">
                    <div className="space-y-2">
                      <div className="text-[10px] text-white/50">Input image (scanning)</div>
                      <div className="relative h-36 overflow-hidden rounded-lg border border-white/10">
                        <img src={uploadedImageUrl} alt="Uploaded input" className="h-full w-full object-cover" />
                        <motion.div
                          className="pointer-events-none absolute left-0 right-0 h-[2px] bg-[#dffb7a]/80 shadow-[0_0_10px_rgba(223,251,122,0.7)]"
                          initial={{ top: "8%" }}
                          animate={{ top: ["8%", "88%", "8%"] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#dffb7a]/10 via-transparent to-transparent" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-[10px] text-white/50">Processing status</div>
                      <div className="flex h-36 flex-col justify-center rounded-lg border border-white/10 bg-white/[0.02] p-3">
                        <div className="h-2 overflow-hidden rounded bg-white/10">
                          <motion.div
                            className="h-full bg-[#dffb7a]"
                            initial={{ x: "-100%" }}
                            animate={{ x: "100%" }}
                            transition={{ duration: 1.1, ease: "linear", repeat: Infinity }}
                          />
                        </div>
                        <div className="mt-3 space-y-1 text-xs text-white/60">
                          <p>1. Scanning uploaded image structure...</p>
                          <p>2. Applying adversarial cloak layers...</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {result && contentType === "image" && uploadedImageUrl ? (
                <motion.div
                  key="image-result"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black"
                >
                  <div className="flex items-center gap-2 border-b border-white/5 px-3 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                    <span className="text-[10px] font-medium tracking-tight text-white">Image cloaked successfully</span>
                  </div>
                  <div className="grid gap-3 p-3 md:grid-cols-2">
                    <div className="space-y-2">
                      <div className="text-[10px] text-white/50">Original</div>
                      <div className="h-36 overflow-hidden rounded-lg border border-white/10">
                        <img src={uploadedImageUrl} alt="Original uploaded" className="h-full w-full object-cover" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-[10px] text-white/50">Cloaked output</div>
                      <div className="h-36 overflow-hidden rounded-lg border border-white/10">
                        <img src={uploadedImageUrl} alt="Cloaked output" className="h-full w-full object-cover" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-black"
                >
                  <div className="flex items-center gap-2 border-b border-white/5 px-3 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
                    <span className="text-[10px] font-medium tracking-widest text-white">Status: Cloaked</span>
                  </div>
                  <pre className="overflow-x-auto px-3 py-3 text-[11px] leading-relaxed text-white/90">
{JSON.stringify(result, null, 2)}
                  </pre>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 2. The Threat Section */}
      <Section id="threat" bg="black" className="border-b-0 bg-[#050505] py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-10 text-center md:mb-16">
            <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Half of all <span className="text-[#dffb7a]">AI scams</span><br className="hidden sm:inline" />
              <span className="sm:hidden"> </span>rely on impersonation
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-white/60 md:mt-6 md:text-lg">
              Voice cloning, deepfake video calls, and synthetic identities are now the fastest-growing attack vector.
            </p>
          </div>

          {/* Case Study - Landscape TV Frame */}
          <div className="relative mx-auto max-w-5xl">
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-[6px] bg-black shadow-2xl sm:aspect-[16/10] sm:rounded-3xl sm:border-[10px] md:aspect-video md:border-[14px]"
              style={{
                borderColor: "rgb(24, 24, 27)",
                backgroundImage: "url('/threat-bg.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                boxShadow: "0 25px 70px -15px rgba(0,0,0,0.9), 0 0 80px -10px rgba(234, 179, 8, 0.25)",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />

              <div className="absolute inset-0 flex flex-col justify-center px-4 text-center sm:px-8 md:px-16">
                <div className="mb-4 flex justify-center md:mb-6">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-3 py-1 sm:gap-3 sm:px-5">
                    <div className="h-2 w-2 rounded-full bg-white" />
                    <span className="text-[10px] tracking-widest text-white/85 sm:text-xs">
                      Hong Kong 2024 • $25M lost
                    </span>
                  </div>
                </div>

                <div className="mx-auto max-w-2xl space-y-2 text-xs leading-relaxed text-white sm:space-y-4 sm:text-sm md:space-y-6 md:text-lg">
                  <p className="font-light sm:text-base md:text-xl">
                    A fraudster cloned a CEO's voice from a quarterly earnings call.
                    They called the CFO demanding an urgent wire transfer.
                  </p>
                  <p className="hidden font-medium text-white sm:block">
                    The scammers even appeared as the real CEO in a deepfake video conference —
                    while the actual CEO was on vacation.
                  </p>
                </div>

                <div className="mt-4 text-3xl font-bold tracking-tighter text-red-400 drop-shadow-lg sm:text-5xl md:mt-12 md:text-6xl">
                  $25M
                </div>
                <div className="text-[10px] tracking-widest text-white/60 sm:text-sm">
                  IN ONE CALL
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Solution Section (sticky scroll) */}
      <SolutionSection />

      {/* 4. Implementations Section */}
      <Section id="implementations" bg="black" className="border-b-0 bg-[#050505] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="min-w-0 space-y-5">
              <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                Implementations
              </h2>
              <p className="max-w-xl text-sm text-white/65 md:text-base">
                Integrate Nemesis API in your backend in minutes. Pick your language, copy the snippet,
                and start cloaking text, voice, and image content through one endpoint.
              </p>
              <div className="space-y-2 text-sm text-white/70">
                <p>• One API for text, audio, and image cloaking</p>
                <p>• SDKs designed for production environments</p>
                <p>• Same response format across all languages</p>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-white/10 bg-[#111111] p-3 sm:p-5 md:p-6">
              <div className="mb-3 flex flex-wrap gap-2">
                {IMPLEMENTATIONS.map((item, index) => (
                  <button
                    key={item.language}
                    onClick={() => setSelectedImplementation(index)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1.5 text-[11px] font-semibold transition sm:px-3 sm:text-xs ${
                      selectedImplementation === index
                        ? "border-white/30 bg-white text-black"
                        : "border-white/15 bg-black text-white/70 hover:text-white"
                    }`}
                  >
                    {item.language}
                  </button>
                ))}
              </div>
              <div className="min-w-0 rounded-lg border border-white/10 bg-black/60 p-3">
                <div className="mb-2 text-[10px] text-white/40">{activeImplementation.language}</div>
                <pre
                  className="min-h-[220px] max-w-full overflow-x-auto text-[10px] leading-relaxed text-white/90 sm:text-[12px]"
                  dangerouslySetInnerHTML={{ __html: activeImplementation.snippet }}
                />
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="mb-3 text-center text-xs text-[#dffb7a]">Request fan-out flow</div>
            <h3 className="mx-auto max-w-2xl text-center font-serif text-2xl leading-tight text-white md:text-3xl">
              One request in. Protected content out to every channel.
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-center text-xs text-white/60 md:text-sm">
              Your system talks to a single Nemesis API. We cloak the payload and forward it to every connected destination.
            </p>

            <FanOutFlow />
          </div>
        </div>
      </Section>

      {/* 5. Who is this for? */}
      <Section id="audience" bg="black" className="border-b-0 bg-black py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl leading-tight text-white md:text-5xl">
              Who is this for?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/60 md:text-base">
              Nemesis is built for teams and individuals who need to stay ahead of identity theft, deepfakes, and model misuse.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE_SEGMENTS.map((segment) => {
              const Icon = segment.Icon;
              return (
                <motion.div
                  key={segment.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col rounded-xl border border-white/10 bg-[#111111] p-4"
                >
                  <div className="mb-4 flex items-start gap-3">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-white/12 to-white/[0.04] text-[#dffb7a]"
                      aria-hidden
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-serif text-sm font-semibold leading-snug text-white">
                        {segment.title}
                      </h3>
                      <p className="text-xs text-white/45">{segment.subtitle}</p>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs leading-relaxed text-white/70">
                    {segment.items.map((line) => (
                      <li key={line} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dffb7a]/60" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 6. Pricing */}
      <Section id="pricing" bg="black" className="border-b-0 bg-[#050505] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl leading-tight text-white md:text-5xl">
              Pricing
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/60 md:text-base">
              Start free, grow into Pro, or pay only for what you ship at scale.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 md:items-stretch">
            {PRICING_PLANS.map((plan) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4 }}
                className={`flex flex-col rounded-xl border p-5 ${
                  plan.highlighted
                    ? "border-[#dffb7a]/40 bg-[#141414] shadow-[0_0_0_1px_rgba(223,251,122,0.12)]"
                    : "border-white/10 bg-[#111111]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-lg font-semibold text-white">{plan.name}</h3>
                  {plan.highlighted && (
                    <span className="shrink-0 rounded-full border border-[#dffb7a]/30 bg-[#dffb7a]/10 px-2 py-0.5 text-[10px] font-medium text-[#dffb7a]">
                      Best value
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-white/50">{plan.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-semibold tracking-tight text-white">{plan.price}</span>
                  {plan.price !== "Custom" && (
                    <span className="text-sm text-white/45">/ {plan.period}</span>
                  )}
                </div>
                {plan.price === "Custom" && (
                  <span className="text-xs text-white/45">{plan.period}</span>
                )}
                <ul className="mt-4 flex-1 space-y-2.5 text-xs text-white/75">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#dffb7a]/60" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`mt-5 cursor-pointer rounded-md border px-4 py-2.5 text-xs font-serif font-semibold tracking-tight transition ${
                    plan.highlighted
                      ? "border-white/30 bg-white text-black hover:bg-white/90"
                      : "border-white/30 bg-black text-white hover:bg-white/5"
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. FAQ */}
      <Section id="faq" bg="black" className="border-b-0 bg-[#050505] pt-16 pb-10 md:pt-20 md:pb-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-3xl leading-tight text-white md:text-5xl">
              Frequently asked questions
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/60">
              Straight answers about how Nemesis works and what you can expect.
            </p>
          </div>
          <div className="space-y-2">
            {FAQ_ITEMS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#111111] text-left"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition hover:bg-white/[0.03]"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-sm font-semibold text-white md:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="px-5 pb-4 text-xs leading-relaxed text-white/70 md:text-sm">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      {/* 8. CTA */}
      <Section id="cta" bg="black" className="border-b-0 bg-black pt-4 pb-16 md:pt-6 md:pb-20">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/10 bg-black"
            style={{
              backgroundImage: "url('/cta-bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div
              className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/65 to-black/75"
              aria-hidden
            />
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 py-6 sm:px-8 sm:py-10 md:px-14 md:py-16">
              <h2 className="max-w-3xl font-serif text-lg font-semibold leading-tight text-white drop-shadow sm:text-2xl md:text-4xl lg:text-5xl">
                Ready to cloak what matters?
              </h2>
              <p className="mx-auto mt-2 hidden max-w-2xl text-xs text-white/85 drop-shadow sm:block sm:text-sm md:mt-4 md:text-base">
                Join the waitlist for early access, or try the API when you are ready to ship Nemesis in production.
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-3 md:mt-8">
                <a
                  href="#hero"
                  className="cursor-pointer rounded-md border border-white/30 bg-white px-3 py-1.5 text-[11px] font-serif font-semibold tracking-tight text-black shadow-sm transition hover:bg-white/90 sm:px-5 sm:py-2 sm:text-xs md:px-6 md:py-2.5"
                >
                  Try API for free
                </a>
                <a
                  href="mailto:waitlist@nemesis.io?subject=Join%20Nemesis%20waitlist"
                  className="cursor-pointer rounded-md border border-white/30 bg-black/80 px-3 py-1.5 text-[11px] font-serif font-semibold tracking-tight text-white shadow-sm backdrop-blur-sm transition hover:bg-black/90 sm:px-5 sm:py-2 sm:text-xs md:px-6 md:py-2.5"
                >
                  Join waitlist
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <footer className="border-t border-white/10 bg-[#0a0a0a]">
        {/* Links & copyright */}
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-12">
          <div className="grid gap-8 sm:grid-cols-2 md:gap-10 lg:grid-cols-4">
            <div>
              <div className="font-serif text-lg font-semibold text-white">Nemesis</div>
              <p className="mt-2 text-xs leading-relaxed text-white/50">
                Cloak your identity. Stay invisible to AI.
              </p>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#dffb7a]">Product</div>
              <ul className="mt-3 space-y-2 text-xs text-white/60">
                <li>
                  <a href="#hero" className="cursor-pointer transition hover:text-white">
                    Demo
                  </a>
                </li>
                <li>
                  <a href="#solution" className="cursor-pointer transition hover:text-white">
                    Solution
                  </a>
                </li>
                <li>
                  <a href="#implementations" className="cursor-pointer transition hover:text-white">
                    API
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="cursor-pointer transition hover:text-white">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#dffb7a]">Resources</div>
              <ul className="mt-3 space-y-2 text-xs text-white/60">
                <li>
                  <a href="#faq" className="cursor-pointer transition hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#audience" className="cursor-pointer transition hover:text-white">
                    Who is this for
                  </a>
                </li>
                <li>
                  <a href="#cta" className="cursor-pointer transition hover:text-white">
                    Get started
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-[#dffb7a]">Contact</div>
              <p className="mt-3 text-xs text-white/60">
                <a
                  href="mailto:waitlist@nemesis.io"
                  className="cursor-pointer transition hover:text-white"
                >
                  waitlist@nemesis.io
                </a>
              </p>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/40">
            © 2026 Nemesis. All rights reserved.
          </div>
        </div>

        {/* Epic wordmark below content */}
        <div className="relative w-full overflow-hidden" aria-hidden>
          <p
            className="pointer-events-none select-none whitespace-nowrap text-center font-serif font-black leading-none text-white"
            style={{
              fontSize: "19.2vw",
              letterSpacing: "-0.01em",
              WebkitTextStroke: "1px rgba(255,255,255,0.09)",
              color: "transparent",
              backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(223,251,122,0.12) 45%, transparent 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            NEMESIS
          </p>
          {/* bottom fade-out so text bleeds off the page */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        </div>
      </footer>
    </div>
  );
};
