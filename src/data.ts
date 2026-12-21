// All site content lives here. Text and media come from the original heem-site.

export const CONTACT = {
  whatsapp: '201013528544',
  email: 'Heemdesigne@gmail.com',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/mohamedibr5383' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@mohamedibrahim7p' },
    { label: 'YouTube', href: 'https://www.youtube.com/@mohamedibrahem99' },
  ],
} as const

export const waLink = (text: string) =>
  `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`

export type Chapter = { id: string; label: string }
export const CHAPTERS: Chapter[] = [
  { id: 'showreel', label: 'الشوريل' },
  { id: 'work', label: 'الأعمال' },
  { id: 'reels', label: 'المونتاج' },
  { id: 'about', label: 'عنّي' },
  { id: 'services', label: 'الخدمات' },
  { id: 'courses', label: 'الكورسات' },
  { id: 'feedback', label: 'الآراء' },
  { id: 'contact', label: 'تواصل' },
]

/** A video source: YouTube id or Google Drive file id. */
export type Video = { kind: 'youtube' | 'drive'; id: string }
export const embedUrl = (v: Video) =>
  v.kind === 'youtube'
    ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`
    : `https://drive.google.com/file/d/${v.id}/preview?autoplay=1`

export const SHOWREEL: Video = { kind: 'youtube', id: 'M8fBFyw1Z-E' }

export type Category = 'identity' | 'print' | 'social' | 'video'
export const CATEGORY_LABEL: Record<Category, string> = {
  identity: 'هويات',
  print: 'مطبوعات',
  social: 'سوشيال ميديا',
  video: 'مونتاج',
}

export type Project = {
  id: string
  title: string
  summary: string
  category: Category
  tag: string
  image: string
  video?: Video
}

export const FEATURED = {
  id: 'petra',
  title: 'PETRA',
  headline: 'خبرة هندسية تتحول إلى علامة بصرية',
  summary: 'إعادة تصميم الشعار وتطبيقات الهوية: من شعار عام إلى رمز يحكي التخصص، ومن ورقة رسمية إلى نظام بصري متكامل.',
  image: '/img/projects_petra-case_stationery.webp',
  meta: [
    ['الخدمة', 'هوية بصرية · شعار'],
    ['المخرجات', 'شعار، ألوان، خطوط، مطبوعات'],
    ['القطاع', 'حلول خرسانية'],
  ] as [string, string][],
}

export const PROJECTS: Project[] = [
  { id: 'vertex', title: 'Vertex — Eng Ahmed', summary: 'تصوير واحد، مشهد جديد بالكامل', category: 'video', tag: 'مونتاج', image: '/img/projects_vertex-case_front.webp', video: { kind: 'youtube', id: 'ZlxMx7Wcyz0' } },
  { id: 'kollagena', title: 'كولاجينا', summary: 'بناء هوية كولاجينا من الصفر، وتطوير حضورها البصري عبر المتجر الإلكتروني وتصميمات وفيديوهات التواصل الاجتماعي.', category: 'identity', tag: 'هوية · متجر', image: '/img/approved_a6a5788529b34491.jpg' },
  { id: 'jaddathi', title: 'عصائر جدتي', summary: 'تحويل منيو العميل إلى صور واقعية للمنتجات ومشاهد لعرض الشاشات.', category: 'print', tag: 'منيو · مشاهد', image: '/img/projects_jaddathi_counter.webp' },
  { id: 'muloha', title: 'ملوحة', summary: 'بناء هوية ملوحة من الشعار إلى الألوان والأنماط، وتطوير تصورات العبوات والمطبوعات وحضور العلامة.', category: 'identity', tag: 'هوية · تغليف', image: '/img/projects_muloha_packaging.webp' },
  { id: 'pulse', title: 'Pulse', summary: 'هوية بصرية متكاملة ولوحة تطبيقات.', category: 'identity', tag: 'هوية بصرية', image: '/img/approved_1000036cb2be96e4.jpg' },
  { id: 'kaizer', title: 'كومبو كايزر', summary: 'منيو مطبوع بتفاصيل جاهزة للطباعة.', category: 'print', tag: 'منيو', image: '/img/projects_combo-kaizer-menu_page-01.webp' },
  { id: 'hawawshi', title: 'هواوشي آرت', summary: 'محتوى سوشيال ميديا متناسق للحملات والافتتاح.', category: 'social', tag: 'سوشيال ميديا', image: '/img/projects_hawawshi-art-social-media_opening.webp' },
  { id: 'island', title: 'آيلاند سي فود', summary: 'منشورات سوشيال ميديا وتصميمات ثلاثية الأبعاد للمناسبات.', category: 'social', tag: 'سوشيال · 3D', image: '/img/projects_island-seafood-social-and-3d_anniversary-post.webp' },
]

