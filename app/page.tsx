"use client";

import { motion, useScroll, useSpring, useTransform, useMotionValue, AnimatePresence, useInView } from "framer-motion";
import { Phone, MapPin, Clock, CheckCircle, Hammer, Paintbrush, Grid3x3, ChevronLeft, ChevronRight, ArrowUp, X, Menu, Copy, Check, ChevronDown, Shield, Sparkles } from "lucide-react";
import { useState, useEffect, useRef, useCallback, FormEvent } from "react";
import DisplayCards from "@/components/ui/display-cards";
import { Button } from "@/components/ui/neon-button";
import TiltCard from "@/components/ui/tilt-card";
import Image from "next/image";
import Link from "next/link";
import { useLang, LangToggle, type Dict } from "./i18n";

const SECTIONS = ["sto-radimo", "galerija", "cjenik", "faq", "kontakt"] as const;
const ROUTES: Record<string, string> = { galerija: "/galerija", cjenik: "/cjenik" };
const hrefFor = (id: string) => ROUTES[id] ?? `#${id}`;
const sectionLabel = (id: string, t: Dict) => t.nav[id as keyof Dict["nav"]];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const letterReveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const SERVICE_ICONS = [
  <Hammer key="fasade" className="size-4 text-[#FDEE00]" />,
  <Paintbrush key="moleraj" className="size-4 text-[#FDEE00]" />,
  <Grid3x3 key="keramika" className="size-4 text-[#FDEE00]" />,
];

const SERVICE_CARD_STACK_CLASS = [
  "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-full before:rounded-xl before:h-full before:content-[''] before:bg-[#615B00]/70 hover:before:opacity-0 before:transition-opacity before:duration-700 before:left-0 before:top-0",
  "[grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-full before:rounded-xl before:h-full before:content-[''] before:bg-[#615B00]/70 hover:before:opacity-0 before:transition-opacity before:duration-700 before:left-0 before:top-0",
  "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10",
];

const WHAT_WE_DO_ICONS = [
  <Hammer key="fasade" className="size-7" />,
  <Paintbrush key="moleraj" className="size-7" />,
  <Grid3x3 key="keramika" className="size-7" />,
];

const SERVICE_PHOTOS = [
  "/galerija/n01.jpeg",
  "/galerija/e8501d74-b603-431e-800d-c39b99016f4f.jpeg",
  "/galerija/1d658dbe-9cdc-4369-81ce-4a240c5a9646.jpeg",
];

const BEFORE_AFTER = [
  { before: "/prije-poslije/prije-13.png", after: "/prije-poslije/nakon-16.png", ratio: "aspect-[3/4]" },
  { before: "/prije-poslije/prije-12.png", after: "/galerija/n02.jpeg", ratio: "aspect-[3/4]" },
];

/* ─── Animated Counter Component ─── */
function AnimatedCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = end / (2000 / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(id); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [inView, end]);
  return (
    <div className="text-center">
      <span ref={ref} className="text-4xl md:text-5xl font-black text-[#FDEE00] font-[var(--font-numbers)] tabular-nums">
        {count}{suffix}
      </span>
      <p className="text-white/50 text-sm mt-2 font-semibold uppercase tracking-wider">{label}</p>
    </div>
  );
}

