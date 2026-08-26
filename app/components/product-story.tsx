"use client";

import { motion, useReducedMotion } from "motion/react";
import { InteractiveCard, StaggerChildren } from "./motion-primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

type StoryStep = {
  n: string;
  title: string;
  text: string;
};

type StoryFeature = {
  title: string;
  text: string;
};

export type ProductStoryCopy = {
  receipt: StoryStep;
  facts: StoryStep;
  insight: StoryStep;
  assistant: StoryFeature;
  privacy: StoryFeature;
  month: string;
  category: string;
};

type ProductStoryProps = {
  lang: "ar" | "en";
  copy: ProductStoryCopy;
};

function ReceiptVisual({ lang }: { lang: "ar" | "en" }) {
  const reducedMotion = useReducedMotion() ?? false;
  const scanVariants = {
    hidden: { opacity: 1, y: -76 },
    visible: { opacity: 0, y: 76, transition: reducedMotion ? { duration: 0 } : { duration: 0.54, ease: EASE } },
  } as const;

  return (
    <div className="evidence-visual evidence-receipt-visual" role="img" aria-label={lang === "ar" ? "إيصال مالي قبل الاستخراج المحلي" : "Financial receipt before local extraction"}>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 240 238" className="evidence-receipt-svg">
        <path d="M64 17h112v193l-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8-11-8-11 8V17Z" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="2" />
        <path d="M86 45h68M86 61h48M86 84h69M86 99h52M86 124h69M86 139h42" stroke="var(--muted)" strokeWidth="5" strokeLinecap="round" />
        <path d="M86 169h36" stroke="var(--primary)" strokeWidth="7" strokeLinecap="round" />
        <text x="154" y="174" textAnchor="end" fill="var(--primary)" fontSize="18" fontWeight="700" direction="ltr">268.80</text>
        <path d="M47 32h19M174 32h19M47 206h19M174 206h19" stroke="var(--mint)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span className="evidence-visual-caption">{lang === "ar" ? "الدليل الأصلي" : "Original evidence"}</span>
      <motion.span aria-hidden="true" className="evidence-scan-beam" variants={scanVariants} />
    </div>
  );
}

function InsightVisual({ lang }: { lang: "ar" | "en" }) {
  return (
    <div className="evidence-insight-visual" role="img" aria-label={lang === "ar" ? "رسم مبسط يحول المعاملة المراجعة إلى رؤية للميزانية" : "Simple chart showing a reviewed transaction becoming a budget insight"}>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 480 190" className="evidence-insight-svg">
        <path d="M42 150h396M42 150V26" stroke="var(--line-strong)" strokeWidth="2" />
        <path d="M64 125 154 108 244 118 334 67 420 44" fill="none" stroke="var(--primary)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="64" cy="125" r="6" fill="var(--surface)" stroke="var(--primary)" strokeWidth="4" />
        <circle cx="154" cy="108" r="6" fill="var(--surface)" stroke="var(--primary)" strokeWidth="4" />
        <circle cx="244" cy="118" r="6" fill="var(--surface)" stroke="var(--primary)" strokeWidth="4" />
        <circle cx="334" cy="67" r="6" fill="var(--surface)" stroke="var(--primary)" strokeWidth="4" />
        <circle cx="420" cy="44" r="7" fill="var(--mint)" stroke="var(--deep)" strokeWidth="3" />
        <path d="M64 150v-9M154 150v-9M244 150v-9M334 150v-9M420 150v-9" stroke="var(--line-strong)" strokeWidth="2" />
      </svg>
      <span className="evidence-insight-callout">{lang === "ar" ? "رؤية للميزانية" : "Budget insight"}</span>
    </div>
  );
}

function PrivacyStatus({ lang }: { lang: "ar" | "en" }) {
  return (
    <div className="evidence-privacy-visual" role="img" aria-label={lang === "ar" ? "المعالجة محلية على جهازك" : "Processing remains local on your device"}>
      <svg aria-hidden="true" focusable="false" viewBox="0 0 170 170" className="evidence-privacy-svg">
        <circle cx="85" cy="85" r="67" fill="none" stroke="var(--primary)" strokeOpacity=".18" strokeWidth="1.5" />
        <circle cx="85" cy="85" r="51" fill="var(--deep)" stroke="var(--mint)" strokeOpacity=".55" strokeWidth="2" />
        <path d="M69 80V68c0-9 7-16 16-16s16 7 16 16v12" fill="none" stroke="var(--mint)" strokeWidth="6" strokeLinecap="round" />
        <rect x="59" y="77" width="52" height="42" rx="10" fill="var(--surface)" stroke="var(--mint)" strokeWidth="3" />
        <circle cx="85" cy="97" r="5" fill="var(--primary)" />
        <path d="M85 102v8" stroke="var(--primary)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="85" cy="18" r="5" fill="var(--mint)" />
        <circle cx="18" cy="85" r="5" fill="var(--mint)" />
        <circle cx="152" cy="85" r="5" fill="var(--mint)" />
      </svg>
      <div className="evidence-privacy-copy"><b>{lang === "ar" ? "على جهازك" : "On your device"}</b><span>{lang === "ar" ? "محلي أولاً" : "Local-first"}</span></div>
    </div>
  );
}

