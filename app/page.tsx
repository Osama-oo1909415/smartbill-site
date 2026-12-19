"use client";

import Link from "./internal-link";
import { trackEvent } from "./analytics";
import { SitePage } from "./site-chrome";
import { useSitePreferences } from "./site-preferences";
import { WaitlistForm } from "./waitlist-form";
import { LandingTitle, ProductPreview, ScrollJourney, PhotoReveal, SectionReveal, ReadingHeading } from "./components/landing-motion";
import "./landing.css";

const copy = {
  en: {
    eyebrow: "A little order for everyday money.",
    headline: ["Life adds up.", "Make sense", "of it."],
    lead: "The coffee. The groceries. The things you forgot you bought. Turn your receipts into a clearer picture with SmartBill.",
    cta: "Join the waitlist", secondary: "Take a closer look", availability: "Coming soon for your everyday spending.",
    imageCaption: "A look inside SmartBill", imageNote: "Illustrative app preview · Sample amounts",
    strip: ["Capture your receipts", "Check every detail", "See where it goes"],
    howLabel: "LESS ADMIN. MORE LIFE.", howTitle: "Keep the receipt.\nLose the busywork.",
    howIntro: "A small habit that makes your money easier to follow.",
    steps: [
      ["Capture it.", "Take a photo. SmartBill reads the merchant, date, amount, and items from your receipt."],
      ["Give it a once-over.", "Check the extracted details, make an edit if needed, and save when you’re happy."],
      ["See the bigger picture.", "Find your spending in one place, organised into categories and reports you can actually use."],
    ],
    featuresLabel: "MADE FOR THE EVERYDAY", featuresTitle: "Your money.\nWith a bit more context.",
    features: [
      ["Find your spending patterns.", "See how the small purchases add up across categories and over time."],
      ["Keep the details together.", "Receipts and reviewed transactions give your spending a paper trail."],
      ["Feel at home in either language.", "Arabic and English, thoughtfully arranged for the way you read."],
    ],
    privacyLabel: "PERSONAL MEANS PERSONAL", privacyTitle: "Your finances don’t need an audience.",
    privacyText: "Receipt processing happens on your device. Your local records are encrypted, and cloud backup stays off until you turn it on.",
    privacyLink: "Read how your data is handled", privacyNotes: ["Processed on your device", "Reviewed by you", "Sync is your choice"],
    faqLabel: "GOOD TO KNOW", faqs: [
      ["Can I download SmartBill today?", "Not yet. SmartBill is in early access and isn’t available in app stores. Join the waitlist for launch updates."],
      ["Do I check a receipt before it’s saved?", "Yes. Extracted details become an editable draft. You review and confirm before saving the transaction."],
      ["Does everything stay on my phone?", "Receipt processing and encrypted local records stay on your device until you turn on backup. The account you sign in with, voice input when your phone has no on-device Arabic, and Gmail import use separate services. Our privacy policy explains the details."],
    ],
    waitLabel: "LET’S MAKE ROOM FOR CLARITY", waitTitle: "A fresh start for\nyour receipts.", waitText: "Be among the first to try SmartBill. Leave your email and we’ll let you know when it’s ready.",
  },
  ar: {
    eyebrow: "ترتيب بسيط لمصروفات كل يوم.",
    headline: ["تفاصيل يومك", "تتجمع.", "افهمها."],
    lead: "القهوة، والمقاضي، والأشياء التي نسيت أنك اشتريتها. حوّل فواتيرك إلى صورة أوضح مع SmartBill.",
    cta: "انضم لقائمة الانتظار", secondary: "تعرّف عليه أكثر", availability: "قريباً، لمتابعة مصروفاتك اليومية.",
    imageCaption: "نظرة داخل SmartBill", imageNote: "معاينة توضيحية للتطبيق · مبالغ تجريبية",
    strip: ["صوّر فواتيرك", "راجع التفاصيل", "اعرف أين تصرف"],
    howLabel: "وقت أقل للترتيب. وقت أكثر لحياتك.", howTitle: "احتفظ بالفاتورة.\nواترك عناء إدخالها.",
    howIntro: "عادة صغيرة تجعل متابعة أموالك أسهل.",
    steps: [
      ["صوّرها.", "التقط صورة. يقرأ SmartBill المتجر والتاريخ والمبلغ والبنود من فاتورتك."],
      ["راجعها على راحتك.", "تأكد من التفاصيل المستخرجة، وعدّل ما تحتاجه، ثم احفظ عندما تكون جاهزاً."],
      ["شاهد الصورة الكاملة.", "مصروفاتك في مكان واحد، مرتّبة في فئات وتقارير تساعدك على فهمها."],
    ],
    featuresLabel: "لتفاصيل الحياة اليومية", featuresTitle: "أموالك.\nبصورة أوضح.",
    features: [
      ["تعرّف على نمط إنفاقك.", "شاهد كيف تتجمع المشتريات الصغيرة عبر الفئات ومع مرور الوقت."],
      ["اجمع التفاصيل في مكانها.", "فواتيرك ومعاملاتك المراجعة تحفظ لك تفاصيل ما أنفقته."],
      ["بلغتك، كما تحب.", "العربية والإنجليزية، بتصميم يراعي اتجاه قراءتك."],
    ],
    privacyLabel: "لأنها أمورك الشخصية", privacyTitle: "أموالك لا تحتاج إلى جمهور.",
    privacyText: "تُعالج الفواتير على جهازك. سجلاتك المحلية مشفّرة، والنسخ الاحتياطي السحابي متوقف حتى تفعّله.",
    privacyLink: "اعرف كيف نتعامل مع بياناتك", privacyNotes: ["المعالجة على جهازك", "المراجعة بيدك", "المزامنة باختيارك"],
    faqLabel: "قبل أن تبدأ", faqs: [
      ["هل يمكنني تحميل SmartBill الآن؟", "ليس بعد. SmartBill في مرحلة الوصول المبكر ولم يُطرح في المتاجر. انضم لقائمة الانتظار لتصلك أخبار الإطلاق."],
      ["هل أراجع الفاتورة قبل حفظها؟", "نعم. تظهر التفاصيل المستخرجة كمسودة قابلة للتعديل. تراجعها وتؤكدها قبل حفظ المعاملة."],
      ["هل يبقى كل شيء على هاتفي؟", "تبقى معالجة الفواتير والسجلات المحلية المشفّرة على جهازك حتى تفعّل النسخ الاحتياطي. أما الحساب المطلوب لتسجيل الدخول، والإدخال الصوتي عندما لا يدعم هاتفك العربية محلياً، واستيراد Gmail فتستخدم خدمات منفصلة. تجد التفاصيل في سياسة الخصوصية."],
    ],
    waitLabel: "مساحة أكبر للوضوح", waitTitle: "بداية جديدة\nلفواتيرك.", waitText: "كن من أوائل من يجرّبون SmartBill. اترك بريدك وسنخبرك عندما يصبح جاهزاً.",
  },
};

