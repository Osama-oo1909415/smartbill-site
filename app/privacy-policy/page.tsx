"use client";

import Link from "../internal-link";
import { SitePage } from "../site-chrome";
import { useSitePreferences } from "../site-preferences";

const policy = {
  // Mirrors mysmartbill/constants/legal.ts (the in-app policy) word for word,
  // plus the website-analytics section. Change both together.
  ar: [
    ["ملخص", [
      "يعمل SmartBill محلياً أولاً. تُقرأ إيصالاتك وتُصاغ إجابات المساعد على هاتفك. لا يُرسل نص الإيصال ولا بنوده ولا أسئلة المساعد إلى أي خدمة ذكاء اصطناعي خارجية.",
      "النسخ الاحتياطي السحابي متوقف حتى تختاره. يسألك SmartBill مرة واحدة بعد أول سجل تحفظه، ويمكنك تغييره من الإعدادات. ما دام النسخ الاحتياطي متوقفاً لا تغادر سجلاتك المالية الهاتف إلا إذا ضغطت «مزامنة الآن»؛ وإذا فقدت الهاتف أو حذفت التطبيق تضيع السجلات التي لم تُنسخ.",
      "خزنتك على الجهاز مشفّرة بواسطة SQLCipher. عند تفعيل المزامنة تُرسل السجلات المنظمة عبر اتصال TLS إلى خوادم SmartBill لدى Supabase، وتحميها المصادقة وسياسات الوصول على مستوى الصف وتشفير مزوّد الخدمة أثناء التخزين. النسخة المتزامنة ليست مشفّرة من طرف إلى طرف عن مشغّل الخادم.",
    ]],
    ["ما الذي نحفظه", [
      "الحساب: البريد الإلكتروني والاسم المعروض وطريقة تسجيل الدخول التي اخترتها (بريد وكلمة مرور أو Google).",
      "السجلات المالية التي تنشئها أو تستوردها: المحافظ والمعاملات والتصنيفات والميزانيات والأهداف والضمانات والوسوم والمعاملات المتكررة والإيصالات وحقولها المستخرجة.",
      "تُحفظ أسئلة المساعد وإجاباته وبيانات مراجعة الإجراءات فقط داخل الخزنة المشفّرة على هذا الجهاز، وتُستثنى من المزامنة السحابية.",
      "بيانات الجهاز: رمز الإشعارات (فقط إذا سمحت بالإشعارات) وتفضيلاتك ومعرّف جهاز يُستخدم لترتيب تغييرات المزامنة.",
      "التخزين: كلمة \"حفظ\" تكتب السجل في الخزنة المشفّرة على جهازك. وعند تفعيل المزامنة يُحفظ السجل المنظم أيضاً لدى مزوّد البنية التحتية Supabase لتعمل المزامنة بين الأجهزة والاستعادة.",
    ]],
    ["صور الإيصالات", [
      "يتم التعرّف على النص بالكامل على جهازك. قارئ النص مدمج في التطبيق، والنماذج الاختيارية التي تختار تنزيلها تعمل على الجهاز أيضًا. ولا تُرفع الصور لمعالجتها.",
      "رفع صور الإيصالات إلى حسابك كنسخة احتياطية إعداد منفصل، متوقف حتى تفعّله، في سؤال النسخ الاحتياطي وفي صفحة الأمان والخصوصية. عند إيقافه تبقى الصورة على الجهاز وتُزامَن الحقول المستخرجة فقط.",
    ]],
    ["المساعد", [
      "تتم معالجة الذكاء الاصطناعي على الجهاز؛ ولا تغادر محادثات المساعد هذا الجهاز، باستثناء الإدخال الصوتي كما هو موضح أدناه.",
      "كل رقم عن أموالك محسوب محلياً من سجلاتك ويُكتب في قوالب إجابة ثابتة، ولا يكتب أي نموذج ذكاء اصطناعي هذه الأرقام ولا يعيد صياغتها. النماذج الاختيارية على الجهاز تساعد فقط في فهم صيغة سؤالك والبحث في مستنداتك والإجابة عن الأسئلة العامة. وحين يشرح أحدها مستندًا، يجب أن يكون كل رقم في إجابته موجودًا في ذلك المستند، وإلا تُرفض الإجابة.",
      "لا تُرسل أي معلومة مالية إلى روبوت محادثة عام ولا تُستخدم في تدريب أي نموذج.",
      "الإدخال الصوتي هو الاستثناء الوحيد. عند الضغط على الميكروفون يستخدم SmartBill أولاً خدمة التعرف على الكلام في جهازك. وإذا لم تدعم لغتك (كثير من الهواتف لا تدعم العربية على الجهاز) يُرسَل الصوت إلى خدمة الكلام الافتراضية في هاتفك، وهي غالباً من Google، وقد تعالجه على خوادمها وفق شروط الخصوصية الخاصة بها. أما النص المكتوب فلا يغادر الجهاز.",
    ]],
    ["استيراد Gmail", [
      "عند ربط Gmail يطلب SmartBill صلاحية قراءة فقط ويبحث في الرسائل الشبيهة بالإيصالات ضمن النطاق الزمني الذي تختاره.",
      "تُحلَّل الرسائل على جهازك، وتبقى معرّفات رسائل Gmail وأجزائها وسجلها على الجهاز ومستثناة من المزامنة ومن ملفات التصدير، ويمكنك فصل الربط في أي وقت.",
    ]],
    ["تقارير الأعطال", [
      "تُرسل تقارير الأعطال فقط إذا كان مفتاح المراقبة مُهيّأً في النسخة. يحتوي التقرير على نوع الخطأ ورسالة مُنقّحة ومسار التتبع، وتُحذف هوية المستخدم ومحتوى الطلبات وأي سياق إضافي قبل الإرسال، ولا تُرفق أي بيانات مالية أو محتوى إيصالات.",
    ]],
    ["تحليلات الاستخدام الاختيارية", [
      "تحليلات الاستخدام المجهولة متوقفة افتراضياً، ويمكن تشغيلها أو إيقافها من صفحة الحساب. عند تشغيلها يرسل SmartBill معرّفاً عشوائياً ينشئه التطبيق، وأسماء الأحداث ووقتها وإصدار التطبيق واللغة والمنصة وفئات محددة مثل مسار الاستيراد المختار.",
      "لا تتضمن التحليلات معرّف حسابك ولا المبالغ ولا أسماء المتاجر ولا نصوص OCR أو المستندات ولا أسماء الملفات ولا بيانات Gmail ولا أسئلة المساعد أو إجاباته ولا معرّفاً إعلانياً للجهاز. يؤدي إيقافها إلى حذف الأحداث غير المرسلة، ويتغير المعرّف العشوائي إذا اشتركت مجدداً. تُحفظ الأحداث المستلمة لمدة لا تتجاوز 90 يوماً.",
    ]],
    ["تحكّمك ببياناتك", [
      "التصدير: الحساب ← تصدير ينشئ ملف ZIP يحتوي بياناتك وجداولها وملفات الإيصالات المحلية القابلة للقراءة، مع استثناء بيانات الاعتماد ورموز الإشعارات ومفاتيح التشفير ومعرّفات الأجهزة وبيانات المزامنة الداخلية.",
      "الحذف: الحساب ← حذف الحساب يزيل سجلاتك السحابية ونسخة الجهاز. أما إزالة البيانات من هذا الجهاز فهي إجراء منفصل يُبقي الحساب قائماً.",
    ]],
    ["تحليلات الموقع", [
      "يستخدم موقع SmartBill Google Analytics فقط بعد موافقتك لقياس الزيارات وفهم استخدام الصفحات وتحسين الموقع. قد تعالج Google بيانات التصفح والجهاز وفق سياساتها الخاصة.",
      "عند السماح نقيس زيارات الصفحات وتفاعل الأزرار وبدء نموذج قائمة الانتظار ونجاحه، مع اللغة وبعض بيانات المتصفح. قد تستخدم Google ملفات تعريف ارتباط للقياس وفق سياستها.",
      "لا نرسل إلى Google Analytics بريدك الإلكتروني أو سجلاتك المالية أو صور الإيصالات أو محتوى المساعد.",
      "نحفظ ما ترسله عبر نموذج قائمة الانتظار أو التواصل فقط. يُستخدم بريد قائمة الانتظار لإرسال تحديثات الإطلاق.",
      "إذا كان متصفحك يرسل إشارة Global Privacy Control، نعتبرها رفضًا للتحليلات: لا يُحمَّل Google Analytics ولا نسألك مرة أخرى، إلا إذا غيّرت اختيارك بنفسك من إعدادات الخصوصية في الموقع.",
    ]],
    ["الاحتفاظ والمشاركة", [
      "تبقى سجلاتك المحلية في خزنة الجهاز المشفّرة، وتبقى السجلات المتزامنة في الخادم حتى تحذفها أو تحذف حسابك. لا يبيع SmartBill البيانات الشخصية ولا يشاركها مع المعلنين لأغراض تسويقية.",
      "تُشفّر البيانات المالية أثناء النقل ويحميها مزوّد البنية التحتية أثناء التخزين. يمكن لمشغّل خادم مخوّل ومحدود الصلاحية تقنياً الوصول إلى السجلات المنظمة المتزامنة لأغراض الأمن أو الدعم أو الالتزام القانوني، ويجب ضبط هذا الوصول وتدقيقه.",
      "تعتمد المعالجة على Supabase لخادم الحساب، وGoogle لتسجيل الدخول الاختياري واستيراد Gmail والإدخال الصوتي حين لا تدعم خدمة الكلام على الجهاز لغتك، وExpo لتوصيل الإشعارات، وSentry لتقارير الأعطال المنقّحة عند تهيئته. يستلم كل مزوّد ما يلزم لوظيفته فقط.",
    ]],
  ],
  en: [
    ["Summary", [
      "SmartBill is local-first. Your receipts are read and your assistant answers are produced on your phone. Receipt text, item lines, and assistant prompts are never sent to a third-party AI service.",
      "Cloud backup is off until you choose it. SmartBill asks once, after your first saved record, and you can change it in Settings. With backup off, your financial records leave the phone only if you tap Sync now; if you lose the phone or delete the app, records that were never backed up are lost.",
      "Your on-device vault is encrypted with SQLCipher. When sync is enabled, structured records are sent over TLS to SmartBill’s Supabase backend and protected by account authentication, row-level access controls, and provider-managed encryption at rest. The synchronized copy is not end-to-end encrypted from the backend operator.",
    ]],
    ["What we store", [
      "Account: email address, display name, and the sign-in provider you chose (email/password or Google).",
      "Financial records you create or import: wallets, transactions, categories, budgets, goals, warranties, tags, recurring templates, receipts, and their extracted fields.",
      "Assistant prompts, replies, and action-review metadata are stored only in the encrypted vault on this device and are excluded from cloud synchronization.",
      "Device data: a push notification token (only if you allow notifications), your app preferences, and a device identifier used to order sync changes.",
      "Storage: \"Save\" writes to the encrypted vault on your device. When sync is enabled, the structured record is also stored by our Supabase infrastructure provider so multi-device sync and recovery can work.",
    ]],
    ["Receipt images", [
      "Recognition runs entirely on your device. The text reader is built into the app; optional models you choose to download also run on the device. Images are not uploaded for processing.",
      "Uploading receipt images to your account for backup is a separate setting, off until you turn it on, in the backup question and in Security and privacy. When it is off, the image stays on the device and only the extracted fields sync.",
    ]],
    ["Assistant", [
      "AI processing is on-device; assistant conversations never leave this device, except spoken input as described below.",
      "Every figure about your money is computed locally from your own records and written into fixed answer templates; no AI model writes or rewords those figures. Optional on-device models only help understand how you phrased a question, search your documents, and answer general questions. When one explains a document, every number in its answer must appear in that document, or the answer is rejected.",
      "Nothing about your finances is sent to a general-purpose chatbot or used to train any model.",
      "Voice input is the one exception. When you tap the microphone, SmartBill first uses your phone’s on-device speech recognizer. If it does not support your language (many phones have no on-device Arabic), the audio goes to your phone’s default speech service, usually Google, which may process it on its servers under its own privacy terms. Typed text never leaves the device.",
    ]],
    ["Gmail import", [
      "If you connect Gmail, SmartBill requests read-only access and looks only for receipt-like messages in the date range you pick.",
      "Message bodies are parsed on your device. Gmail message, part, and history identifiers are kept on the device and excluded from sync and from exports; you can disconnect at any time.",
    ]],
    ["Diagnostics", [
      "Crash reports are sent only if a monitoring key is configured for the build. Reports carry the error type, a redacted message, and the stack trace. User identity, request bodies, breadcrumbs, and any extra context are stripped before sending, and receipt or financial content is never attached.",
    ]],
    ["Optional usage analytics", [
      "Anonymous usage analytics are off by default and can be enabled or disabled in Account. When enabled, SmartBill sends an app-generated random ID, event names, time, app version, language, platform, and allowlisted categories such as the selected import lane.",
      "Analytics never include your account ID, amounts, merchant names, OCR or document text, filenames, Gmail data, assistant prompts or replies, or a hardware advertising identifier. Disabling analytics clears unsent events and rotates the random ID if you opt in again. Received events are retained for no more than 90 days.",
    ]],
    ["Your control", [
      "Export: Account → Export produces a portable ZIP with your data, spreadsheets, and readable local receipt files. Credentials, push tokens, encryption keys, device identifiers, and sync internals are excluded.",
      "Delete: Account → Delete account removes your cloud records and the device copy. Removing data from this device only is a separate action that leaves the account intact.",
    ]],
    ["Website analytics", [
      "The SmartBill website loads Google Analytics only after you grant analytics consent to measure visits, understand page usage, and improve the site. Google may process browsing and device data under its own policies.",
      "If you allow it, we measure page visits, button interactions, and waitlist form start and success, along with language and basic browser data. Google may use measurement cookies under its own policy.",
      "We do not send your email address, financial records, receipt images, or assistant content to Google Analytics.",
      "We store only what you submit through the waitlist or contact form. Waitlist email is used for launch updates.",
      "If your browser sends a Global Privacy Control signal, we treat it as declining analytics: Google Analytics does not load and we do not ask again, unless you change the choice yourself in the site's privacy settings.",
    ]],
    ["Retention and sharing", [
      "Your local records remain in the encrypted device vault; synchronized account records remain in the backend until you delete them or delete your account. SmartBill never sells personal data or shares it with advertisers for marketing.",
      "Financial data is encrypted in transit and protected at rest by the infrastructure provider. A limited authorized backend operator could technically access synchronized structured records for security, support, or legal operations; access must be controlled and audited.",
      "Processing relies on Supabase for the account backend, Google for optional sign-in, Gmail import, and voice input when on-device speech recognition lacks your language, Expo for push delivery, and Sentry for scrubbed crash reports when configured. Each receives only the data needed for that function.",
    ]],
  ],
} as const;