function FactRow({ label, value, index, reducedMotion }: { label: string; value: string; index: number; reducedMotion: boolean }) {
  const factVariants = {
    hidden: { opacity: 1, y: 8 },
    visible: { opacity: 1, y: 0, transition: reducedMotion ? { duration: 0 } : { duration: 0.5, delay: 0.48 + index * 0.08, ease: EASE } },
  } as const;

  return (
    <motion.div
      className="evidence-fact-row"
      variants={factVariants}
    >
      <dt>{label}</dt>
      <dd dir="auto">{value}</dd>
    </motion.div>
  );
}

export function ProductStory({ lang, copy }: ProductStoryProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const labels = lang === "ar"
    ? { merchant: "المتجر", total: "الإجمالي", date: "التاريخ", category: "الفئة", extracted: "حقول مستخرجة للمراجعة", example: "بيانات توضيحية وليست بيانات مستخدم موثقة", question: "سؤال طبيعي", answer: "إجابة مرتبطة بسجلاتك", local: "المعالجة محلية", reviewed: "المعلومة المراجعة", assistantQuestion: "أين زاد إنفاقي؟", assistantAnswer: "المطاعم أعلى بـ 12%" }
    : { merchant: "Merchant", total: "Total", date: "Date", category: "Category", extracted: "Extracted fields for review", example: "Illustrative sample data, not verified user data", question: "Natural-language question", answer: "Answer grounded in your records", local: "Processing stays local", reviewed: "Reviewed information", assistantQuestion: "Where did I spend more?", assistantAnswer: "Dining is up 12%" };

  return (
    <StaggerChildren className="evidence-desk">
      <InteractiveCard className="evidence-card evidence-receipt-card">
        <div className="evidence-card-meta"><b>{copy.receipt.n}</b><span>{lang === "ar" ? "الدليل الأصلي" : "Original evidence"}</span></div>
        <ReceiptVisual lang={lang} />
        <h3>{copy.receipt.title}</h3>
        <p>{copy.receipt.text}</p>
      </InteractiveCard>

      <InteractiveCard className="evidence-card evidence-facts-card">
        <div className="evidence-card-meta"><b>{copy.facts.n}</b><span>{labels.extracted}</span></div>
        <p className="evidence-example-note">{labels.example}</p>
        <div className="evidence-facts-heading"><span className="evidence-step-mark" aria-hidden="true">✓</span><div><h3>{copy.facts.title}</h3><p>{copy.facts.text}</p></div></div>
        <dl className="evidence-facts-list">
          <FactRow label={labels.merchant} value={lang === "ar" ? "مكتبة جرير" : "Jarir Bookstore"} index={0} reducedMotion={reducedMotion} />
          <FactRow label={labels.total} value="268.80" index={1} reducedMotion={reducedMotion} />
          <FactRow label={labels.date} value={copy.month} index={2} reducedMotion={reducedMotion} />
          <FactRow label={labels.category} value={copy.category} index={3} reducedMotion={reducedMotion} />
        </dl>
        <p className="evidence-review-note">{lang === "ar" ? "كل حقل يبقى قابلاً للتعديل قبل الحفظ." : "Every field stays editable before saving."}</p>
      </InteractiveCard>

      <InteractiveCard className="evidence-card evidence-insight-card">
        <div className="evidence-card-meta"><b>{copy.insight.n}</b><span>{labels.reviewed}</span></div>
        <div className="evidence-insight-heading"><div><h3>{copy.insight.title}</h3><p>{copy.insight.text}</p></div><span className="evidence-insight-token">{lang === "ar" ? "واضح" : "Clear"}</span></div>
        <InsightVisual lang={lang} />
      </InteractiveCard>

      <InteractiveCard className="evidence-card evidence-assistant-card">
        <div className="evidence-card-meta"><b>04</b><span>{labels.question}</span></div>
        <div className="evidence-assistant-heading"><div className="evidence-assistant-orb" aria-hidden="true"><i /><i /><i /></div><div><h3>{copy.assistant.title}</h3><p>{copy.assistant.text}</p></div></div>
        <div className="evidence-chat"><p className="evidence-question"><span>{labels.question}</span>{labels.assistantQuestion}</p><p className="evidence-answer"><span>{labels.answer}</span>{labels.assistantAnswer}</p></div>
      </InteractiveCard>

      <InteractiveCard className="evidence-card evidence-privacy-card">
        <div className="evidence-card-meta"><b>05</b><span>{labels.local}</span></div>
        <div className="evidence-privacy-heading"><div><h3>{copy.privacy.title}</h3><p>{copy.privacy.text}</p></div><span className="evidence-status-dot" aria-hidden="true" /></div>
        <PrivacyStatus lang={lang} />
      </InteractiveCard>
    </StaggerChildren>
  );
}