export default function Home() {
  const { lang } = useSitePreferences();
  const t = copy[lang];
  const arrow = lang === "ar" ? "←" : "→";
  return (
    <SitePage className="landing">
      <section className="landing-hero">
        <div className="landing-shell landing-hero-grid">
          <div className="landing-intro">
            <p className="landing-eyebrow">{t.eyebrow}</p>
            <LandingTitle lines={t.headline} />
            <p className="landing-lead">{t.lead}</p>
            {/* The email field sits in the hero: on a phone the bottom form was ~11,000 px down (audit T11). */}
            <div className="landing-hero-form"><WaitlistForm compact /></div>
            <div className="landing-actions"><Link className="landing-underlink" href="/#how" onClick={() => trackEvent("hero_cta_click", { locale: lang, target: "how" })}>{t.secondary}</Link></div>
            <p className="landing-availability">{t.availability}</p>
          </div>
          <ProductPreview lang={lang} caption={t.imageCaption} note={t.imageNote} />
        </div>
        <div className="landing-strip landing-shell">{t.strip.map((item, i) => <span key={item}><b aria-hidden="true">0{i + 1}</b>{item}<span aria-hidden="true">{i < 2 ? arrow : "✓"}</span></span>)}</div>
      </section>
      <ScrollJourney lang={lang} label={t.howLabel} title={t.howTitle} intro={t.howIntro} steps={t.steps} />
      <section className="landing-features landing-shell" id="features">
        <PhotoReveal lang={lang} />
        <SectionReveal className="landing-feature-copy"><p className="landing-label">{t.featuresLabel}</p><h2>{t.featuresTitle}</h2>{t.features.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</SectionReveal>
      </section>
      <section className="landing-privacy landing-shell landing-section" id="privacy">
        <p className="landing-label">{t.privacyLabel}</p><div className="landing-privacy-grid"><ReadingHeading text={t.privacyTitle} /><div><p>{t.privacyText}</p><Link className="landing-underlink" href="/privacy-policy">{t.privacyLink} <span aria-hidden="true">{arrow}</span></Link></div></div>
        <div className="landing-privacy-notes">{t.privacyNotes.map(note => <span key={note}><span aria-hidden="true">✓</span>{note}</span>)}</div>
      </section>
      <section className="landing-faq landing-shell"><p className="landing-label">{t.faqLabel}</p><div>{t.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div></section>
      <section className="landing-waitlist" id="waitlist"><div className="landing-shell landing-waitlist-grid"><SectionReveal><p className="landing-label">{t.waitLabel}</p><h2>{t.waitTitle}</h2></SectionReveal><div><p>{t.waitText}</p><WaitlistForm /></div></div></section>
    </SitePage>
  );
}