export default function PrivacyPage() {
  const { lang } = useSitePreferences();
  return <SitePage className="content-page legal-page"><section className="page-hero shell"><span className="section-kicker">{lang === "ar" ? "آخر تحديث: 19 ديسمبر 2026" : "Last updated: December 19, 2026"}</span><h1>{lang === "ar" ? "سياسة الخصوصية" : "Privacy policy"}</h1><p>{lang === "ar" ? "هذه الصفحة تنقل السياسة الموجودة داخل تطبيق SmartBill وتصف سلوك النسخة الحالية. تحتاج إلى مراجعة قانونية نهائية قبل الإطلاق التجاري في المتاجر." : "This page mirrors the policy shipped inside SmartBill and describes the current implementation. Final legal review is still required before commercial store launch."}</p></section><section className="legal-content shell">{policy[lang].map(([heading, paragraphs], index) => <article key={heading}><span>{String(index + 1).padStart(2, "0")}</span><div><h2>{heading}</h2>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></article>)}<div className="legal-contact"><p>{lang === "ar" ? "لأي طلب متعلق ببياناتك أو بهذه السياسة، يمكنك التواصل معنا. راجع أيضاً شروط الاستخدام." : "For any request about your data or this policy, contact us. You can also review the Terms of Use."}</p><div className="legal-actions"><Link className="button primary-button" href="/contact">{lang === "ar" ? "تواصل معنا" : "Contact us"} →</Link><Link className="button secondary-button" href="/terms">{lang === "ar" ? "شروط الاستخدام" : "Terms of use"} →</Link></div></div></section></SitePage>;
}
