"use client";

import { motion, useScroll, useSpring, useTransform, useMotionValue, AnimatePresence, useInView } from "framer-motion";
import { Phone, MapPin, Clock, CheckCircle, Hammer, Paintbrush, Grid3x3, ChevronLeft, ChevronRight, ArrowUp, X, Menu, Copy, Check, ChevronDown, Star, Shield, Sparkles, Zap, Users, ThumbsUp } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import DisplayCards from "@/components/ui/display-cards";
import { Button } from "@/components/ui/neon-button";
import TiltCard from "@/components/ui/tilt-card";
import Image from "next/image";
import { useLang, LangToggle, type Dict } from "./i18n";

const SECTIONS = ["sto-radimo", "galerija", "faq", "kontakt"] as const;
const hrefFor = (id: string) => (id === "galerija" ? "/galerija" : `#${id}`);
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
  <Hammer key="fasade" className="size-4 text-[#dc9a5f]" />,
  <Paintbrush key="moleraj" className="size-4 text-[#dc9a5f]" />,
  <Grid3x3 key="keramika" className="size-4 text-[#dc9a5f]" />,
];

const SERVICE_CARD_STACK_CLASS = [
  "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-full before:rounded-xl before:h-full before:content-[''] before:bg-[#181410]/70 hover:before:opacity-0 before:transition-opacity before:duration-700 before:left-0 before:top-0",
  "[grid-area:stack] translate-x-16 translate-y-10 hover:-translate-y-1 before:absolute before:w-full before:rounded-xl before:h-full before:content-[''] before:bg-[#181410]/70 hover:before:opacity-0 before:transition-opacity before:duration-700 before:left-0 before:top-0",
  "[grid-area:stack] translate-x-32 translate-y-20 hover:translate-y-10",
];

const WHY_ICONS = [
  <Zap key="brzina" className="size-8" />,
  <Users key="iskustvo" className="size-8" />,
  <ThumbsUp key="cijena" className="size-8" />,
];

const WHAT_WE_DO_ICONS = [
  <Hammer key="fasade" className="size-7" />,
  <Paintbrush key="moleraj" className="size-7" />,
  <Grid3x3 key="keramika" className="size-7" />,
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
      <span ref={ref} className="text-4xl md:text-5xl font-black text-[#c17a3e] font-[var(--font-numbers)] tabular-nums">
        {count}{suffix}
      </span>
      <p className="text-white/50 text-sm mt-2 font-semibold uppercase tracking-wider">{label}</p>
    </div>
  );
}