export type Reel = { title: string; cover: string; video: Video }
const d = (id: string): Video => ({ kind: 'drive', id })
const y = (id: string): Video => ({ kind: 'youtube', id })

export const FILMS: Reel[] = [
  { title: 'بودكاست', cover: 'https://drive.google.com/thumbnail?id=1yMod3j34qoo8uefoqXwEsH6oMd6hZTJ0&sz=w1000', video: d('1yMod3j34qoo8uefoqXwEsH6oMd6hZTJ0') },
  { title: 'AM HSE Solutions — منصة التدريب', cover: '/reels/am-hse-platform.jpg', video: d('1CVANFWZYDobprCa1fn-wdWQP1BpHewKL') },
  { title: 'مشروع تطوير وتوسعة طريق أجدابيا–جالو', cover: '/reels/ajdabiya-jalu-road.webp', video: d('18pW2nggBhYorvFh51F6mp_4EUNSIziTp') },
  { title: 'Vertex — تطوير فيديو المنصة', cover: '/reels/yt-1wtut-tCtPI.jpg', video: y('1wtut-tCtPI') },
  { title: 'Vertex — تصوير واحد، مشهد جديد بالكامل', cover: '/reels/yt-ZlxMx7Wcyz0.jpg', video: y('ZlxMx7Wcyz0') },
  { title: 'Vertex — دورة RSPI', cover: '/reels/yt-m1SmIIWahEA.jpg', video: y('m1SmIIWahEA') },
  { title: 'Vertex — تحريك الشعار', cover: 'https://i.ytimg.com/vi/eqXJxWjQtJE/hq2.jpg', video: y('eqXJxWjQtJE') },
]

