// src/pages/PrivacyPolicy/PrivacyPolicy.jsx
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import LegalLayout from '../../components/LegalLayout/LegalLayout';

const DOC = {
  key: 'privacy',
  version: '2.1',
  minutes: 6,
  updated: { ar: '1 ديسمبر 2026', en: 'December 1, 2026' },
  eyebrow: { ar: 'المستندات القانونية', en: 'Legal Documents' },
  title: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
  lead: {
    ar: 'نوضح في هذا المستند كيف تجمع منصة Invitory بياناتك الشخصية وتستخدمها وتحميها عند إنشاء الدعوات الرقمية وإدارة الضيوف ومشاركة الذكريات.',
    en: 'This document explains how Invitory collects, uses, and protects your personal data when you create digital invitations, manage guests, and share memories.',
  },
  sections: [
    {
      id: 'intro',
      title: { ar: 'مقدمة ونطاق التطبيق', en: 'Introduction & Scope' },
      blocks: [
        { type: 'p', ar: 'تسري هذه السياسة على جميع خدمات منصة Invitory، بما فيها الموقع الإلكتروني ولوحات التحكم وصفحات الدعوات العامة ورموز QR. باستخدامك المنصة فإنك تقرّ بأنك قرأت هذه السياسة وفهمتها.', en: 'This policy applies to all Invitory services, including the website, dashboards, public invitation pages, and QR codes. By using the platform you acknowledge that you have read and understood this policy.' },
        { type: 'p', ar: 'بالنسبة لبيانات ضيوفك (الأسماء والردود والصور)، تعمل Invitory بصفتها «معالجاً» للبيانات نيابة عنك بصفتك «المتحكم»، وتلتزم بمعالجة تلك البيانات وفق تعليماتك المشروعة فقط.', en: 'For your guests’ data (names, responses, photos), Invitory acts as a data processor on your behalf as the controller, and processes such data only according to your lawful instructions.' },
      ],
    },
    {
      id: 'collect',
      title: { ar: 'البيانات التي نجمعها', en: 'Information We Collect' },
      blocks: [
        { type: 'p', ar: 'نجمع الحد الأدنى من البيانات اللازم لتقديم الخدمة:', en: 'We collect the minimum data necessary to provide the service:' },
        {
          type: 'ul',
          items: [
            { ar: 'بيانات الحساب: البريد الإلكتروني، اسم المستخدم، كلمة المرور المشفرة، ورقم الهاتف الاختياري.', en: 'Account data: email address, username, hashed password, and optional phone number.' },
            { ar: 'محتوى الدعوة: النصوص، الأسماء، التواريخ، المواقع، الصور، والموسيقى التي ترفعها أو تختارها.', en: 'Invitation content: texts, names, dates, locations, images, and music you upload or select.' },
            { ar: 'بيانات الضيوف: أسماء المدعوين، ردود تأكيد الحضور، عدد المرافقين، التهاني، واللقطات المرفوعة عبر رمز QR.', en: 'Guest data: invitee names, RSVP responses, companion counts, wishes, and captures uploaded via QR.' },
            { ar: 'بيانات الدفع: حالة المعاملة ومبلغها وعملتها ومرجع بوابة PayTabs. لا نخزن أرقام بطاقاتك أو رموز CVV إطلاقاً.', en: 'Payment data: transaction status, amount, currency, and PayTabs reference. We never store card numbers or CVV codes.' },
            { ar: 'بيانات تقنية: عنوان IP، نوع المتصفح، سجلات الأخطاء، وتفضيلات اللغة والجلسة.', en: 'Technical data: IP address, browser type, error logs, and language/session preferences.' },
          ],
        },
      ],
    },
    {
      id: 'use',
      title: { ar: 'كيف نستخدم بياناتك', en: 'How We Use Your Information' },
      blocks: [
        {
          type: 'ul',
          items: [
            { ar: 'إنشاء دعواتك وعرضها للضيوف عبر الروابط ورموز QR.', en: 'Creating your invitations and displaying them to guests via links and QR codes.' },
            { ar: 'تشغيل تأكيد الحضور (RSVP) وإحصاءات الوصول عند الباب.', en: 'Operating RSVP confirmations and door check-in statistics.' },
            { ar: 'معالجة المدفوعات وتفعيل الباقات ومنع الاحتيال.', en: 'Processing payments, activating packages, and preventing fraud.' },
            { ar: 'إرسال إشعارات الخدمة والردود الجديدة والتنبيهات الأمنية.', en: 'Sending service notifications, new-response alerts, and security notices.' },
            { ar: 'تحسين الأداء وإصلاح الأخطاء وتطوير مزايا جديدة.', en: 'Improving performance, fixing bugs, and developing new features.' },
          ],
        },
        { type: 'note', tone: 'ok', title: { ar: 'التزام صريح', en: 'Explicit commitment' }, ar: 'لا نبيع بياناتك الشخصية ولا نؤجرها لأي طرف ثالث، ولا نستخدم محتوى دعواتك لأغراض إعلانية.', en: 'We do not sell or rent your personal data to any third party, and we do not use your invitation content for advertising purposes.' },
      ],
    },
    {
      id: 'share',
      title: { ar: 'مشاركة البيانات والإفصاح', en: 'Sharing & Disclosure' },
      blocks: [
        { type: 'p', ar: 'نشارك بياناتك فقط مع مزودي خدمة موثوقين وبحدود ما يلزم لتشغيل المنصة:', en: 'We share your data only with trusted service providers and strictly as needed to operate the platform:' },
        {
          type: 'ul',
          items: [
            { ar: 'بوابة الدفع PayTabs لإتمام المعاملات المالية وفق معايير PCI-DSS.', en: 'PayTabs payment gateway to complete financial transactions under PCI-DSS standards.' },
            { ar: 'مزودو الاستضافة والشبكات لتشغيل الخدمة وتخزين الوسائط.', en: 'Hosting and network providers to operate the service and store media.' },
            { ar: 'الجهات المختصة عند وجود أمر قضائي أو التزام نظامي ملزم.', en: 'Competent authorities when required by a court order or binding legal obligation.' },
          ],
        },
      ],
    },
    {
      id: 'cookies',
      title: { ar: 'ملفات الارتباط والتخزين المحلي', en: 'Cookies & Local Storage' },
      blocks: [
        { type: 'p', ar: 'نستخدم تخزيناً محلياًessential لتشغيل الخدمة، ولا نستخدم ملفات تتبع إعلانية:', en: 'We use essential local storage to run the service and do not use advertising trackers:' },
        {
          type: 'ul',
          items: [
            { ar: 'رموز الجلسة (Access/Refresh Tokens) لإبقائك مسجلاً الدخول بأمان.', en: 'Session tokens (access/refresh) to keep you securely signed in.' },
            { ar: 'تفضيل اللغة واتجاه العرض وتجربة القراءة.', en: 'Language preference, display direction, and reading experience.' },
            { ar: 'حالة قراءة الدليل وتفضيلات الواجهة المؤقتة.', en: 'Guide reading progress and temporary interface preferences.' },
          ],
        },
        { type: 'p', ar: 'يمكنك مسح هذه البيانات من إعدادات متصفحك في أي وقت؛ سيؤدي ذلك إلى تسجيل خروجك وإعادة ضبط التفضيلات.', en: 'You can clear this data from your browser settings at any time; doing so will sign you out and reset preferences.' },
      ],
    },
    {
      id: 'retention',
      title: { ar: 'الاحتفاظ بالبيانات', en: 'Data Retention' },
      blocks: [
        { type: 'p', ar: 'نحتفظ ببيانات الحساب ومحتوى الدعوات طوال مدة نشاط حسابك، وللمدة اللازمة للوفاء بالالتزامات النظامية وحل النزاعات بعد ذلك. تُحذف وسائط الدعوات المنتهية أو المحذوفة خلال 90 يوماً من الحذف، ما لم يفرض القانون مدة أطول.', en: 'We retain account data and invitation content for as long as your account is active, and thereafter for the period needed to meet legal obligations and resolve disputes. Media of deleted or expired invitations is removed within 90 days of deletion unless a longer period is required by law.' },
      ],
    },
    {
      id: 'security',
      title: { ar: 'أمن المعلومات', en: 'Information Security' },
      blocks: [
        { type: 'p', ar: 'نطبق تشفير TLS أثناء النقل، وتشفيراً للبيانات الحساسة أثناء التخزين، وكلمات مرور مُجزّأة (Hashed)، وضوابط وصول داخلية على أساس الحاجة إلى المعرفة، ومراجعات أمنية دورية.', en: 'We apply TLS encryption in transit, encryption of sensitive data at rest, hashed passwords, internal need-to-know access controls, and periodic security reviews.' },
        { type: 'note', tone: 'warn', title: { ar: 'في حال خرق أمني', en: 'In case of a breach' }, ar: 'إذا وقع خرق يؤثر على بياناتك الشخصية، سنخطرك والجهات المختصة دون تأخير غير مبرر وفق المتطلبات النظامية، مع توضيح nature الخرق والإجراءات المتخذة.', en: 'If a breach affects your personal data, we will notify you and the competent authorities without undue delay in accordance with legal requirements, explaining the nature of the breach and the measures taken.' },
      ],
    },
    {
      id: 'rights',
      title: { ar: 'حقوقك على بياناتك', en: 'Your Data Rights' },
      blocks: [
        {
          type: 'ul',
          items: [
            { ar: 'الوصول: طلب نسخة من بياناتك الشخصية لدينا.', en: 'Access: request a copy of your personal data we hold.' },
            { ar: 'التصحيح: تحديث أي بيانات غير دقيقة من لوحة التحكم أو بطلب منا.', en: 'Correction: update inaccurate data from your dashboard or by request.' },
            { ar: 'الحذف: طلب حذف حسابك وبياناتك نهائياً.', en: 'Deletion: request permanent deletion of your account and data.' },
            { ar: 'التصدير: الحصول على قوائم ضيوفك وردودهم بصيغة CSV قابلة للنقل.', en: 'Portability: obtain your guest lists and responses in portable CSV format.' },
            { ar: 'الاعتراض: تقييد معالجة معينة أو سحب الموافقة حيثما ينطبق.', en: 'Objection: restrict certain processing or withdraw consent where applicable.' },
          ],
        },
        { type: 'p', ar: 'لممارسة أي من هذه الحقوق راسلنا على البريد الموضح أدناه؛ سنستجيب خلال 30 يوماً كحد أقصى، وقد نطلب تحققاً معقولاً من الهوية قبل التنفيذ.', en: 'To exercise any of these rights, email us at the address below; we will respond within 30 days at most, and may request reasonable identity verification before acting.' },
      ],
    },
    {
      id: 'guests',
      title: { ar: 'بيانات الضيوف ومسؤولية المضيف', en: 'Guest Data & Host Responsibility' },
      blocks: [
        { type: 'p', ar: 'أنت بصفتك المضيف المتحكم في بيانات ضيوفك. تقرّ بأن لديك أساساً مشروعاً لجمعها (مثل دعوتهم لمناسبتك)، وتلتزم بإبلاغهم بأن ردودهم وصورهم ستُعالج عبر منصة Invitory نيابة عنك.', en: 'As the host, you are the controller of your guests’ data. You warrant that you have a lawful basis to collect it (such as inviting them to your event) and undertake to inform them that their responses and photos are processed via Invitory on your behalf.' },
        { type: 'note', tone: 'info', title: { ar: 'لقطات الضيوف', en: 'Guest captures' }, ar: 'الصور المرفوعة عبر رمز QR تظهر لك وللمدعوين وفق إعدادات دعوتك، ويمكنك حذف أي لقطة في أي وقت من لوحة «لقطات ومعرض».', en: 'Photos uploaded via QR are visible to you and invitees per your invitation settings, and you may delete any capture at any time from the Captures & Gallery panel.' },
      ],
    },
    {
      id: 'children',
      title: { ar: 'خصوصية الأطفال', en: 'Children’s Privacy' },
      blocks: [
        { type: 'p', ar: 'المنصة موجهة لمن أتم 18 عاماً. لا نجمع عن قصد بيانات أطفال دون هذا السن. إذا علمت بأن قاصراً زوّدنا ببياناته، راسلنا وسنحذفها فوراً.', en: 'The platform is intended for users aged 18 and above. We do not knowingly collect data from children below this age. If you become aware that a minor provided us data, contact us and we will delete it promptly.' },
      ],
    },
    {
      id: 'changes',
      title: { ar: 'تحديث هذه السياسة', en: 'Changes to This Policy' },
      blocks: [
        { type: 'p', ar: 'قد نحدّث هذه السياسة لتعكس تغييرات الخدمة أو المتطلبات النظامية. سننشر النسخة المحدثة هنا مع تاريخ سريان جديد، ولل تغييرات الجوهرية سنخطرك عبر البريد أو إشعار داخل المنصة قبل سريانها بمدة معقولة.', en: 'We may update this policy to reflect service changes or legal requirements. We will publish the updated version here with a new effective date, and for material changes we will notify you by email or in-platform notice a reasonable period before they take effect.' },
      ],
    },
  ],
};

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />
      <LegalLayout
        doc={DOC}
        sibling={{
          to: '/terms',
          title: { ar: 'الشروط والأحكام', en: 'Terms & Conditions' },
          desc: { ar: 'القواعد المنظمة لاستخدام المنصة والباقات والدفع.', en: 'The rules governing platform use, packages, and payment.' },
        }}
      />
      <Footer />
    </>
  );
}