/* ─── Contact Form ─── */
function ContactForm({ form }: { form: Dict["contact"]["form"] }) {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: "", phone: "", location: "", service: form.services[0], area: "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      `${form.name}: ${values.name}`,
      `${form.phone}: ${values.phone}`,
      `${form.location}: ${values.location}`,
      `${form.service}: ${values.service}`,
      `${form.area}: ${values.area}`,
      `${form.message}: ${values.message}`,
    ].join("\n");
    window.open(`https://wa.me/385992263774?text=${encodeURIComponent(lines)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const inputClass = "w-full bg-white/[0.08] border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#9D00F2] transition-colors";

  return (
    <form onSubmit={handleSubmit} className="relative z-10 max-w-xl mx-auto mb-10 text-left grid grid-cols-1 sm:grid-cols-2 gap-3">
      <input required name="name" value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
        placeholder={form.name} className={inputClass} />
      <input required name="phone" type="tel" value={values.phone} onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
        placeholder={form.phone} className={inputClass} />
      <input required name="location" value={values.location} onChange={(e) => setValues((v) => ({ ...v, location: e.target.value }))}
        placeholder={form.location} className={inputClass} />
      <select required name="service" value={values.service} onChange={(e) => setValues((v) => ({ ...v, service: e.target.value }))}
        className={`${inputClass} cursor-pointer`}>
        {form.services.map((s) => (
          <option key={s} value={s} className="text-black">{s}</option>
        ))}
      </select>
      <input name="area" type="number" min="0" value={values.area} onChange={(e) => setValues((v) => ({ ...v, area: e.target.value }))}
        placeholder={form.area} className={`${inputClass} sm:col-span-2`} />
      <textarea name="message" rows={4} value={values.message} onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
        placeholder={form.message} className={`${inputClass} sm:col-span-2 resize-none`} />
      <button type="submit"
        className="sm:col-span-2 bg-[#9D00F2] text-white font-black text-sm px-6 py-3 rounded-lg hover:bg-[#FDEE00] hover:text-[#615B00] transition-colors cursor-pointer">
        {form.submit}
      </button>
      {sent && <p className="sm:col-span-2 text-[#FDEE00] text-sm">✓</p>}
    </form>
  );
}

/* ─── Animated Letters Component ─── */
function AnimatedLetters({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }} className={className}>
      {text}
    </motion.span>
  );
}

/* ─── Cursor Follower ─── */
function CursorFollower() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 300, damping: 28 });
  const springY = useSpring(cursorY, { stiffness: 300, damping: 28 });
  useEffect(() => {
    const move = (e: MouseEvent) => { cursorX.set(e.clientX - 10); cursorY.set(e.clientY - 10); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);
  return <motion.div style={{ x: springX, y: springY }} className="fixed w-5 h-5 rounded-full border-2 border-[#FDEE00] pointer-events-none z-[9998] mix-blend-difference hidden lg:block" />;
}

/* ─── Wave Divider SVG ─── */
function WaveDivider({ flip, from, to }: { flip?: boolean; from: string; to: string }) {
  return (
    <div className={`relative w-full h-16 md:h-24 ${flip ? "rotate-180" : ""}`} style={{ background: `linear-gradient(to bottom, ${from}, ${to})` }}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full">
        <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill={to} />
      </svg>
    </div>
  );
}

/* ─── Magnetic Button ─── */
function MagneticButton({ children, className, href, target, rel }: { children: React.ReactNode; className?: string; href?: string; target?: string; rel?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  function handleMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  }
  function handleLeave() { x.set(0); y.set(0); }

  const Tag = href ? motion.a : motion.div;
  return (
    <Tag ref={ref as never} href={href} target={target} rel={rel} style={{ x: springX, y: springY }} onMouseMove={handleMove} onMouseLeave={handleLeave}
      className={className}>
      {children}
    </Tag>
  );
}

/* ─── Noise Overlay ─── */
function NoiseOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-[9990] opacity-[0.03]"
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat", backgroundSize: "256px 256px" }} />
  );
}

/* ─── Ripple on Click ─── */
function useRipple() {
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const onClick = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const r = { x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() };
    setRipples((p) => [...p, r]);
    setTimeout(() => setRipples((p) => p.filter((v) => v.id !== r.id)), 600);
  }, []);
  const Ripples = () => (
    <>
      {ripples.map((r) => (
        <motion.span key={r.id} initial={{ scale: 0, opacity: 0.5 }} animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6 }} className="absolute rounded-full bg-[#FDEE00]/30 w-10 h-10 pointer-events-none"
          style={{ left: r.x - 20, top: r.y - 20 }} />
      ))}
    </>
  );
  return { onClick, Ripples };
}

/* ─── Toast Notification ─── */
function Toast({ message, show }: { message: string; show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[9999] bg-[#615B00] border border-[#FDEE00] text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 font-bold text-sm">
          <Check className="size-4 text-[#FDEE00]" /> {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Glow Card ─── */
function GlowCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  function handleMove(e: React.MouseEvent) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    gx.set(((e.clientX - rect.left) / rect.width) * 100);
    gy.set(((e.clientY - rect.top) / rect.height) * 100);
  }
  return (
    <motion.div ref={ref} onMouseMove={handleMove}
      className={`relative overflow-hidden group ${className ?? ""}`}
      style={{ background: `radial-gradient(circle at ${gx.get()}% ${gy.get()}%, rgba(193,122,62,0.1), transparent 60%)` }}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(400px circle at var(--gx, 50%) var(--gy, 50%), rgba(193,122,62,0.15), transparent 50%)` }} />
      {children}
    </motion.div>
  );
}