export const REELS: Reel[] = [
  { title: 'استعراض الأخشاب — موشن جرافيك', cover: '/reels/wood-showcase.jpg', video: d('1f-4fIDvEznf7WNQlTrKBmHvilFUgvm2r') },
  { title: 'شام — فروع الإمارات', cover: '/reels/shaam-uae-branches.jpg', video: d('1fRyJE_gl5JS25UPmT6_vrjFvmePfSq9o') },
  { title: 'HMS Victory — تاريخ السفينة', cover: '/reels/hms-victory.jpg', video: d('1ahNWwaCD6PPgmaGnH-CT9Yhdftn3m6vx') },
  { title: 'دبي - فيلا كلاسيك', cover: 'https://drive.google.com/thumbnail?id=1A75ZsSekuIRm1-bmpsYEmfdCCkJ5gJk4&sz=w600', video: d('1A75ZsSekuIRm1-bmpsYEmfdCCkJ5gJk4') },
  { title: 'مشروعين متشابهين - دبي', cover: '/reels/drive-1bK0Zbwj0y_ojgIiHPWcZDAc28u-tsxNL.jpg', video: d('1bK0Zbwj0y_ojgIiHPWcZDAc28u-tsxNL') },
  { title: 'فيلا مودرن - دبي', cover: '/reels/drive-1opMaWJPB-ORHEz7dCwNM97Nqfl6_NuNa.jpg', video: d('1opMaWJPB-ORHEz7dCwNM97Nqfl6_NuNa') },
  { title: 'شام — إعلان فرع دبي', cover: '/reels/shaam-dubai-branch-ad.webp', video: d('1yuYWsqYGIWm55Xe-3iNaZyNEvPtpv6et') },
  { title: 'هيم — أصنع الاختلاف', cover: '/reels/heem-create-the-difference.webp', video: y('M8fBFyw1Z-E') },
  { title: 'من صورة إلى إعلان', cover: '/reels/ai-ad-transformation-reel.webp', video: d('1TBsbV5Rpy2U7OSEmDeGQDomnWRa8yOTt') },
  { title: 'إعلان منتجات — كولاجينا', cover: '/reels/kollagena-product-ad.webp', video: d('1EKjiYupvbwWdRhTjZyftu0Vn7TjgmnRv') },
  { title: 'إعلان عيادة أسنان — خدمات وعروض', cover: '/reels/dental-clinic-promo.webp', video: d('1mNR1MGKT5qsn-OOctuQitEUHCHdvoWQW') },
  { title: 'فيديو تعريفي — مركز طبي', cover: '/reels/medical-center-promo.webp', video: d('1dy1ag2vhDdkYr1WeOqWEDVgOuWofehal') },
  { title: 'إعلان معمل تحاليل — خدمات متكاملة', cover: '/reels/medical-lab-promo.webp', video: d('1xQQ4Gk9-6W7mn_fF-CP7gVIEh3WHBmf_') },
  { title: 'إعلان صيدلية — عروض ومنتجات', cover: '/reels/pharmacy-offers-ad.webp', video: d('1rPb-sxQSKcvA8Ueyl5h53dxVSFryDvm0') },
  { title: 'موشن جرافيك — محتوى تفاعلي', cover: '/reels/social-engagement-motion.webp', video: d('1ctJByGLiDcVmJ3Dj6QVg1xkftN7CeoUK') },
  { title: 'فيديو عقاري — من الإنشاء للتصور النهائي', cover: '/reels/real-estate-design-preview.webp', video: d('1eC7RedegAX-wtS9AnjlCPxD5S49vMAoT') },
  { title: 'فيديو عقاري — شرح المخطط', cover: '/reels/real-estate-floor-plan-video.webp', video: d('1sDsAP3VANYH1f172yT6DLddaww4GvqNu') },
  { title: 'مونتاج عقاري — عرض مشروع', cover: '/reels/real-estate-project-showcase.webp', video: d('1l7FRXYHPVowx1Pm4EM8P6EAuvxFw6_8f') },
  { title: 'مونتاج عقاري', cover: '/reels/real-estate-video-editing.webp', video: d('1_fky4hYW4QhWHgOXsbR3jYV4mUzEouUp') },
  { title: 'مونتاج عقاري — فيلا ومخططاتها', cover: '/reels/real-estate-villa-plans.webp', video: d('1id0ez7n25AaX3y29njR1S4PPNud0nacx') },
  { title: 'مونتاج عقاري — استعراض فيلا', cover: '/reels/real-estate-villa-showcase.webp', video: d('1bKQizJTA-77nJLrEAKJDn0TeWqX2z9XD') },
  { title: 'فيديو عقاري — جولة في فيلا', cover: '/reels/real-estate-villa-tour.webp', video: d('1AQKmjkr2AbVXMJ-N_KCWzLGRUMWPNxuI') },
]

/** Every montage video on the site (films first, then reels). */
export const ALL_MONTAGE: Reel[] = [...FILMS, ...REELS]

export const TOOLS = ['Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects', 'Canva', 'CapCut']

export const STATS = [
  { value: '10+', label: 'سنوات خبرة' },
  { value: '2', label: 'عامان بالسوق السعودي' },
  { value: '20+', label: 'علامة وشريك' },
  { value: '4', label: 'مجالات: هوية، مطبوعات، سوشيال، مونتاج' },
]

export const MAKES = [
  { title: 'هويات بصرية', line: 'هويةٌ تُعرَف من النظرة الأولى' },
  { title: 'مطبوعات', line: 'قوائمُ طعام وملصقات وتفاصيل تُلمَس' },
  { title: 'سوشيال ميديا', line: 'حضورٌ يستوقف المتصفّح' },
  { title: 'مونتاج', line: 'إيقاعٌ يروي الحكاية' },
]

