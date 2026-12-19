import FaqPage from "../../faq/page";
import { localizedMetadata, isSiteLanguage } from "../../locale";
import { JsonLd } from "../../structured-data";

// Must match the answers in app/faq/page.tsx (that file is a client module, so it cannot be imported here).
const faqSchema = {
  ar: [
    ["هل التطبيق متاح الآن؟", "ليس بعد. SmartBill في مرحلة الوصول المبكر ويمكنك تسجيل اهتمامك لتصلك دعوة عند بدء التجربة."],
    ["هل يحتاج المسح إلى حساب؟", "نعم حالياً. يطلب التطبيق إنشاء حساب قبل البدء. ومع ذلك تبقى سجلاتك على هاتفك حتى تفعّل النسخ الاحتياطي، والقراءة تتم على الجهاز."],
    ["هل تُرفع صور الفواتير إلى السحابة؟", "لا تُرفع الصور من أجل OCR؛ القراءة تتم على الجهاز. النسخ الاحتياطي لصور الإيصالات إعداد مستقل، متوقف حتى تفعّله."],
    ["هل يرسل المساعد بياناتي إلى روبوت محادثة عام؟", "لا. تُحسب الأرقام محلياً من سجلاتك ويعيد النموذج المحلي صياغة حقائق محدودة ومحسوبة."],
    ["هل يحفظ SmartBill المعاملة تلقائياً؟", "لا. تظهر كل نتيجة استخراج كمسودة حتى تراجع المتجر والمبلغ والتاريخ والبنود قبل الحفظ."],
    ["ماذا يحدث عند تفعيل المزامنة؟", "النسخ الاحتياطي متوقف حتى تختاره. عند تفعيله تُنسخ سجلاتك إلى حسابك الخاص عبر اتصال مشفّر وتُحفظ مشفّرة لدى مزوّد الخدمة، لتستخدم أكثر من جهاز وتستعيدها إذا فقدت هاتفك. هذه النسخة ليست مشفّرة من طرف إلى طرف. يمكنك إيقاف المزامنة أو حذف الحساب من التطبيق."],
    ["هل يدعم العربية والإنجليزية؟", "نعم. الموقع والتطبيق مصممان للعربية RTL والإنجليزية مع أرقام وتخطيطات تراعي اتجاه اللغة."],
    ["هل يقدم SmartBill استشارة مالية؟", "لا. التقارير والتوقعات لأغراض معلوماتية وقد تتأثر بنقص السجلات وليست استشارة استثمارية أو ضريبية أو قانونية."],
  ],
  en: [
    ["Is the app available now?", "Not yet. SmartBill is in early access. Join the waitlist to be notified when testing opens."],
    ["Does scanning require an account?", "Yes, for now. The app asks you to create an account before you start. Reading still happens on the device, and your records stay on your phone until you turn on backup."],
    ["Are receipt images uploaded to the cloud?", "Images are not uploaded for OCR; recognition runs on device. Receipt-image backup is a separate setting, off until you turn it on."],
    ["Does the assistant send my data to a general chatbot?", "No. Figures are computed locally from your records, and the local model only rephrases bounded, computed facts."],
    ["Does SmartBill save transactions automatically?", "No. Every extraction result appears as a draft so you can review the merchant, amount, date, and items before saving."],
    ["What happens when sync is enabled?", "Backup is off until you choose it. When it is on, your records are copied to your private account over an encrypted connection and stored encrypted by our infrastructure provider, so you can use more than one device and recover after losing a phone. This copy is not end-to-end encrypted. You can turn sync off or delete the account in the app."],
    ["Does it support Arabic and English?", "Yes. The site and app are designed for Arabic RTL and English, including direction-aware numbers and layouts."],
    ["Is SmartBill financial advice?", "No. Reports and forecasts are informational, may be affected by incomplete records, and are not investment, tax, or legal advice."],
  ],
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isSiteLanguage(locale) ? localizedMetadata(locale, "/faq") : {};
}

export default async function LocalizedFaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const language = isSiteLanguage(locale) ? locale : "en";
  return <><FaqPage /><JsonLd data={{
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqSchema[language].map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }} /></>;
}