/* ─── Parallax Section Wrapper ─── */
function ParallaxSection({ children, className, speed = 0.1 }: { children: React.ReactNode; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -100}px`, `${speed * 100}px`]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/* ─── Gradient Text ─── */
function GradientText({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`bg-gradient-to-r from-[#FDEE00] via-[#CFCA80] to-[#FDEE00] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite] ${className ?? ""}`}>
      {children}
    </span>
  );
}

/* ─── Floating Particles (client-only to avoid hydration mismatch) ─── */
function FloatingParticles() {
  const [particles, setParticles] = useState<{ id: number; x: string; y: string; size: number; dur: number; delay: number }[]>([]);
  useEffect(() => {
    setParticles(Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: `${Math.random() * 100}%`,
      y: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 1,
      dur: Math.random() * 8 + 6,
      delay: Math.random() * 5,
    })));
  }, []);
  if (particles.length === 0) return null;
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div key={p.id} className="absolute rounded-full bg-[#FDEE00]"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{ y: [0, -120, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

/* ─── Reveal Line ─── */
function RevealLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <div ref={ref} className={className}>
      <motion.div initial={{ scaleX: 0 }} animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
        className="h-[2px] bg-gradient-to-r from-transparent via-[#FDEE00] to-transparent origin-center" />
    </div>
  );
}

/* ─── Text Highlight on Scroll ─── */
function TextHighlight({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <span ref={ref} className={`relative inline ${className ?? ""}`}>
      <motion.span initial={{ width: "0%" }} animate={inView ? { width: "100%" } : {}}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="absolute left-0 bottom-0 h-[30%] bg-[#FDEE00]/20 -z-10 rounded" />
      {children}
    </span>
  );
}

