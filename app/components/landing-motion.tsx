"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function LandingTitle({ lines }: { lines: string[] }) {
  return <h1 className="kinetic-title">{lines.map((line, index) => <span className="kinetic-line" key={line}><span className={index === lines.length - 1 ? "landing-emphasis" : undefined} style={{ animationDelay: `${index * 130 + 100}ms` }}>{line}</span></span>)}</h1>;
}

export function ProductPreview({ lang, caption, note }: { lang: "ar" | "en"; caption: string; note: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 130, damping: 22 });
  const rotateX = useSpring(pointerY, { stiffness: 130, damping: 22 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 65]);
  const rotate = useTransform(scrollYProgress, [0, 1], [lang === "ar" ? -5 : 5, 0]);
  function move(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - box.left) / box.width - 0.5) * 10);
    pointerY.set(((event.clientY - box.top) / box.height - 0.5) * -8);
  }
  return <motion.figure ref={ref} className="landing-product kinetic-product" onPointerMove={move} onPointerLeave={() => { pointerX.set(0); pointerY.set(0); }} style={reduced ? undefined : { rotateX, rotateY }}>
    <figcaption><span>{caption}</span><span aria-hidden="true">↗</span></figcaption>
    <div className="landing-product-image"><div className="hero-photo-tile" aria-hidden="true"><img src="/images/single-receipt-cobalt.png" alt="" width="1448" height="1086" /></div><motion.img className="hero-phone" style={reduced ? undefined : { y, rotate }} src={lang === "ar" ? "/images/hero-app-ar.png" : "/smartbill-app-screen-nav-v2-en.png"} alt={caption} width="942" height="1670" fetchPriority="high" /><span className="hero-image-label">{lang === "ar" ? "من تفاصيل يومك، إلى صورة أوضح." : "Everyday details. A clearer picture."}</span></div>
    <p>{note}</p>
  </motion.figure>;
}

export function ScrollJourney({ lang, label, title, intro, steps }: { lang: "ar" | "en"; label: string; title: string; intro: string; steps: string[][] }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 30%", "end 85%"] });
  useMotionValueEvent(scrollYProgress, "change", value => {
    if (!reduced && window.matchMedia("(min-width: 768px)").matches) setActive(Math.min(2, Math.floor(value * 3)));
  });
  const words = lang === "ar" ? ["صوّر.", "راجع.", "افهم."] : ["Capture.", "Review.", "Understand."];
  return <section ref={ref} className="scroll-journey landing-shell" id="how" data-reduced={reduced ? "true" : "false"}>
    <div className="journey-stage">
      <p className="landing-label">{label}</p><h2>{title}</h2><p className="journey-intro">{intro}</p>
      <div className="journey-art" aria-hidden="true" data-step={active}>
        <div className={`story-panel story-capture ${active === 0 ? "is-active" : ""}`}><img src="/images/single-receipt-cobalt.png" alt="" width="1448" height="1086" loading="lazy" /><span className="capture-sweep" /><span className="story-panel-word">{words[0]}</span></div>
        <div className={`story-panel story-review ${active === 1 ? "is-active" : ""}`}><div className="story-panel-heading"><span>{lang === "ar" ? "التفاصيل أمامك." : "The details, in front of you."}</span><b>02</b></div><div className="source-crop review-crop"><img src="/images/review-device-source.png" alt="" width="1440" height="3088" loading="lazy" /></div><div className="story-panel-bottom"><span>{lang === "ar" ? "المتجر، التاريخ، المبلغ." : "Merchant, date, amount."}</span><strong>{words[1]}</strong></div></div>
        <div className={`story-panel story-report ${active === 2 ? "is-active" : ""}`}><div className="story-panel-heading"><span>{lang === "ar" ? "كل فئة لها مكان." : "Every category has its place."}</span><b>03</b></div><div className="source-crop report-crop"><img src="/images/reports-device-source.png" alt="" width="1440" height="3088" loading="lazy" /></div><div className="story-report-note">{lang === "ar" ? "تابع إنفاقك مقارنةً بميزانيتك." : "Follow your spending against your budget."}</div><div className="story-panel-bottom"><span>{lang === "ar" ? "من تقرير التطبيق" : "From the app’s reports"}</span><strong>{words[2]}</strong></div></div>
      </div>
      <p className="journey-caption">{lang === "ar" ? "مشهد توضيحي ولقطات فعلية بالإنجليزية من نسخة اختبار؛ لا تمثّل معاملة واحدة." : "Editorial scene and actual English test-build captures; not a single transaction."}</p>
      <div className="journey-controls" role="group" aria-label={lang === "ar" ? "استكشف خطوات SmartBill" : "Explore the SmartBill steps"}>{words.map((word, index) => <button key={word} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{word}</button>)}</div>
      <div className="journey-progress" aria-hidden="true"><motion.span style={reduced ? { scaleX: 1 } : { scaleX: scrollYProgress }} /></div>
    </div>
    <div className="journey-chapters">{steps.map(([heading, text], index) => <article key={heading} className={`journey-chapter ${index === active ? "is-active" : ""}`}>
      <span className="journey-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p>{text}</p><span className="journey-chapter-rule" aria-hidden="true" />
    </article>)}</div>
  </section>;
}

export function PhotoReveal({ lang }: { lang: "ar" | "en" }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return <div ref={ref} className="landing-life-image kinetic-photo"><motion.img style={reduced ? undefined : { y, scale: 1.16 }} src="/images/single-receipt-cobalt.png" alt={lang === "ar" ? "فاتورة واحدة بجانب قهوة على سطح أزرق" : "A single receipt beside an espresso on a cobalt surface"} width="1448" height="1086" loading="lazy" /></div>;
}

export function SectionReveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : { y: [35, 0], opacity: [0.35, 1] }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: .85, ease: EASE }}>{children}</motion.div>;
}

function ReadingWord({ children, progress, start, end, reduced }: { children: string; progress: MotionValue<number>; start: number; end: number; reduced: boolean }) {
  const opacity = useTransform(progress, [start, end], [0.28, 1]);
  return <motion.span style={reduced ? undefined : { opacity }}>{children}{" "}</motion.span>;
}

export function ReadingHeading({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return <h2 ref={ref} className="reading-heading">{words.map((word, index) => <ReadingWord key={`${word}-${index}`} progress={scrollYProgress} start={index / words.length} end={(index + 1) / words.length} reduced={Boolean(reduced)}>{word}</ReadingWord>)}</h2>;
}