export const SERVICES = [
  { title: 'هوية بصرية', line: 'ألوان وخطوط وتطبيقات تعبر عن شخصية المشروع', out: 'شعار، ألوان، خطوط، دليل استخدام وتطبيقات الهوية.' },
  { title: 'تصميم شعار', line: 'علامة واضحة ومميزة تعبر عن نشاطك', out: 'الشعار بصيغه المناسبة للطباعة والاستخدام الرقمي، ونسخه اللونية.' },
  { title: 'تصميم تغليف', line: 'تصميم يجمع بين شكل المنتج واحتياجات التنفيذ', out: 'تصميم العبوة وملفات التنفيذ على قالب القص المعتمد.' },
  { title: 'تصميم سوشيال ميديا', line: 'محتوى بصري متناسق للحملات والمنتجات', out: 'تصميمات بالمقاسات المتفق عليها، جاهزة للنشر على المنصات.' },
  { title: 'تصميم مطبوعات', line: 'بروفايلات وبروشورات وكروت وملفات جاهزة للطباعة', out: 'ملفات جاهزة للطباعة وفق المقاسات والمواصفات المعتمدة.' },
  { title: 'مونتاج فيديو', line: 'ريلز وإعلانات ومحتوى بصري ومؤثرات حركية', out: 'فيديو نهائي بالمقاسات والصيغ المتفق عليها، مع المعالجة البصرية والصوتية المطلوبة.' },
]

export const PARTNERS = [
  'rewayet-podcast',
  'top-wood',
  'petra', 'vertex', 'kollagena', 'muloha', 'jaddathi', 'pulse', 'sanad', 'shaam', 'nawa', 'rakayez',
  'khobaraa', 'bahri', 'shawarma-hatab', 'hawawshi-art', 'civil-affairs', 'rawahel-alhajj',
  'national-development-agency-libya', 'alalwi', 'airon', 'green-garden', 'jap-cookies', 'shika', 'taalil',
  'taallam-association', 'university-schools', 'ajyal-alkharj-schools', 'asma-almaani-schools', 'forsan-aljazira-schools',
]

/** Intrinsic sizes (avoid layout shift in the marquee) and dark-ink logos that need to turn white on dark. */
export const PARTNER_SIZE: Record<string, [number, number]> = {
  'rewayet-podcast': [1774, 887],
  'top-wood': [1254, 1254],
  'airon': [519, 260],
  'ajyal-alkharj-schools': [243, 228],
  'alalwi': [318, 473],
  'asma-almaani-schools': [205, 297],
  'bahri': [544, 318],
  'civil-affairs': [328, 268],
  'forsan-aljazira-schools': [291, 299],
  'green-garden': [640, 312],
  'hawawshi-art': [640, 187],
  'jaddathi': [523, 523],
  'jap-cookies': [324, 324],
  'khobaraa': [253, 260],
  'kollagena': [317, 306],
  'muloha': [640, 272],
  'national-development-agency-libya': [430, 243],
  'nawa': [291, 240],
  'petra': [149, 240],
  'pulse': [188, 164],
  'rakayez': [285, 207],
  'rawahel-alhajj': [258, 290],
  'sanad': [303, 240],
  'shaam': [572, 237],
  'shawarma-hatab': [640, 459],
  'shika': [164, 234],
  'taalil': [640, 316],
  'taallam-association': [522, 267],
  'university-schools': [209, 209],
  'vertex': [419, 216],
}
export const PARTNER_INK = new Set(['alalwi', 'bahri', 'hawawshi-art', 'muloha', 'nawa', 'shaam', 'shawarma-hatab', 'shika', 'taalil', 'vertex', 'forsan-aljazira-schools'])

export type ChatMessage = { from: 'client' | 'heem'; text: string; time: string }
export type Conversation = { name: string; role: string; screenshot: string; messages: ChatMessage[] }