/* ─── Animated Letters Component ─── */
function AnimatedLetters({ text, className }: { text: string; className?: string }) {
  return (
    <motion.span variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className={className} aria-label={text}>
      {text.split("").map((ch, i) => (
        <motion.span key={`${ch}-${i}`} variants={letterReveal} transition={{ duration: 0.4, ease: "easeOut" }} className="inline-block" style={{ whiteSpace: ch === " " ? "pre" : undefined }}>
          {ch}
        </motion.span>
      ))}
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
  return <motion.div style={{ x: springX, y: springY }} className="fixed w-5 h-5 rounded-full border-2 border-[#c17a3e] pointer-events-none z-[9998] mix-blend-difference hidden lg:block" />;
}

/* ─── Marquee ─── */
function Marquee({ items }: { items: readonly string[] }) {
  return (
    <div className="bg-[#181410] border-y border-[#c17a3e]/20 py-4 overflow-hidden">
      <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="flex gap-8 whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span key={i} className="text-white/60 text-sm font-bold uppercase tracking-[3px] flex items-center gap-8">
            {item} <span className="text-[#c17a3e]">◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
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
          transition={{ duration: 0.6 }} className="absolute rounded-full bg-[#c17a3e]/30 w-10 h-10 pointer-events-none"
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
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[9999] bg-[#181410] border border-[#c17a3e] text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-2 font-bold text-sm">
          <Check className="size-4 text-[#c17a3e]" /> {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Dot Navigation Sidebar ─── */
function DotNav({ active, t }: { active: string; t: Dict }) {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
      {SECTIONS.filter((id) => id !== "galerija").map((id) => (
        <a key={id} href={hrefFor(id)} aria-label={sectionLabel(id, t)}
          className={`w-2.5 h-2.5 rounded-full border-2 transition-all duration-300 ${active === id ? "bg-[#c17a3e] border-[#c17a3e] scale-125" : "bg-transparent border-white/30 hover:border-[#c17a3e]"}`} />
      ))}
    </div>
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
    <span className={`bg-gradient-to-r from-[#c17a3e] via-[#dc9a5f] to-[#c17a3e] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shimmer_3s_linear_infinite] ${className ?? ""}`}>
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
        <motion.div key={p.id} className="absolute rounded-full bg-[#c17a3e]"
          style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
          animate={{ y: [0, -120, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.delay, ease: "easeInOut" }} />
      ))}
    </div>
  );
}

/* ─── Typewriter Text ─── */
function TypewriterText({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    setIndex(0);
    setDisplayed("");
    setDeleting(false);
  }, [words]);
  useEffect(() => {
    const word = words[index] ?? "";
    const timeout = setTimeout(() => {
      if (!deleting) {
        setDisplayed(word.slice(0, displayed.length + 1));
        if (displayed.length + 1 === word.length) setTimeout(() => setDeleting(true), 1500);
      } else {
        setDisplayed(word.slice(0, displayed.length - 1));
        if (displayed.length === 0) { setDeleting(false); setIndex((i) => (i + 1) % words.length); }
      }
    }, deleting ? 50 : 110);
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, words]);
  return (
    <span className="text-[#c17a3e] inline-flex items-baseline">
      {displayed}
      <motion.span animate={{ opacity: [1, 0] }} transition={{ duration: 0.53, repeat: Infinity }}
        className="inline-block w-[3px] h-[0.85em] bg-[#c17a3e] ml-0.5" />
    </span>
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
        className="h-[2px] bg-gradient-to-r from-transparent via-[#c17a3e] to-transparent origin-center" />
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
        className="absolute left-0 bottom-0 h-[30%] bg-[#c17a3e]/20 -z-10 rounded" />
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
      className={`bg-[#c17a3e]/[0.06] ${className ?? ""}`}
    />
  );
}

/* ─── Scroll-Triggered Progress Bar ─── */
function SectionProgress({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ scaleX }} className="h-[2px] bg-[#c17a3e]/40 origin-left" />
    </div>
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
        <Image src={pair.after} alt={t.beforeAfter.after} fill sizes="(max-width: 768px) 100vw, 448px" className="object-cover pointer-events-none" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={pair.before} alt={t.beforeAfter.before} fill sizes="(max-width: 768px) 100vw, 448px" className="object-cover pointer-events-none" />
        </div>
        <span className="absolute top-3 left-3 bg-[#181410]/80 text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded">{t.beforeAfter.before}</span>
        <span className="absolute top-3 right-3 bg-[#c17a3e] text-[#181410] text-xs font-black uppercase tracking-wider px-3 py-1 rounded">{t.beforeAfter.after}</span>
        <div className="absolute top-0 bottom-0 w-[3px] bg-white shadow-lg pointer-events-none" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center text-[#181410]">
            <ChevronLeft className="size-4 -mr-1" /><ChevronRight className="size-4 -ml-1" />
          </div>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-5">
        {t.beforeAfter.labels.map((label, i) => (
          <button key={label} onClick={() => { setIdx(i); setPos(50); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors cursor-pointer ${i === idx ? "bg-[#c17a3e] text-[#181410]" : "bg-[#181410]/10 text-[#181410]/70 hover:bg-[#181410]/20"}`}>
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
            className="fixed inset-0 z-[9999] bg-[#181410] flex flex-col items-center justify-center">
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}
              className="text-5xl font-black text-white">
              Be<span className="text-[#c17a3e]">Good</span>
            </motion.div>
            <motion.div initial={{ width: 0 }} animate={{ width: 120 }} transition={{ duration: 1, delay: 0.4 }}
              className="h-[3px] bg-[#c17a3e] mt-4 rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── NOISE OVERLAY ─── */}
      <NoiseOverlay />

      {/* ─── CURSOR FOLLOWER ─── */}
      <CursorFollower />

      {/* ─── SCROLL PROGRESS BAR ─── */}
      <motion.div style={{ scaleX: progress }} className="fixed top-0 left-0 right-0 h-[3px] bg-[#c17a3e] origin-left z-[60]" />

      {/* ─── DOT NAV ─── */}
      <DotNav active={activeSection} t={t} />

      {/* ─── TOAST ─── */}
      <Toast message={t.contact.toast} show={phoneCopied} />

      {/* ═══ NAV ═══ */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#181410]/97 backdrop-blur-md border-b-2 border-[#c17a3e] flex items-center justify-between px-[6%] h-[68px]">
        <motion.a href="#" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="text-2xl font-black text-white tracking-tight">
          Be<span className="text-[#c17a3e]">Good</span>
        </motion.a>
        <ul className="hidden md:flex gap-8 list-none">
          {SECTIONS.map((id) => (
            <li key={id} className="relative">
              <a href={hrefFor(id)} className={`text-sm font-semibold uppercase tracking-wide transition-colors hover:text-[#c17a3e] ${activeSection === id ? "text-[#c17a3e]" : "text-white/80"}`}>
                {sectionLabel(id, t)}
              </a>
              {activeSection === id && (
                <motion.div layoutId="nav-underline" className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#c17a3e]" />
              )}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <LangToggle className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/20 text-white/80 text-xs font-black hover:border-[#c17a3e] hover:text-[#c17a3e] transition-colors cursor-pointer" />
          <MagneticButton href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer"
            className="bg-[#c17a3e] text-[#181410] px-4 py-2 rounded-lg font-black text-sm hover:bg-[#dc9a5f] transition-colors whitespace-nowrap inline-flex items-center gap-1.5">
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
            className="fixed inset-0 z-[70] bg-[#181410]/98 backdrop-blur-md flex flex-col" onClick={() => setMobileMenuOpen(false)}>
            <div className="flex items-center justify-between px-[6%] h-[68px] border-b-2 border-[#c17a3e]">
              <span className="text-2xl font-black text-white">Be<span className="text-[#c17a3e]">Good</span></span>
              <button onClick={() => setMobileMenuOpen(false)} aria-label={t.nav.closeMenu} className="text-white cursor-pointer">
                <X className="size-7" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {SECTIONS.map((id, i) => (
                <motion.a key={id} href={hrefFor(id)} onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className={`text-3xl font-black uppercase tracking-wide ${activeSection === id ? "text-[#c17a3e]" : "text-white"}`}>
                  {sectionLabel(id, t)}
                </motion.a>
              ))}
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                onClick={(e) => e.stopPropagation()}>
                <LangToggle className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/30 text-white text-sm font-black cursor-pointer" />
              </motion.div>
              <motion.a href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                className="mt-4 bg-[#c17a3e] text-[#181410] font-black px-8 py-3 rounded-xl text-lg">
                {t.nav.callNow}
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══ HERO ═══ */}
      <section ref={heroRef} className="relative w-full bg-[#0b1620]">
        <div className="relative h-screen min-h-[600px] w-full overflow-hidden flex items-center">
          <video ref={heroVideoRef} autoPlay loop muted playsInline preload="auto" onEnded={(e) => { e.currentTarget.currentTime = 0; e.currentTarget.play().catch(() => {}); }}
            className="absolute inset-0 w-full h-full object-cover" src="/videos/hero-facade.mp4" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1620]/75 via-[#0b1620]/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1620]/50 via-transparent to-transparent" />

          <FloatingParticles />

          <motion.div style={{ x: heroGlowX, y: heroGlowY }}
            className="absolute w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c17a3e]/5 blur-[150px] pointer-events-none" />

          <motion.div style={{ y: heroContentY, opacity: heroOpacity }} className="relative z-10 px-[6%] md:px-[8%] max-w-2xl">
            <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
              <span className="inline-block bg-white text-[#0b1620] text-xs font-black tracking-[2px] uppercase px-3 py-1.5 rounded mb-5">
                {t.hero.badge}
              </span>
            </motion.div>
            <motion.h1 custom={1} variants={fadeUp} initial="hidden" animate="visible"
              className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] mb-5 drop-shadow-2xl">
              {t.hero.titleLine1}<br />{t.hero.titleAnd} <span className="text-[#9fd3e8]">{t.hero.titleHighlight}</span>
            </motion.h1>
            <motion.p custom={2} variants={fadeUp} initial="hidden" animate="visible"
              className="text-white/90 text-lg leading-relaxed mb-3 max-w-lg">
              {t.hero.descPre} <strong className="text-[#9fd3e8]">{t.hero.descStrong}</strong>.
            </motion.p>
            <motion.p custom={2.5} variants={fadeUp} initial="hidden" animate="visible"
              className="text-white/70 text-base mb-8 max-w-lg">
              {t.hero.typewriterPre} <TypewriterText words={t.hero.typewriterWords} /> {t.hero.typewriterPost}
            </motion.p>
            <motion.div custom={3} variants={fadeUp} initial="hidden" animate="visible" className="flex gap-3 flex-wrap">
              <MagneticButton href="#kontakt"
                className="bg-white text-[#0b1620] font-black px-8 py-3 rounded-xl hover:bg-[#9fd3e8] transition-colors">
                {t.hero.ctaQuote}
              </MagneticButton>
              <MagneticButton href="/galerija"
                className="text-white border border-white/50 px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
                {t.hero.ctaGallery}
              </MagneticButton>
            </motion.div>
          </motion.div>

          <motion.div style={{ opacity: heroOpacity }} className="absolute bottom-0 left-0 right-0 bg-[#0b1620]/60 backdrop-blur-sm border-t border-white/15 flex justify-center items-center gap-8 py-3 px-[6%] flex-wrap z-10">
            {[
              <Shield key="0" className="size-4" />,
              <Hammer key="1" className="size-4" />,
              <Sparkles key="2" className="size-4" />,
              <Clock key="3" className="size-4" />,
            ].map((icon, i) => (
              <span key={i} className="text-white text-sm font-semibold flex items-center gap-2">
                <span className="text-[#9fd3e8]">{icon}</span> {t.hero.trust[i]}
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

      {/* ═══ MARQUEE 1 ═══ */}
      <Marquee items={t.marquee} />

      <WaveDivider from="#181410" to="#f4f6fa" />

      {/* ═══ ŠTO RADIMO ═══ */}
      <section id="sto-radimo" className="bg-[#f4f6fa] py-24 px-[6%]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16">
          <span className="text-[#a8632f] text-xs font-black tracking-[3px] uppercase block mb-2">{t.services.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#181410]">
            <AnimatedLetters text={t.services.title} />
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto text-lg">{t.services.descPre} <TextHighlight>{t.services.descHighlight}</TextHighlight> {t.services.descPost}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-24">
          {t.services.cards.map((s, i) => (
            <motion.div key={s.title} custom={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <TiltCard className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="h-1.5 bg-gradient-to-r from-[#4a3627] to-[#c17a3e]" />
                <div className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#181410] to-[#4a3627] flex items-center justify-center text-[#c17a3e] mb-5">{WHAT_WE_DO_ICONS[i]}</div>
                  <h3 className="text-2xl font-black text-[#181410] mb-3">{s.title}</h3>
                  <ul className="space-y-2">
                    {s.items.map((item, j) => (
                      <motion.li key={item} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }} transition={{ delay: i * 0.15 + j * 0.05 }}
                        className="flex items-center gap-2 text-gray-600 text-sm">
                        <CheckCircle className="size-4 text-[#a8632f] flex-shrink-0" />{item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Display Cards */}
        <div className="bg-[#181410] rounded-3xl py-16 px-6 max-w-6xl mx-auto flex flex-col items-center">
          <span className="text-[#c17a3e] text-xs font-black tracking-[3px] uppercase mb-10">{t.services.specializationsKicker}</span>
          <div className="hidden md:block">
            <DisplayCards cards={t.services.displayCards.map((c, i) => ({
              icon: SERVICE_ICONS[i],
              title: c.title,
              description: c.description,
              date: c.date,
              titleClassName: "text-[#c17a3e]",
              className: SERVICE_CARD_STACK_CLASS[i],
            }))} />
          </div>
          <div className="md:hidden grid gap-3 w-full max-w-sm">
            {t.services.displayCards.map((c, i) => (
              <motion.div key={c.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#a8632f]/20 p-1">{SERVICE_ICONS[i]}</span>
                  <p className="text-lg font-medium text-[#c17a3e]">{c.title}</p>
                </div>
                <p className="text-white/80">{c.description}</p>
                <p className="text-white/40 text-sm">{c.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <WaveDivider from="#f4f6fa" to="#181410" />

      {/* ═══ STATS ═══ */}
      <ParallaxSection speed={0.05} className="bg-[#181410] py-20 px-[6%]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {t.stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <AnimatedCounter end={s.value} suffix={s.suffix} label={s.label} />
            </motion.div>
          ))}
        </div>
      </ParallaxSection>

      <WaveDivider from="#181410" to="#f4f6fa" />

      {/* ═══ PROCESS ═══ */}
      <section className="bg-[#f4f6fa] py-24 px-[6%]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-10">
          <span className="text-[#a8632f] text-xs font-black tracking-[3px] uppercase block mb-2">{t.process.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#181410]">
            <AnimatedLetters text={t.process.title} />
          </h2>
        </motion.div>
        <RevealLine className="max-w-xs mx-auto mb-12" />
        <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6 relative">
          <motion.div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-[2px] overflow-hidden">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }}
              className="h-full bg-gradient-to-r from-[#c17a3e]/0 via-[#c17a3e]/40 to-[#c17a3e]/0 origin-left" />
          </motion.div>
          {t.process.steps.map((step, i) => (
            <motion.div key={step.num} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center relative">
              <motion.div whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#181410] to-[#4a3627] flex items-center justify-center mx-auto mb-4 relative z-10">
                <span className="text-[#c17a3e] font-black text-lg font-[var(--font-numbers)]">{step.num}</span>
              </motion.div>
              <h3 className="text-lg font-black text-[#181410] mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ PRIJE / NAKON ═══ */}
      <section className="bg-white py-24 px-[6%]">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-10">
          <span className="text-[#a8632f] text-xs font-black tracking-[3px] uppercase block mb-2">{t.beforeAfter.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#181410]">
            <AnimatedLetters text={t.beforeAfter.title} />
          </h2>
          <p className="text-gray-500 mt-3 text-lg">{t.beforeAfter.subtitle}</p>
        </motion.div>
        <BeforeAfter t={t} />
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section className="bg-[#181410] py-24 px-[6%] relative overflow-hidden">
        <MorphBlob className="absolute -top-20 -right-20 w-[500px] h-[500px] opacity-60" />
        <MorphBlob className="absolute -bottom-20 -left-20 w-[400px] h-[400px] opacity-40" />

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-16 relative z-10">
          <span className="text-[#c17a3e] text-xs font-black tracking-[3px] uppercase block mb-2">{t.why.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-white">
            <AnimatedLetters text={t.why.title} />
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-lg">
            <StaggerWords text={t.why.subtitle} />
          </p>
        </motion.div>

        <RevealLine className="max-w-xs mx-auto mb-12" />

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10">
          {t.why.items.map((item, i) => (
            <motion.div key={item.title} initial={{ opacity: 0, y: 40, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}>
              <GlowCard className="rounded-2xl border border-white/10 p-8 text-center h-full backdrop-blur-sm">
                <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#c17a3e]/20 to-[#c17a3e]/5 flex items-center justify-center mx-auto mb-5 text-[#c17a3e]">
                  {WHY_ICONS[i]}
                </motion.div>
                <h3 className="text-xl font-black text-white mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>

        <SectionProgress className="max-w-6xl mx-auto mt-12" />
      </section>

      {/* ═══ MARQUEE 2 ═══ */}
      <Marquee items={t.marquee} />

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="bg-[#f4f6fa] py-24 px-[6%] relative overflow-hidden">
        <MorphBlob className="absolute top-0 right-0 w-[400px] h-[400px] opacity-30" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="text-center mb-10">
          <span className="text-[#a8632f] text-xs font-black tracking-[3px] uppercase block mb-2">{t.testimonials.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#181410]">
            <AnimatedLetters text={t.testimonials.title} />
          </h2>
        </motion.div>
        <RevealLine className="max-w-xs mx-auto mb-12" />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto relative z-10">
          {t.testimonials.items.map((tItem, i) => (
            <motion.div key={tItem.name} initial={{ opacity: 0, y: 30, rotateX: 15 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.12 }}
              drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.15}
              whileDrag={{ scale: 1.04, zIndex: 20, boxShadow: "0 20px 40px rgba(193,122,62,0.2)" }}
              className="cursor-grab active:cursor-grabbing">
              <TiltCard maxTilt={4} className="bg-white rounded-2xl p-8 shadow-md h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <motion.span key={j} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }} transition={{ delay: i * 0.12 + j * 0.06 }}>
                      <Star className="size-5 fill-[#c17a3e] text-[#c17a3e]" />
                    </motion.span>
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed flex-1 italic">&ldquo;{tItem.text}&rdquo;</p>
                <div className="mt-4 pt-4 border-t border-black/5 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c17a3e] to-[#4a3627] flex items-center justify-center text-white text-xs font-black">{tItem.name[0]}</div>
                  <span className="font-bold text-[#181410]">{tItem.name}</span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ FAQ ═══ */}
      <section id="faq" className="bg-white py-24 px-[6%] relative overflow-hidden">
        <MorphBlob className="absolute -top-32 -left-32 w-[500px] h-[500px] opacity-20" />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-[#a8632f] text-xs font-black tracking-[3px] uppercase block mb-2">{t.faq.kicker}</span>
          <h2 className="text-4xl md:text-5xl font-black text-[#181410]">
            <AnimatedLetters text={t.faq.title} />
          </h2>
          <p className="text-gray-500 mt-3 text-lg">{t.faq.subtitlePre} <TextHighlight>{t.faq.subtitleHighlight}</TextHighlight> {t.faq.subtitlePost}</p>
        </motion.div>
        <div className="max-w-3xl mx-auto space-y-3">
          {t.faq.items.map((item, i) => (
            <motion.div key={item.q} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#f4f6fa] rounded-xl shadow-sm overflow-hidden border border-black/5">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer group">
                <span className="font-bold text-[#181410] group-hover:text-[#c17a3e] transition-colors">{item.q}</span>
                <motion.span animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="text-[#c17a3e] flex-shrink-0">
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
      <section id="kontakt" className="bg-gradient-to-br from-[#181410] to-[#4a3627] py-24 px-[6%] text-center relative overflow-hidden"
        onClick={contactRipple.onClick}>
        <contactRipple.Ripples />
        <motion.div className="absolute inset-0 pointer-events-none" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-[#c17a3e]/5 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-60 h-60 rounded-full bg-[#c17a3e]/5 blur-3xl" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative z-10">
          <span className="text-[#c17a3e] text-xs font-black tracking-[3px] uppercase block mb-3">{t.contact.kicker}</span>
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
                <span className="text-[#c17a3e]">{c.icon}</span>
                <span className="text-white/40 text-xs uppercase tracking-wider font-semibold">{t.contact.cards[i].label}</span>
                {c.href ? (
                  <div className="flex items-center gap-2">
                    <a href={c.href} target="_blank" rel="noopener noreferrer" className="text-[#c17a3e] font-black text-xl hover:underline font-[var(--font-numbers)]">{t.contact.cards[i].val}</a>
                    {c.copyable && (
                      <button onClick={(e) => { e.stopPropagation(); copyPhone(); }} aria-label={t.contact.copyAria}
                        className="text-white/40 hover:text-[#c17a3e] transition-colors cursor-pointer p-1">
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

        <MagneticButton href="https://wa.me/385992263774" target="_blank" rel="noopener noreferrer" className="inline-block relative z-10">
          <motion.span whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            animate={{ boxShadow: ["0 0 0 0 rgba(193,122,62,0.4)", "0 0 0 16px rgba(193,122,62,0)", "0 0 0 0 rgba(193,122,62,0)"] }}
            transition={{ boxShadow: { duration: 2.5, repeat: Infinity } }}
            className="inline-flex items-center gap-2 bg-[#c17a3e] text-[#181410] font-black text-xl px-12 py-4 rounded-2xl hover:bg-[#dc9a5f] shadow-2xl shadow-[#c17a3e]/30">
            <Phone className="size-5" />
            <span className="font-[var(--font-numbers)]">099 2263774</span>
          </motion.span>
        </MagneticButton>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-[#0c0a08] text-white/30 text-center py-10 text-sm relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-[#c17a3e]/20 to-transparent" />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative z-10">
          <motion.div whileHover={{ scale: 1.08 }} className="inline-block text-2xl font-black text-white mb-3 cursor-default">
            Be<span className="text-[#c17a3e]">Good</span>
          </motion.div>
          <p className="flex items-center justify-center gap-2 flex-wrap">
            <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="inline-block w-2 h-2 rounded-full bg-green-500" />
            <span>{t.footer.availability}</span>
          </p>
          <p className="mt-2">&copy; 2025 <span className="text-[#c17a3e] font-bold">BeGood</span> {t.footer.copyright} <span className="font-[var(--font-numbers)]">099 2263774</span></p>
          <p className="mt-1 text-xs">{t.footer.tagline}</p>
          <div className="flex justify-center gap-6 mt-4 flex-wrap">
            {SECTIONS.map((id) => (
              <motion.a key={id} href={hrefFor(id)} whileHover={{ y: -2, color: "#c17a3e" }}
                className="text-white/30 transition-colors text-xs uppercase tracking-wider">
                {sectionLabel(id, t)}
              </motion.a>
            ))}
            <a href="/privatnost" className="text-white/30 hover:text-[#c17a3e] transition-colors text-xs uppercase tracking-wider">
              {t.footer.privacy}
            </a>
            <a href="/impresum" className="text-white/30 hover:text-[#c17a3e] transition-colors text-xs uppercase tracking-wider">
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
            className="md:hidden fixed bottom-0 left-0 right-0 z-[55] bg-[#c17a3e] text-[#181410] font-black text-center py-4 flex items-center justify-center gap-2 shadow-2xl">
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
            className="fixed bottom-6 right-6 z-[55] bg-[#181410] border-2 border-[#c17a3e] text-[#c17a3e] rounded-full p-3 shadow-xl cursor-pointer md:bottom-6 bottom-20">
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
