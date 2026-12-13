// src/pages/Terms/Terms.jsx
import Navbar from '../../components/Navbar/Navbar';
import Footer from '../../components/Footer/Footer';
import LegalLayout from '../../components/LegalLayout/LegalLayout';

const DOC = {
  key: 'terms',
  version: '2.1',
  minutes: 9,
  updated: { ar: '1 ديسمبر 2026', en: 'December 1, 2026' },
  eyebrow: { ar: 'المستندات القانونية', en: 'Legal Documents' },
  title: { ar: 'الشروط والأحكام', en: 'Terms & Conditions' },
  lead: {
    ar: 'هذه الشروط تحكم استخدامك منصة Invitory لإنشاء الدعوات الرقمية وإدارة الضيوف ومشاركة الذكريات، وتوضح حقوقك والتزاماتك وحدود مسؤوليتنا.',
    en: 'These terms govern your use of Invitory to create digital invitations, manage guests, and share memories, and set out your rights, obligations, and the limits of our liability.',
  },
  sections: [
    {
      id: 'acceptance',
      title: { ar: 'القبول بالشروط', en: 'Acceptance of Terms' },
      blocks: [
        { type: 'p', ar: 'بإنشائك حساباً أو استخدامك أي جزء من المنصة فإنك توافق على هذه الشروط وعلى سياسة الخصوصية المكملة لها. إذا كنت توافق نيابة عن جهة اعتبارية، فإنك تقرّ بأنك مفوض بإلزامها.', en: 'By creating an account or using any part of the platform, you agree to these terms and to the complementary Privacy Policy. If you agree on behalf of an entity, you warrant that you are authorized to bind it.' },
      ],
    },
    {
      id: 'definitions',
      title: { ar: 'التعريفات', en: 'Definitions' },
      blocks: [
        {
          type: 'defs',
          items: [
            { term: { ar: 'المنصة', en: 'Platform' }, def: { ar: 'موقع Invitory ولوحات التحكم وصفحات الدعوات ورموز QR التابعة لها.', en: 'The Invitory website, dashboards, invitation pages, and associated QR codes.' } },
            { term: { ar: 'المضيف', en: 'Host' }, def: { ar: 'المستخدم المسجل الذي ينشئ دعوة ويدير ضيوفها.', en: 'The registered user who creates an invitation and manages its guests.' } },
            { term: { ar: 'الضيف', en: 'Guest' }, def: { ar: 'الشخص الذي يفتح الدعوة أو يؤكد الحضور أو يشارك لقطة.', en: 'A person who opens an invitation, confirms attendance, or shares a capture.' } },
            { term: { ar: 'الدعوة', en: 'Invitation' }, def: { ar: 'الصفحة التفاعلية المنشأة عبر المنصة بما فيها محتواها ووسائطها.', en: 'The interactive page created via the platform, including its content and media.' } },
            { term: { ar: 'الباقة', en: 'Package' }, def: { ar: 'خطة الدفع التي تحدد مزايا الدعوة وحدودها ومدة تفعيلها.', en: 'The payment plan defining an invitation’s features, limits, and activation period.' } },
          ],
        },
      ],
    },
    {
      id: 'account',
      title: { ar: 'الحساب والأهلية', en: 'Accounts & Eligibility' },
      blocks: [
        { type: 'p', ar: 'يجب أن يكون عمرك 18 عاماً أو أكثر لإنشاء حساب. تلتزم بتقديم بيانات دقيقة وحديثة، وبالحفاظ على سرية كلمة المرور، وبعدم مشاركة حسابك أو تمكين الغير من استخدامه.', en: 'You must be at least 18 years old to create an account. You agree to provide accurate, current information, keep your password confidential, and not share your account or enable others to use it.' },
        {
          type: 'ul',
          items: [
            { ar: 'أنت مسؤول عن جميع الأنشطة التي تتم عبر حسابك.', en: 'You are responsible for all activity under your account.' },
            { ar: 'يجب إخطارنا فوراً بأي استخدام غير مصرح به.', en: 'You must notify us immediately of any unauthorized use.' },
            { ar: 'يجوز لنا تعليق الحسابات التي تنتهك هذه الشروط أو تعرض المنصة للخطر.', en: 'We may suspend accounts that violate these terms or endanger the platform.' },
          ],
        },
      ],
    },
    {
      id: 'license',
      title: { ar: 'الترخيص وحدود الاستخدام', en: 'License & Usage Limits' },
      blocks: [
        { type: 'p', ar: 'نمنحك ترخيصاً شخصياً غير حصري وغير قابل للتحويل لاستخدام المنصة وفق باقتك. تخضع كل دعوة لحدود الباقة من حيث عدد الدعوات والضيوف والوسائط، ولا يجوز تجاوز هذه الحدود技术手段 أو إعادة بيع الخدمة كخدمة مستقلة.', en: 'We grant you a personal, non-exclusive, non-transferable license to use the platform per your package. Each invitation is subject to its package limits for invitations, guests, and media; you may not circumvent these limits technically or resell the service as a standalone offering.' },
      ],
    },
    {
      id: 'payments',
      title: { ar: 'الباقات والدفع', en: 'Packages & Payment' },
      blocks: [
        { type: 'p', ar: 'تُدفع رسوم الباقة مرة واحدة لكل دعوة وتُفعّل الدعوة مدى الحياة وفق وصف الباقة وقت الشراء. تتم المعالجة عبر بوابة PayTabs المعتمدة، ولا تخزن المنصة بيانات بطاقتك.', en: 'Package fees are paid once per invitation and activate the invitation for life per the package description at purchase. Processing occurs via the certified PayTabs gateway; the platform does not store your card data.' },
        {
          type: 'ul',
          items: [
            { ar: 'الأسعار المعروضة نهائية ولا تشمل أي رسوم تجديد دورية.', en: 'Displayed prices are final and include no recurring renewal fees.' },
            { ar: 'تُفعّل الدعوة تلقائياً بعد نجاح الدفع وتُزال علامة المعاينة.', en: 'The invitation activates automatically upon successful payment and the preview mark is removed.' },
            { ar: 'يجوز ترقية الباقة لاحقاً بدفع فرق السعر فقط دون فقدان المحتوى.', en: 'You may upgrade later by paying only the price difference without losing content.' },
          ],
        },
      ],
    },
    {
      id: 'refunds',
      title: { ar: 'سياسة الاسترداد', en: 'Refund Policy' },
      blocks: [
        { type: 'p', ar: 'نظراً لطبيعة الخدمة الرقمية، يحق لك طلب استرداد كامل خلال 7 أيام من الشراء بشرط عدم نشر الدعوة أو مشاركتها مع الضيوف. بعد النشر أو التفعيل الفعلي لا يوجد استرداد، إلا حيث يفرض القانون خلاف ذلك أو يثبت خلل جوهري من جانبنا.', en: 'Given the digital nature of the service, you may request a full refund within 7 days of purchase provided the invitation has not been published or shared with guests. After publication or actual activation there is no refund, except where law requires otherwise or a material defect on our side is established.' },
        { type: 'note', tone: 'warn', title: { ar: 'كيف تطلب الاسترداد', en: 'How to request a refund' }, ar: 'راسل legal@invitory.net مرفقاً رقم الحجز وسبب الطلب؛ تُراجع الطلبات خلال 5 أيام عمل وتُعاد المبالغ عبر وسيلة الدفع الأصلية خلال 14 يوماً من الموافقة.', en: 'Email legal@invitory.net with your booking number and reason; requests are reviewed within 5 business days and approved amounts return via the original payment method within 14 days of approval.' },
      ],
    },
    {
      id: 'content',
      title: { ar: 'ملكية المحتوى والترخيص لنا', en: 'Content Ownership & Our License' },
      blocks: [
        { type: 'p', ar: 'تبقى ملكية النصوص والصور والموسيقى التي ترفعها لك. تمنحنا ترخيصاً غير حصري ومحدوداً باستضافة هذا المحتوى وعرضه ومعالجته تقنياً (كالضغط والتحويل) بالقدر اللازم لتقديم الخدمة لك ولضيوفك فقط.', en: 'You retain ownership of texts, images, and music you upload. You grant us a non-exclusive license limited to hosting, displaying, and technically processing such content (e.g., compression and conversion) solely as needed to provide the service to you and your guests.' },
        {
          type: 'ul',
          items: [
            { ar: 'تقرّ بأنك تملك حقوق رفع المحتوى أو حصلت على التراخيص اللازمة.', en: 'You warrant that you own upload rights or hold the necessary licenses.' },
            { ar: 'لا نستخدم محتواك في إعلانات أو مواد ترويجية دون موافقتك الصريحة.', en: 'We do not use your content in ads or promotional material without your explicit consent.' },
          ],
        },
      ],
    },
    {
      id: 'host',
      title: { ar: 'مسؤوليات المضيف', en: 'Host Responsibilities' },
      blocks: [
        {
          type: 'ul',
          items: [
            { ar: 'الحصول على أساس مشروع لجمع بيانات ضيوفك وإبلاغهم بمعالجتها عبر المنصة.', en: 'Obtain a lawful basis for collecting guest data and inform them of its processing via the platform.' },
            { ar: 'ضمان دقة تفاصيل المناسبة ومواعيدها ومواقعها.', en: 'Ensure the accuracy of event details, timings, and locations.' },
            { ar: 'عدم إرسال دعوات أو تذكيرات مزعجة أو غير مرغوبة بكميات مؤذية.', en: 'Not send spam or unwanted invitations/reminders in harmful volumes.' },
          ],
        },
      ],
    },
    {
      id: 'prohibited',
      title: { ar: 'الاستخدام المحظور', en: 'Prohibited Conduct' },
      blocks: [
        {
          type: 'ul',
          items: [
            { ar: 'نشر محتوى مخالف للأنظمة أو يحض على الكراهية أو العنف أو الاستغلال.', en: 'Publishing content that violates laws or incites hatred, violence, or exploitation.' },
            { ar: 'انتحال شخصية الغير أو إنشاء دعوات احتيالية لجمع أموال أو بيانات.', en: 'Impersonating others or creating fraudulent invitations to collect money or data.' },
            { ar: 'محاولة اختراق المنصة أو تعطيلها أو استخراج بيانات غير مصرح بها.', en: 'Attempting to breach, disrupt, or scrape unauthorized data from the platform.' },
            { ar: 'رفع برمجيات خبيثة أو وسائط تنتهك حقوق الملكية الفكرية.', en: 'Uploading malware or media that infringes intellectual property rights.' },
            { ar: 'إعادة بيع الخدمة أو تأجير الحسابات أو التحايل على حدود الباقات.', en: 'Reselling the service, renting accounts, or circumventing package limits.' },
            { ar: 'استخدام لقطات الضيوف أو بياناتهم خارج غرض المناسبة دون موافقتهم.', en: 'Using guest captures or data beyond the event purpose without their consent.' },
          ],
        },
      ],
    },
    {
      id: 'ip',
      title: { ar: 'الملكية الفكرية للمنصة', en: 'Platform Intellectual Property' },
      blocks: [
        { type: 'p', ar: 'جميع حقوق العلامة والتصاميم والقوالب والأكواد والواجهات مملوكة لـ Invitory أو مرخصة لها. لا يجوز نسخ القوالب أو إعادة توزيعها أو اشتقاق أعمال منها خارج الاستخدام المصرح به داخل المنصة.', en: 'All rights in the brand, designs, templates, code, and interfaces are owned by or licensed to Invitory. You may not copy, redistribute, or derive works from templates outside authorized use within the platform.' },
      ],
    },
    {
      id: 'disclaimer',
      title: { ar: 'إخلاء المسؤولية', en: 'Disclaimers' },
      blocks: [
        { type: 'p', ar: 'تُقدم الخدمة «كما هي» و«حسب التوافر». لا نضمن انقطاعاً صفرياً أو خلوّاً تاماً من الأخطاء، ولا نضمن نتائج تجارية أو حضوراً فعلياً لضيوفك، فذلك خارج سيطرتنا.', en: 'The service is provided “as is” and “as available”. We do not guarantee zero downtime or complete error-freedom, nor commercial outcomes or actual guest attendance, which are outside our control.' },
        { type: 'note', tone: 'warn', title: { ar: 'روابط وخدمات الغير', en: 'Third-party links & services' }, ar: 'قد تتضمن الدعوات روابط خارجية (خرائط، موسيقى، هدايا). لا نتحكم بمحتواها ولا نتحمل مسؤوليته، واستخدامك لها على مسؤوليتك.', en: 'Invitations may include external links (maps, music, gifts). We do not control their content and bear no responsibility for it; your use is at your own risk.' },
      ],
    },
    {
      id: 'liability',
      title: { ar: 'حدود المسؤولية', en: 'Limitation of Liability' },
      blocks: [
        { type: 'p', ar: 'إلى أقصى حد يسمح به القانون، لا تتحمل Invitory المسؤولية عن الأضرار غير المباشرة أو فوات الربح أو فقدان البيانات الناتج عن استخدامك الخدمة. وفي جميع الأحوال لا يتجاوز إجمالي مسؤوليتنا المبلغ الذي دفعته لنا خلال الاثني عشر شهراً السابقة للمطالبة.', en: 'To the maximum extent permitted by law, Invitory is not liable for indirect damages, lost profits, or data loss arising from your use of the service. In all cases our aggregate liability shall not exceed the amount you paid us in the twelve months preceding the claim.' },
      ],
    },
    {
      id: 'termination',
      title: { ar: 'الإنهاء والإيقاف', en: 'Termination & Suspension' },
      blocks: [
        { type: 'p', ar: 'يجوز لك حذف حسابك في أي وقت من لوحة التحكم. ويجوز لنا إيقاف أو إنهاء وصولك عند انتهاك جوهري لهذه الشروط، مع إشعارك حيثما كان ذلك ممكناً ومطلوباً نظاماً.', en: 'You may delete your account at any time from the dashboard. We may suspend or terminate your access for material breach of these terms, with notice to you where feasible and legally required.' },
        {
          type: 'ul',
          items: [
            { ar: 'عند الإنهاء يتوقف عرض الدعوات العامة المرتبطة بالحساب.', en: 'Upon termination, public invitations linked to the account stop being served.' },
            { ar: 'تُعالج البيانات المتبقية وفق سياسة الخصوصية والاحتفاظ النظامي.', en: 'Remaining data is handled per the Privacy Policy and statutory retention.' },
          ],
        },
      ],
    },
    {
      id: 'law',
      title: { ar: 'القانون الحاكم وتسوية النزاعات', en: 'Governing Law & Disputes' },
      blocks: [
        { type: 'p', ar: 'تخضع هذه الشروط لأنظمة المملكة العربية السعودية. يسعى الطرفان لتسوية أي نزاع ودياً خلال 30 يوماً من الإخطار الكتابي، وإلا تختص المحاكم المختصة في مدينة الرياض بالفصل فيه.', en: 'These terms are governed by the laws of the Kingdom of Saudi Arabia. The parties shall attempt amicable settlement of any dispute within 30 days of written notice; failing that, the competent courts of Riyadh shall have jurisdiction.' },
      ],
    },
    {
      id: 'changes',
      title: { ar: 'تعديل هذه الشروط', en: 'Changes to These Terms' },
      blocks: [
        { type: 'p', ar: 'يجوز لنا تحديث هذه الشروط من وقت لآخر. ننشر النسخة المحدثة هنا مع تاريخ سريان جديد، ولل تغييرات الجوهرية نخطرك قبل سريانها بمدة معقولة. استمرارك في الاستخدام بعد السريان يعد قبولاً للتعديل.', en: 'We may update these terms from time to time. We publish the updated version here with a new effective date, and for material changes we notify you a reasonable period before they take effect. Continued use after effectiveness constitutes acceptance of the amendment.' },
      ],
    },
  ],
};

export default function Terms() {
  return (
    <>
      <Navbar />
      <LegalLayout
        doc={DOC}
        sibling={{
          to: '/privacy',
          title: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
          desc: { ar: 'كيف نجمع بياناتك ونستخدمها ونحميها.', en: 'How we collect, use, and protect your data.' },
        }}
      />
      <Footer />
    </>
  );
}