/** Client messages transcribed from the original WhatsApp screenshots (kept as written). */
export const FEEDBACK: Conversation[] = [
  {
    name: 'Mr/ Abd Alrahman',
    role: 'تعاون مستمر لأكثر من سنة ونصف',
    screenshot: '/feedback/abdulrahman.png',
    messages: [
      { from: 'client', time: '11:03 ص', text: 'من باب من لا يشكر الناس لا يشكر الله، حاب أشكرك على جهودك معي الفترة الماضية أكثر من سنة ونصف، وكل التصاميم أفضل من بعض. وما في وقت أعطيتك ريفرانس وطلبت تصميم لأي براند من البراندات اللي شغال عليها إلا ونفذته أفضل من اللي تخيلته. فشكرًا لك وربي يزيدك من فضله ويحسن ما تسوي ويبارك في وقتك وجهدك 🌹✨' },
      { from: 'heem', time: '11:09 ص', text: 'عجزت أرد والله. سعيد جدًا إن شغلي نال إعجابك، وتشرفت بالتعاون معك خلال الفترة اللي راحت. كلماتك شهادة أعتز بيها جدًا 🌹✨' },
    ],
  },
  {
    name: 'Eng Yosef Elmahdy',
    role: 'الجهاز الوطني للتنمية (NDA) — ليبيا',
    screenshot: '/feedback/yosef-elmahdy-nda.webp',
    messages: [
      { from: 'client', time: '11:57 م', text: 'بسم الله ماشاء الله، الفيديو قوي جدًا واحترافي وأفضل ما كنت متصوره في دماغي. بجد أشكرك على تعبك واهتمامك جدًا بالتفاصيل واحترامك في التعامل.' },
      { from: 'heem', time: '11:59 م', text: 'تسلم يا باشمهندس يوسف، كلامك فرّحني جدًا ❤️ أنا اللي بشكرك على ثقتك، وسعدت جدًا بالشغل معاك على المشروع ده، وإن شاء الله أتشرف دايمًا بالتعاون معاكم 👏❤️' },
    ],
  },
  {
    name: 'Eng Ahmed HSE',
    role: 'عميل مونتاج وتصميم',
    screenshot: '/feedback/60bc5a37fed0588d.jpg',
    messages: [
      { from: 'client', time: '3:59 م', text: 'والله يابني شغلك عالمي ❤️' },
      { from: 'client', time: '3:59 م', text: 'إن شاء الله على المستوى الشخصي في شغل كتير معاك.' },
      { from: 'heem', time: '4:17 م', text: 'حبيبي يا هندسة، شهادة أعتز بيها جدًا ❤️ وإن شاء الله نعمل شغل جامد سوا الفترة الجاية.' },
    ],
  },
  {
    name: 'رسالة عميل',
    role: 'ردًّا على عرض خيارات التصميم',
    screenshot: '/feedback/f2b5a707019b2187.jpg',
    messages: [
      { from: 'client', time: '7:54 ص', text: 'مش كتير بصراحة… شغلك الحالي والأوبشنات التانية عالمية، ماشاء الله تبارك الله.' },
    ],
  },
]

export const PROCESS = [
  { title: 'نفهم مشروعك', line: 'نتحدث عن نشاطك وجمهورك وما تريد تحقيقه.' },
  { title: 'نتفق على التفاصيل', line: 'نحدد نطاق العمل والمخرجات والمدة والتكلفة والمراجعات.' },
  { title: 'ننفّذ ونراجع', line: 'نبدأ التنفيذ، ثم نراجع معًا حتى تسليم العمل وفق الاتفاق.' },
]

export const FAQ = [
  { q: 'كيف أبدأ العمل معك؟', a: 'اختر الخدمة من نموذج «المشروع القادم» واكتب سطرين عن مشروعك، وتوصلني الرسالة مباشرة على واتساب. أو راسلني على الإيميل لو تفضّله.' },
  { q: 'كم تستغرق مدة التنفيذ؟', a: 'تختلف حسب نطاق المشروع. نتفق على المدة بوضوح في مرحلة «نتفق على التفاصيل» قبل بدء التنفيذ.' },
  { q: 'كيف تُحدَّد التكلفة؟', a: 'بحسب الخدمة والمخرجات المطلوبة. بعد ما أفهم مشروعك أرسل لك عرضًا واضحًا يشمل المخرجات والمدة والمراجعات.' },
  { q: 'كم عدد المراجعات؟', a: 'يُحدَّد عدد المراجعات في الاتفاق قبل البدء، ونراجع معًا حتى تسليم العمل وفق ما اتفقنا عليه.' },
  { q: 'هل تعمل مع عملاء خارج مصر؟', a: 'نعم. عملت مع علامات في السعودية وليبيا والإمارات، والتواصل والتسليم يتمّان أونلاين.' },
  { q: 'ما الملفات التي أستلمها في النهاية؟', a: 'ملفات نهائية بالصيغ والمقاسات المتفق عليها، جاهزة للطباعة أو للنشر الرقمي حسب الخدمة.' },
]