/* ─── Animated Blob (CSS-based) ─── */
function MorphBlob({ className }: { className?: string }) {
  return (
    <motion.div
      animate={{ scale: [1, 1.15, 1], rotate: [0, 90, 0], borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 30% 70% / 60% 40% 60% 40%", "30% 70% 70% 30% / 30% 30% 70% 70%"] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      className={`bg-[#FDEE00]/[0.06] ${className ?? ""}`}
    />
  );
}

/* ─── Stagger Words Reveal ─── */
function StaggerWords({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span className={className} initial="hidden" whileInView="visible" viewport={{ once: true }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}>
      {text.split(" ").map((word, i) => (
        <motion.span key={`${word}-${i}`} className="inline-block mr-[0.3em]"
          variants={{ hidden: { opacity: 0, y: 12, filter: "blur(4px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5 } } }}>
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* ─── Before / After Slider ─── */
function BeforeAfter({ t }: { t: Dict }) {
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const pair = BEFORE_AFTER[idx];

  function move(clientX: number) {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  }

  return (
    <div className="max-w-md mx-auto">
      <div ref={boxRef}
        className={`relative ${pair.ratio} rounded-2xl overflow-hidden select-none touch-pan-y cursor-ew-resize shadow-2xl shadow-black/30`}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e.clientX); }}>
        <Image src={pair.after} alt="Fasada nakon izvedbe radova — BeGood Zagreb" fill sizes="(max-width: 768px) 100vw, 448px" className="object-cover pointer-events-none" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={pair.before} alt="Fasada prije izvedbe radova — BeGood Zagreb" fill sizes="(max-width: 768px) 100vw, 448px" className="object-cover pointer-events-none" />
        </div>
        <span className="absolute top-3 left-3 bg-[#615B00]/80 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded">{t.beforeAfter.before}</span>
        <span className="absolute top-3 right-3 bg-[#FDEE00] text-[#615B00] text-xs font-black uppercase tracking-wider px-3 py-1 rounded">{t.beforeAfter.after}</span>
        <div className="absolute top-0 bottom-0 w-[3px] bg-white shadow-lg pointer-events-none" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center text-[#615B00]">
            <ChevronLeft className="size-4 -mr-1" /><ChevronRight className="size-4 -ml-1" />
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-5">
        {t.beforeAfter.labels.map((label, i) => (
          <button key={label} onClick={() => { setIdx(i); setPos(50); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${i === idx ? "bg-[#FDEE00] text-[#615B00]" : "bg-[#615B00]/10 text-[#615B00]/70 hover:bg-[#615B00]/20"}`}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════ MAIN COMPONENT ═══════════════════════ */

export default function Home() {
  const { t } = useLang();
  const [activeSection, setActiveSection] = useState<string>("");
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [splashDone, setSplashDone] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const contactRipple = useRipple();

  function copyPhone() {
    navigator.clipboard?.writeText("099 2263774").then(() => {
      setPhoneCopied(true);
      setTimeout(() => setPhoneCopied(false), 2500);
    });
  }

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 });

  const heroVideoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = true;
    const play = () => { v.play().catch(() => {}); };
    play();
    v.addEventListener("pause", play);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("touchstart", play, { once: true });
    return () => { v.removeEventListener("pause", play); document.removeEventListener("visibilitychange", play); };
  }, []);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroContentY = useTransform(heroProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const heroGlowX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const heroGlowY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    const t = setTimeout(() => setSplashDone(true), 1800);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 800);
      setShowStickyCta(window.scrollY > 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const move = (e: MouseEvent) => { mouseX.set(e.clientX); mouseY.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [mouseX, mouseY]);

  return (
    <div className="bg-white overflow-x-clip">

      {/* ─── LOADING SPLASH ─── */}
      <AnimatePresence>
        {!splashDone && (
          <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[9999] bg-[#615B00] flex flex-col items-center justify-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}
              className="text-5xl font-black text-white">
              Be<span className="text-[#FDEE00]">Good</span>
            </motion.div>
            <motion.div initial={{ width: 0 }} animate={{ width: 120 }} transition={{ duration: 1, delay: 0.4 }}
              className="h-[3px] bg-[#FDEE00] mt-4 rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── NOISE OVERLAY ─── */}
      <NoiseOverlay />

      {/* ─── CURSOR FOLLOWER ─── */}
      <CursorFollower />

      {/* ─── SCROLL PROGRESS BAR ─── */}
      <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-[3px] bg-[#FDEE00] origin-left z-[60]" />

      {/* ─── TOAST ─── */}
      <Toast message={t.contact.toast} show={phoneCopied} />

      {/* ═══ NAV ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#615B00]/97 backdrop-blur-md border-b-2 border-[#FDEE00] flex items-center justify-between px-[6%] h-[68px]">
        <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="text-2xl font-black text-white tracking-tight">
          Be<span className="text-[#FDEE00]">Good</span>
        </motion.a>
        <ul className="hidden md:flex gap-8 list-none">
          {SECTIONS.map((id) => (
            <li key={id} className="relative">
              <a href={hrefFor(id)} className={`text-sm font-semibold uppercase tracking-wide transition-colors hover:text-[#FDEE00] ${activeSection === id ? "text-[#FDEE00]" : "text-white/80"}`}>
                {sectionLabel(id, t)}
              </a>
              {activeSection === id && (
                <motion.div layoutId="nav-underline" className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#FDEE00]" />
              )}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LangToggle className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 text-white/80 text-xs font-black hover:border-[#FDEE00] hover:text-[#FDEE00] transition-colors cursor-pointer" />
          <MagneticButton href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer"
            className="bg-[#9D00F2] text-white px-4 py-2 rounded-lg font-black text-sm hover:bg-[#FDEE00] hover:text-[#615B00] transition-colors whitespace-nowrap inline-flex items-center gap-1.5">
            <Phone className="size-3.5" />
            <span className="font-[var(--font-numbers)]">099 2263774</span>
          </MagneticButton>
          <button onClick={() => setMobileMenuOpen(true)} aria-label={t.nav.openMenu}
            className="md:hidden text-white p-1 cursor-pointer">
            <Menu className="size-6" />
          </button>
        </div>
      </nav>

      {/* ═══ MOBILE MENU ═══ */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#615B00]/98 backdrop-blur-md flex flex-col" onClick={() => setMobileMenuOpen(false)}>
            <div className="flex items-center justify-between px-[6%] h-[68px] border-b-2 border-[#FDEE00]">
              <span className="text-2xl font-black text-white">Be<span className="text-[#FDEE00]">Good</span></span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label={t.nav.closeMenu} className="text-white cursor-pointer">
                <X className="size-7" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {SECTIONS.map((id, i) => (
                <motion.a key={id} href={hrefFor(id)} onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className={`text-3xl font-black uppercase tracking-wide ${activeSection === id ? "text-[#FDEE00]" : "text-white"}`}>
                  {sectionLabel(id, t)}
                </motion.a>
              ))}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                onClick={(e) => e.stopPropagation()}>
                <LangToggle className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/30 text-white text-sm font-black cursor-pointer" />
              </motion.div>
              <motion.a href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="mt-4 bg-[#FDEE00] text-[#615B00] font-black px-8 py-3 rounded-xl text-lg">
                {t.nav.callNow}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ HERO ═══ */}
      <section ref={heroRef} className="relative w-full bg-[#615B00]">
        <div className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center">
          <video ref={heroVideoRef} autoPlay loop muted playsInline preload="auto" onEnded={(e) => { e.currentTarget.currentTime = 0; e.currentTarget.play().catch(() => {}); }}
            className="absolute inset-0 w-full h-full object-cover" src="/videos/hero-facade.mp4" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

          <FloatingParticles />

          <motion.div style={{ opacity: heroOpacity }}
            className="absolute top-1/2 left-[4%] md:left-[6%] -translate-y-1/2 z-10 max-w-5xl text-left px-4">
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] drop-shadow-2xl">
              {t.hero.titleLine1}<br />{t.hero.titleAnd} <span className="text-[#FDEE00]">{t.hero.titleHighlight}</span>
            </motion.h1>
          </motion.div>

          <motion.div style={{ y: heroContentY, opacity: heroOpacity }}
            className="absolute bottom-24 md:bottom-28 left-[6%] md:left-[8%] z-10">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
              <span className="inline-block bg-white text-[#615B00] text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-4">
                {t.hero.badge}
              </span>
            </motion.div>
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible" className="flex gap-2 flex-wrap">
              <MagneticButton href="#kontakt"
                className="bg-[#9D00F2] text-white font-black text-sm px-5 py-2 rounded-lg hover:bg-white hover:text-[#615B00] transition-colors">
                {t.hero.ctaQuote}
              </MagneticButton>
              <MagneticButton href="/galerija"
                className="text-white border border-[#9D00F2] text-sm px-5 py-2 rounded-lg hover:bg-[#9D00F2] transition-colors">
                {t.hero.ctaGallery}
              </MagneticButton>
            </motion.div>
          </motion.div>

          <motion.div style={{ opacity: heroOpacity }} className="absolute bottom-0 left-0 right-0 bg-[#615B00]/60 backdrop-blur-sm border-t border-white/15 flex justify-center items-center gap-8 py-3 px-[6%] flex-wrap z-10">
            {[
              <Shield key="0" className="size-4" />,
              <Hammer key="1" className="size-4" />,
              <Sparkles key="2" className="size-4" />,
              <Clock key="3" className="size-4" />,
            ].map((icon, i) => (
              <span key={i} className="text-white text-sm font-semibold flex items-center gap-2">
                <span className="text-[#FDEE00]">{icon}</span> {t.hero.trust[i]}
              </span>
            ))}
          </motion.div>

          <motion.a href="#sto-radimo" aria-label={t.hero.scrollDown} style={{ opacity: heroOpacity }}
            animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 bottom-20 z-10 text-white hidden sm:block">
            <ChevronRight className="size-6 rotate-90" />
          </motion.a>
        </div>
      </section>

      <WaveDivider from="#615B00" to="#f4f6fa" />

      {/* ═══ ŠTO RADIMO ═══ */}
      <section id="sto-radimo" className="bg-[#f4f6fa] py-24 px-[6%]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <span className="text-[#FDEE00] text-xs font-black tracking-[3px] uppercase block mb-2">{t.services.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#615B00]">
            <AnimatedLetters text={t.services.title} />
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg">{t.services.descPre} <TextHighlight>{t.services.descHighlight}</TextHighlight> {t.services.descPost}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-24">
          {t.services.cards.map((s, i) => (
            <motion.div key={s.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <TiltCard className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-44 w-full">
                  <Image src={SERVICE_PHOTOS[i]} alt={s.title} fill sizes="(max-width: 768px) 100vw, 360px" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#615B00]/60 to-transparent" />
                  <div className="absolute -bottom-6 left-6 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#615B00] to-[#615B00] flex items-center justify-center text-[#FDEE00] shadow-lg">{WHAT_WE_DO_ICONS[i]}</div>
                </div>
                <div className="p-8 pt-10">
                  <h3 className="text-2xl font-black text-[#615B00] mb-3">{s.title}</h3>
                  <ul className="space-y-2">
                    {s.items.map((item, j) => (
                      <motion.li key={item} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: i * 0.15 + j * 0.05 }}
                        className="flex items-center gap-2 text-gray-600 text-sm">
                        <CheckCircle className="size-4 text-[#FDEE00] flex-shrink-0" />{item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Display Cards */}
        <div className="bg-[#615B00] rounded-3xl py-16 px-6 max-w-6xl mx-auto flex flex-col items-center">
          <span className="text-[#FDEE00] text-xs font-black tracking-[3px] uppercase mb-10">{t.services.specializationsKicker}</span>
          <div className="hidden md:block">
            <DisplayCards cards={t.services.displayCards.map((c, i) => ({
              icon: SERVICE_ICONS[i],
              title: c.title,
              description: c.description,
              date: c.date,
              titleClassName: "text-[#FDEE00]",
              className: SERVICE_CARD_STACK_CLASS[i],
            }))} />
          </div>
          <div className="md:hidden grid gap-3 w-full max-w-sm">
            {t.services.displayCards.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#FDEE00]/20 p-1">{SERVICE_ICONS[i]}</span>
                  <p className="text-lg font-medium text-[#FDEE00]">{c.title}</p>
                </div>
                <p className="text-white/80">{c.description}</p>
                <p className="text-white/40 text-sm">{c.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider from="#f4f6fa" to="#615B00" />

      {/* ═══ STATS ═══ */}
      <ParallaxSection speed={0.05} className="bg-[#615B00] py-20 px-[6%]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {t.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <AnimatedCounter end={s.value} suffix={s.suffix} label={s.label} />
            </motion.div>
          ))}
        </div>
      </ParallaxSection>

      <WaveDivider from="#615B00" to="#f4f6fa" />

      {/* ═══ PRIJE / NAKON ═══ */}
      <section className="bg-white py-24 px-[6%]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-10">
          <span className="text-[#FDEE00] text-xs font-black tracking-[3px] uppercase block mb-2">{t.beforeAfter.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#615B00]">
            <AnimatedLetters text={t.beforeAfter.title} />
          </h2>
          <p className="text-gray-500 mt-3 text-lg">{t.beforeAfter.subtitle}</p>
        </motion.div>
        <BeforeAfter t={t} />
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-white py-24 px-[6%] relative overflow-hidden">
        <MorphBlob className="absolute -top-32 -left-32 w-[500px] h-[500px] opacity-20" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-[#FDEE00] text-xs font-black tracking-[3px] uppercase block mb-2">{t.faq.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#615B00]">
            <AnimatedLetters text={t.faq.title} />
          </h2>
          <p className="text-gray-500 mt-3 text-lg">
            {t.faq.subtitlePre}{" "}
            <Link href="/cjenik" className="text-[#9D00F2] font-bold hover:underline">{t.faq.subtitleHighlight}</Link>
            {" "}{t.faq.subtitlePost}
          </p>
        </motion.div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }} />
        <div className="max-w-3xl mx-auto space-y-3">
          {t.faq.items.map((item, i) => (
            <motion.div key={item.q} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#f4f6fa] rounded-xl shadow-sm overflow-hidden border border-black/5">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer group">
                <span className="font-bold text-[#615B00] group-hover:text-[#FDEE00] transition-colors">{item.q}</span>
                <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-[#FDEE00] flex-shrink-0">
                  <ChevronDown className="size-5" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openFaq === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-gray-500 leading-relaxed">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ KONTAKT ═══ */}
      <section id="kontakt" className="bg-gradient-to-br from-[#615B00] to-[#615B00] py-24 px-[6%] text-center relative overflow-hidden"
        onClick={contactRipple.onClick}>
        <contactRipple.Ripples />
        <motion.div className="absolute inset-0 pointer-events-none" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-[#FDEE00]/5 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-[#FDEE00]/5 blur-3xl" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative z-10">
          <span className="text-[#FDEE00] text-xs font-black tracking-[3px] uppercase block mb-3">{t.contact.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            <AnimatedLetters text={t.contact.title} />
          </h2>
          <p className="text-white/60 text-lg mb-4 max-w-lg mx-auto"><StaggerWords text={t.contact.subtitle} /></p>
          <RevealLine className="max-w-xs mx-auto mb-8" />
        </motion.div>

        <div className="flex justify-center gap-4 flex-wrap mb-10 relative z-10">
          {[
            { icon: <Phone className="size-6" />, href: "https://wa.me/385992263774", copyable: true },
            { icon: <MapPin className="size-6" /> },
            { icon: <Clock className="size-6" /> },
          ].map((c, i) => (
            <motion.div key={t.contact.cards[i].label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -6, transition: { duration: 0.3 } }}>
              <GlowCard className="bg-white/[0.08] border border-white/15 rounded-2xl px-8 py-6 flex flex-col items-center gap-2 min-w-[200px] transition-colors backdrop-blur-sm">
                <span className="text-[#FDEE00]">{c.icon}</span>
                <span className="text-white/40 text-xs uppercase tracking-wider font-semibold">{t.contact.cards[i].label}</span>
                {c.href ? (
                  <div className="flex items-center gap-2">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-[#FDEE00] font-black text-xl hover:underline font-[var(--font-numbers)]">{t.contact.cards[i].val}</a>
                    {c.copyable && (
                      <button onClick={(e) => { e.stopPropagation(); copyPhone(); }} aria-label={t.contact.copyAria}
                        className="text-white/40 hover:text-[#FDEE00] transition-colors cursor-pointer p-1">
                        {phoneCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="text-white font-bold text-lg">{t.contact.cards[i].val}</span>
                )}
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <ContactForm form={t.contact.form} />

        <MagneticButton href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer" className="inline-block relative z-10">
          <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            animate={{ boxShadow: ["0 0 0 0 rgba(157,0,242,0.4)", "0 0 0 16px rgba(157,0,242,0)", "0 0 0 0 rgba(157,0,242,0)"] }}
            transition={{ boxShadow: { duration: 2.5, repeat: Infinity } }}
            className="inline-flex items-center gap-2 bg-[#9D00F2] text-white font-black text-xl px-12 py-4 rounded-2xl hover:bg-[#FDEE00] hover:text-[#615B00] shadow-2xl shadow-[#9D00F2]/30">
            <Phone className="size-5" />
            <span className="font-[var(--font-numbers)]">099 2263774</span>
          </motion.span>
        </MagneticButton>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-[#615B00] text-white/30 text-center py-10 text-sm relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#FDEE00]/20 to-transparent" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative z-10">
          <motion.div whileHover={{ scale: 1.08 }} className="inline-block text-2xl font-black text-white mb-3 cursor-default">
            Be<span className="text-[#FDEE00]">Good</span>
          </motion.div>
          <p className="flex items-center justify-center gap-2 flex-wrap">
            <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="inline-block w-2 h-2 rounded-full bg-green-500" />
            <span>{t.footer.availability}</span>
          </p>
          <p className="mt-2">&copy; {new Date().getFullYear()} <span className="text-[#FDEE00] font-bold">BeGood</span> {t.footer.copyright} <span className="font-[var(--font-numbers)]">099 2263774</span></p>
          <p className="mt-1 text-xs">{t.footer.tagline}</p>
          <div className="flex justify-center gap-6 mt-4 flex-wrap">
            {SECTIONS.map((id) => (
              <motion.a key={id} href={hrefFor(id)} whileHover={{ y: -2, color: "#FDEE00" }}
                className="text-white/30 transition-colors text-xs uppercase tracking-wider">
                {sectionLabel(id, t)}
              </motion.a>
            ))}
            <a href="/privatnost" className="text-white/30 hover:text-[#FDEE00] transition-colors text-xs uppercase tracking-wider">
              {t.footer.privacy}
            </a>
            <a href="/impresum" className="text-white/30 hover:text-[#FDEE00] transition-colors text-xs uppercase tracking-wider">
              {t.footer.impressum}
            </a>
          </div>
        </motion.div>
      </footer>

      {/* ═══ STICKY MOBILE CTA ═══ */}
      <AnimatePresence>
        {showStickyCta && (
          <motion.a href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer" initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 28 }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-[55] bg-[#FDEE00] text-[#615B00] font-black text-center py-4 flex items-center justify-center gap-2 shadow-2xl">
            <Phone className="size-5" /> <span className="font-[var(--font-numbers)]">{t.nav.callNow} — 099 2263774</span>
          </motion.a>
        )}
      </AnimatePresence>

      {/* ═══ BACK TO TOP ═══ */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
            whileHover={{ scale: 1.1, rotate: -10 }} whileTap={{ scale: 0.9 }}
            aria-label={t.backToTop}
            className="fixed bottom-6 right-6 z-[55] bg-[#615B00] border-2 border-[#FDEE00] text-[#FDEE00] rounded-full p-3 shadow-xl cursor-pointer md:bottom-6 bottom-20">
            <ArrowUp className="size-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ═══ SHIMMER ANIMATION STYLE ═══ */}
      <style jsx global>{`
        @keyframes shimmer {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