export const BRIEF_SERVICES = ['هوية بصرية', 'تصميمات ومطبوعات', 'مونتاج فيديو', 'تعاون مستمر', 'لم أحدد احتياجي بعد']
export const BRIEF_TIMING = ['خلال أسبوع', 'خلال شهر', 'مرن']

export type Course = { id: string; price: number; oldPrice: number; series: string; title: string; line: string; cover: string; tools: string[]; lectures: string[] }
export const COURSES: Course[] = [
  {
    id: 'awal', price: 1000, oldPrice: 1250, series: 'الكورس الأول من 3', title: 'أول الطريق', cover: '/courses/awal.webp', tools: ['Premiere Pro'],
    line: 'من الصفر: مونتاج مع أساسيات التصوير والصوت وكتابة النص. تخرج قادرًا على إنتاج فيديو كامل بنفسك.',
    lectures: ['مدخل إلى عالم المونتاج', 'أساسيات التصوير بالموبايل والكاميرا', 'أساسيات الصوت والتسجيل', 'الكتابة للفيديو: السيناريو والنص', 'أول مشروع مونتاج: القص والترتيب', 'التحويلات والمؤثرات والنصوص', 'تصحيح الألوان والصوت', 'التصدير والنشر: مشروع التخرج'],
  },
  {
    id: 'malameh', price: 1000, oldPrice: 1250, series: 'الكورس الثاني من 3', title: 'ملامح الطريق', cover: '/courses/malameh.webp', tools: ['Photoshop', 'Illustrator'],
    line: 'التصميم الثابت من الصفر: بوستات سوشيال، معالجة صور، شعارات وهوية بصرية، وبورتفوليو متكامل.',
    lectures: ['مدخل إلى التصميم الثابت', 'أساسيات الفوتوشوب', 'التصميم للسوشيال ميديا', 'معالجة الصور وتعديلها', 'مدخل إلى الإلستريتور', 'تصميم الشعارات', 'تصميم الهوية البصرية', 'مشروع التخرج: بورتفوليو متكامل'],
  },
  {
    id: 'rafeeq', price: 1000, oldPrice: 1250, series: 'الكورس الثالث من 3', title: 'رفيق الطريق', cover: '/courses/rafeeq.webp', tools: ['Midjourney', 'Runway', 'ChatGPT'],
    line: 'أدوات الذكاء الاصطناعي للصور والفيديو وتسريع الشغل، وبناء Workflow يدمجها مع أدواتك التقليدية.',
    lectures: ['مدخل إلى الذكاء الاصطناعي للمصممين', 'توليد الصور بالذكاء الاصطناعي', 'تحرير وتعديل الصور بالذكاء الاصطناعي', 'الذكاء الاصطناعي في التصميم والبراندينج', 'توليد وتحرير الفيديو', 'أدوات الإنتاجية والأتمتة', 'بناء Workflow متكامل', 'مشروع التخرج: بورتفوليو بالـ AI'],
  },
]

export const BUNDLE = {
  title: 'الباقة الشاملة: 3 كورسات في باقة واحدة',
  line: 'ابدأ رحلتك في التصميم وصناعة المحتوى بأهم المهارات المطلوبة في سوق العمل، بسعر مميز.',
  items: [
    { title: 'أول الطريق', line: 'المونتاج من الصفر: التصوير والإضاءة والصوت والنصوص والانتقالات، حتى التصدير وتنفيذ مشروعك.' },
    { title: 'ملامح الطريق', line: 'الجرافيك ديزاين: Photoshop وIllustrator، بوستات السوشيال، الشعارات والهويات البصرية.' },
    { title: 'رفيق الطريق', line: 'الذكاء الاصطناعي: البرومبتات، توليد الصور والفيديو والصوت، ودمج الـ AI في شغلك.' },
  ],
  facts: ['3 كورسات متكاملة', '24 محاضرة أونلاين تفاعلية', 'تطبيقات ومشروعات عملية', '3 مجالات تكمل بعضها'],
  price: 2500,
  oldPrice: 3750,
  group: { price: 7000, oldPrice: 11250, save: 4250 },
}

/* Offer ends Tue 5 Jan 2027, 23:59:59 Cairo time (UTC+2), 29 days after launch. After it, every price returns to its old value on its own. */
export const OFFER_END = new Date('2027-01-05T23:59:59+02:00').getTime()
