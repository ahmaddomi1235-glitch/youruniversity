import type { MajorId } from "./types";

export type TechnicalQuestion = {
  id: string;
  layer: "technical";
  major: MajorId;
  title: string;
  scenario: string;
  difficulty: "easy" | "medium";
  studentPrompt: string;
};

// ─── Computer Science ─────────────────────────────────────────────────────────

const CS_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_cs_001",
    layer: "technical",
    major: "cs",
    title: "بحث أسرع",
    scenario: "عندك مليون اسم في قائمة، والبرنامج يبحث عن اسم معين بطريقة تفحص كل الأسماء واحدًا واحدًا. المطلوب التفكير بطريقة تجعل البحث أسرع بكثير.",
    difficulty: "easy",
    studentPrompt: "هل يثير اهتمامك التفكير في طريقة البحث نفسها، وليس فقط كتابة الكود؟"
  },
  {
    id: "t_cs_002",
    layer: "technical",
    major: "cs",
    title: "برنامج بطيء",
    scenario: "برنامج يعمل بشكل صحيح، لكنه يصبح بطيئًا جدًا عندما يزيد عدد المستخدمين. تحتاج أن تفهم أين يضيع الوقت داخل البرنامج.",
    difficulty: "medium",
    studentPrompt: "هل تستمتع بتحليل سبب البطء وتحسين طريقة عمل البرنامج؟"
  },
  {
    id: "t_cs_003",
    layer: "technical",
    major: "cs",
    title: "اختيار بنية مناسبة",
    scenario: "تريد تخزين تعليقات المستخدمين. هل تضعها في قائمة عادية، أم جدول، أم شكل يسمح بالبحث والفرز بسرعة؟ الاختيار يؤثر على سرعة البرنامج لاحقًا.",
    difficulty: "medium",
    studentPrompt: "هل يهمك فهم كيف يؤثر تنظيم المعلومات على أداء الحل؟"
  },
  {
    id: "t_cs_004",
    layer: "technical",
    major: "cs",
    title: "خطأ منطقي",
    scenario: "الكود لا يعطي خطأ، لكنه يعطي نتيجة غير صحيحة. المشكلة ليست في اللغة، بل في ترتيب الخطوات والمنطق.",
    difficulty: "easy",
    studentPrompt: "هل تحب تتبع المنطق خطوة خطوة حتى تكتشف أين انحرف الحل؟"
  },
  {
    id: "t_cs_005",
    layer: "technical",
    major: "cs",
    title: "أكثر من حل",
    scenario: "لديك ثلاث طرق لحل نفس المشكلة. كلها تعمل، لكن واحدة أسرع، واحدة أوضح، وواحدة تستخدم ذاكرة أقل.",
    difficulty: "medium",
    studentPrompt: "هل يثير اهتمامك مقارنة الحلول واختيار الأفضل حسب الموقف؟"
  },
];

// ─── Artificial Intelligence ──────────────────────────────────────────────────

const AI_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_ai_001",
    layer: "technical",
    major: "ai",
    title: "حاسوب يتعلم من الصور",
    scenario: "لديك آلاف الصور المصنفة إلى تفاح وبرتقال وموز. تريد أن يتعلم الحاسوب من الأمثلة حتى يتعرف على صورة جديدة.",
    difficulty: "easy",
    studentPrompt: "هل يثير اهتمامك كيف يتعلم الحاسوب من الأمثلة بدل أن نكتب له كل قاعدة يدويًا؟"
  },
  {
    id: "t_ai_002",
    layer: "technical",
    major: "ai",
    title: "نموذج يخطئ",
    scenario: "نموذج يتوقع هل الطالب سينجح أو يرسب، لكنه يخطئ في بعض الحالات. تحتاج أن تعرف هل المشكلة في البيانات، أو طريقة التدريب، أو اختيار النموذج.",
    difficulty: "medium",
    studentPrompt: "هل تحب فكرة تحسين النموذج تدريجيًا بعد فهم سبب أخطائه؟"
  },
  {
    id: "t_ai_003",
    layer: "technical",
    major: "ai",
    title: "فهم النصوص",
    scenario: "عندك آلاف التعليقات العربية، وتريد نظامًا يميز هل التعليق إيجابي، سلبي، ساخر، أو غاضب.",
    difficulty: "medium",
    studentPrompt: "هل يثير اهتمامك جعل الحاسوب يفهم اللغة والمعنى من النصوص؟"
  },
  {
    id: "t_ai_004",
    layer: "technical",
    major: "ai",
    title: "توصية ذكية",
    scenario: "منصة تعليمية تريد اقتراح درس مناسب لكل طالب بناءً على مستواه، أخطائه السابقة، والوقت الذي يقضيه في التعلم.",
    difficulty: "medium",
    studentPrompt: "هل تحب فكرة بناء نظام يتخذ اقتراحات ذكية بناءً على سلوك المستخدم؟"
  },
  {
    id: "t_ai_005",
    layer: "technical",
    major: "ai",
    title: "تمييز صوت",
    scenario: "تريد نظامًا يحول كلام الطالب إلى نص، لكنه يحتاج التعامل مع لهجات مختلفة وضجيج في الخلفية.",
    difficulty: "medium",
    studentPrompt: "هل يثير اهتمامك كيف تتعامل الأنظمة الذكية مع الصوت واللغة؟"
  },
];

// ─── Cybersecurity ────────────────────────────────────────────────────────────

const CYBERSECURITY_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_cyber_001",
    layer: "technical",
    major: "cybersecurity",
    title: "دخول مشبوه",
    scenario: "حساب طالب دخل للنظام الساعة 3 فجرًا من جهاز جديد، وبعدها تم تنزيل ملفات كثيرة خلال دقائق.",
    difficulty: "easy",
    studentPrompt: "هل يثير اهتمامك تحليل هل هذا سلوك طبيعي أم محاولة اختراق؟"
  },
  {
    id: "t_cyber_002",
    layer: "technical",
    major: "cybersecurity",
    title: "رابط مزيف",
    scenario: "وصلت رسالة فيها رابط يشبه موقعًا رسميًا، لكن هناك حرف مختلف في العنوان. المستخدمون قد يضغطون عليه دون ملاحظة.",
    difficulty: "easy",
    studentPrompt: "هل تحب الانتباه للتفاصيل الصغيرة التي تكشف الخطر؟"
  },
  {
    id: "t_cyber_003",
    layer: "technical",
    major: "cybersecurity",
    title: "سجل أحداث طويل",
    scenario: "لديك ملف فيه آلاف محاولات الدخول للنظام. بين السطور قد توجد محاولة واحدة غريبة تكشف بداية هجوم.",
    difficulty: "medium",
    studentPrompt: "هل عندك صبر للبحث عن أثر صغير داخل سجل كبير؟"
  },
  {
    id: "t_cyber_004",
    layer: "technical",
    major: "cybersecurity",
    title: "صلاحيات زائدة",
    scenario: "موظف عادي يستطيع الوصول إلى ملفات لا يحتاجها في عمله. النظام يعمل، لكن الصلاحيات غير مضبوطة.",
    difficulty: "medium",
    studentPrompt: "هل يهمك فهم كيف يمكن لخطأ بسيط في الصلاحيات أن يتحول إلى خطر؟"
  },
  {
    id: "t_cyber_005",
    layer: "technical",
    major: "cybersecurity",
    title: "كلمة مرور ضعيفة",
    scenario: "نظام يسمح بكلمات مرور سهلة مثل 123456، ولا يمنع المحاولات المتكررة. هذا يفتح بابًا لهجمات التخمين.",
    difficulty: "easy",
    studentPrompt: "هل يثير اهتمامك التفكير في كيف نحمي الأنظمة من أخطاء متوقعة؟"
  },
];

// ─── Data Science ─────────────────────────────────────────────────────────────

const DATA_SCIENCE_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_data_001",
    layer: "technical",
    major: "data_science",
    title: "أرقام بدون تفسير",
    scenario: "مبيعات متجر زادت في شهر وانخفضت في شهر آخر، لكن لا أحد يعرف السبب. لديك بيانات الطلبات، الوقت، المنتجات، والخصومات.",
    difficulty: "easy",
    studentPrompt: "هل تحب تحويل الأرقام إلى تفسير واضح؟"
  },
  {
    id: "t_data_002",
    layer: "technical",
    major: "data_science",
    title: "تنظيف بيانات",
    scenario: "ملف البيانات يحتوي أسماء مكررة، تواريخ بصيغ مختلفة، قيم ناقصة، وأخطاء إدخال. قبل أي تحليل يجب تنظيفه.",
    difficulty: "easy",
    studentPrompt: "هل عندك صبر لترتيب البيانات قبل استخراج النتائج؟"
  },
  {
    id: "t_data_003",
    layer: "technical",
    major: "data_science",
    title: "توقع انسحاب الطلاب",
    scenario: "جامعة تريد معرفة الطلاب الأكثر احتمالًا للانسحاب بناءً على الحضور، العلامات، التأخير، والتفاعل مع المنصة.",
    difficulty: "medium",
    studentPrompt: "هل يثير اهتمامك استخدام البيانات للتوقع قبل حدوث المشكلة؟"
  },
  {
    id: "t_data_004",
    layer: "technical",
    major: "data_science",
    title: "علاقة غير واضحة",
    scenario: "تلاحظ أن الطلاب الذين يدرسون في وقت معين يحصلون على نتائج أفضل. تحتاج أن تعرف هل هذه علاقة حقيقية أم مجرد صدفة.",
    difficulty: "medium",
    studentPrompt: "هل تحب اختبار العلاقات بين الأشياء بدل الاكتفاء بالانطباع؟"
  },
  {
    id: "t_data_005",
    layer: "technical",
    major: "data_science",
    title: "نتيجة مضللة",
    scenario: "تقرير يقول إن الأداء تحسن، لكن عند تقسيم البيانات حسب الفئة يظهر أن بعض الفئات تراجعت كثيرًا.",
    difficulty: "medium",
    studentPrompt: "هل يهمك كشف القصة الحقيقية خلف المتوسطات والأرقام العامة؟"
  },
];

// ─── Computer Information Systems ─────────────────────────────────────────────

const CIS_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_cis_001",
    layer: "technical",
    major: "cis",
    title: "نظام لا يستخدمه أحد",
    scenario: "شركة اشترت نظامًا جديدًا، لكنه فشل لأن الموظفين لا يستخدمونه. النظام يعمل تقنيًا، لكنه لا يناسب طريقة عملهم.",
    difficulty: "easy",
    studentPrompt: "هل يهمك فهم احتياجات المستخدمين قبل اختيار أو بناء النظام؟"
  },
  {
    id: "t_cis_002",
    layer: "technical",
    major: "cis",
    title: "طلب غير واضح",
    scenario: "عميل يقول: أريد نظامًا يسهل الشغل. هذه جملة عامة جدًا، وتحتاج تحويلها إلى متطلبات واضحة قابلة للتنفيذ.",
    difficulty: "easy",
    studentPrompt: "هل تحب تحويل الكلام العام إلى مواصفات واضحة؟"
  },
  {
    id: "t_cis_003",
    layer: "technical",
    major: "cis",
    title: "فجوة بين المستخدم والمطور",
    scenario: "المستخدم يطلب شيئًا، والمطور يفهم شيئًا آخر. النتيجة نظام صحيح تقنيًا لكنه لا يحل المشكلة الحقيقية.",
    difficulty: "medium",
    studentPrompt: "هل يثير اهتمامك الوقوف بين المستخدم والتقنية لتقريب الفهم؟"
  },
  {
    id: "t_cis_004",
    layer: "technical",
    major: "cis",
    title: "رسم خطوات العمل",
    scenario: "قبل بناء نظام تسجيل، تحتاج فهم خطوات العمل: من يقدم الطلب، من يوافق، أين يحدث التأخير، وما البيانات المطلوبة.",
    difficulty: "easy",
    studentPrompt: "هل تحب رسم وفهم طريقة العمل قبل التفكير بالحل التقني؟"
  },
  {
    id: "t_cis_005",
    layer: "technical",
    major: "cis",
    title: "نظام مناسب للمؤسسة",
    scenario: "مؤسستان تريدان نظامًا مشابهًا، لكن طريقة العمل والموظفين والقواعد مختلفة. الحل الجيد يجب أن يناسب كل مؤسسة.",
    difficulty: "medium",
    studentPrompt: "هل يهمك تكييف النظام حسب احتياج المؤسسة وليس استخدام حل واحد للجميع؟"
  },
];

// ─── Management Information Systems ──────────────────────────────────────────

const MIS_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_mis_001",
    layer: "technical",
    major: "mis",
    title: "قرار فرع جديد",
    scenario: "مدير يريد معرفة هل يفتح فرعًا جديدًا. لديه تقارير مبيعات، تكاليف، عدد عملاء، ومخاطر محتملة.",
    difficulty: "easy",
    studentPrompt: "هل يهمك كيف تساعد الأنظمة الإدارة على اتخاذ قرار أفضل؟"
  },
  {
    id: "t_mis_002",
    layer: "technical",
    major: "mis",
    title: "إجراء بطيء",
    scenario: "طلب بسيط داخل مؤسسة يحتاج توقيع خمسة أشخاص ويأخذ أسبوعين. المطلوب فهم كيف تقلل التقنية الوقت والازدواجية.",
    difficulty: "easy",
    studentPrompt: "هل تحب تحسين سير العمل داخل المؤسسات باستخدام التقنية؟"
  },
  {
    id: "t_mis_003",
    layer: "technical",
    major: "mis",
    title: "أدوات كثيرة بلا نتيجة",
    scenario: "شركة تستخدم أنظمة كثيرة، لكن الأداء لم يتحسن. تحتاج معرفة هل المشكلة في الأدوات، أم في طريقة استخدامها، أم في القرارات.",
    difficulty: "medium",
    studentPrompt: "هل يثير اهتمامك ربط التقنية بالأداء الإداري؟"
  },
  {
    id: "t_mis_004",
    layer: "technical",
    major: "mis",
    title: "معلومة للإدارة",
    scenario: "الإدارة لا تحتاج كل التفاصيل التقنية، بل تحتاج ملخصًا واضحًا يساعدها تعرف ماذا يحدث وماذا يجب أن تقرر.",
    difficulty: "easy",
    studentPrompt: "هل تحب تحويل التفاصيل إلى معلومات مفيدة لصاحب القرار؟"
  },
  {
    id: "t_mis_005",
    layer: "technical",
    major: "mis",
    title: "تحول رقمي",
    scenario: "مؤسسة تريد الانتقال من معاملات ورقية إلى أنظمة رقمية. التحدي ليس التقنية فقط، بل تدريب الموظفين وتغيير طريقة العمل.",
    difficulty: "medium",
    studentPrompt: "هل يهمك جانب التغيير والتنظيم عند إدخال التقنية في مؤسسة؟"
  },
];

// ─── Business Intelligence ────────────────────────────────────────────────────

const BI_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_bi_001",
    layer: "technical",
    major: "bi",
    title: "لوحة مؤشرات",
    scenario: "مدير لا يريد قراءة 20 تقريرًا. يريد شاشة واحدة تعرض المبيعات، الأداء، التنبيهات، وأكثر الأقسام تأخرًا.",
    difficulty: "easy",
    studentPrompt: "هل تحب تحويل المعلومات إلى لوحة واضحة تساعد على القرار؟"
  },
  {
    id: "t_bi_002",
    layer: "technical",
    major: "bi",
    title: "رقم يخفي قصة",
    scenario: "المبيعات ارتفعت، لكن الأرباح انخفضت. تحتاج بناء تقرير يوضح السبب الحقيقي خلف هذا التناقض.",
    difficulty: "medium",
    studentPrompt: "هل يهمك اكتشاف القصة خلف المؤشرات؟"
  },
  {
    id: "t_bi_003",
    layer: "technical",
    major: "bi",
    title: "مؤشرات أداء",
    scenario: "مؤسسة تريد متابعة رضا العملاء، سرعة الإنجاز، الأخطاء، والتكاليف أسبوعيًا بدل انتظار نهاية السنة.",
    difficulty: "easy",
    studentPrompt: "هل تحب بناء مؤشرات تكشف التحسن أو التراجع بسرعة؟"
  },
  {
    id: "t_bi_004",
    layer: "technical",
    major: "bi",
    title: "تقرير مختلف لكل شخص",
    scenario: "المدير المالي يحتاج أرقامًا، مدير العمليات يحتاج وقت الإنجاز، ومدير التسويق يحتاج سلوك العملاء. نفس البيانات تخدم أكثر من شخص.",
    difficulty: "medium",
    studentPrompt: "هل يهمك تصميم معلومات مناسبة لكل صاحب قرار؟"
  },
  {
    id: "t_bi_005",
    layer: "technical",
    major: "bi",
    title: "تنبيه قبل المشكلة",
    scenario: "بدل أن يكتشف المدير المشكلة بعد شهر، تريد لوحة تنبهه مبكرًا عندما تبدأ المؤشرات بالنزول.",
    difficulty: "medium",
    studentPrompt: "هل تحب فكرة المؤشرات التي تنبه المؤسسة قبل أن تكبر المشكلة؟"
  },
];

// ─── Game Development ─────────────────────────────────────────────────────────

const GAME_DEVELOPMENT_QUESTIONS: TechnicalQuestion[] = [
  {
    id: "t_game_001",
    layer: "technical",
    major: "game_development",
    title: "قفزة اللاعب",
    scenario: "في لعبة بسيطة، القفزة تعمل تقنيًا، لكن اللاعب يشعر أنها ثقيلة أو غير ممتعة. تحتاج تعديل السرعة والجاذبية والتوقيت.",
    difficulty: "easy",
    studentPrompt: "هل يثير اهتمامك تحسين إحساس اللاعب داخل اللعبة؟"
  },
  {
    id: "t_game_002",
    layer: "technical",
    major: "game_development",
    title: "عدو يطارد اللاعب",
    scenario: "تريد صنع عدو يطارد اللاعب عندما يقترب، يتوقف عند منطقة آمنة، ويعود لمكانه إذا ابتعد اللاعب.",
    difficulty: "medium",
    studentPrompt: "هل تحب بناء سلوكيات تفاعلية داخل عالم لعبة؟"
  },
  {
    id: "t_game_003",
    layer: "technical",
    major: "game_development",
    title: "مرحلة سهلة جدًا",
    scenario: "صممت مرحلة، لكن اللاعبين ينهونها بسرعة ولا يشعرون بالتحدي. تحتاج تعديل العقبات والمكافآت والوقت.",
    difficulty: "easy",
    studentPrompt: "هل يهمك تصميم تجربة لعب ممتعة ومتوازنة؟"
  },
  {
    id: "t_game_004",
    layer: "technical",
    major: "game_development",
    title: "تصادم غير منطقي",
    scenario: "الشخصية تمر أحيانًا من الجدار أو تعلق في الأرض. المشكلة في التصادم والفيزياء داخل اللعبة.",
    difficulty: "medium",
    studentPrompt: "هل تستمتع بحل مشاكل الحركة والفيزياء داخل بيئة تفاعلية؟"
  },
  {
    id: "t_game_005",
    layer: "technical",
    major: "game_development",
    title: "شعور الفوز",
    scenario: "اللعبة تعمل، لكن الفوز لا يعطي شعورًا قويًا. تحتاج تعديل الصوت، التوقيت، التأثيرات، وصعوبة المرحلة حتى يشعر اللاعب بالإنجاز.",
    difficulty: "easy",
    studentPrompt: "هل يهمك بناء تجربة تجعل اللاعب يشعر بالحماس والإنجاز؟"
  },
];

// ─── Aggregated exports ───────────────────────────────────────────────────────

export const TECHNICAL_QUESTIONS_BY_MAJOR: Record<string, TechnicalQuestion[]> = {
  cs:               CS_QUESTIONS,
  ai:               AI_QUESTIONS,
  cybersecurity:    CYBERSECURITY_QUESTIONS,
  data_science:     DATA_SCIENCE_QUESTIONS,
  cis:              CIS_QUESTIONS,
  mis:              MIS_QUESTIONS,
  bi:               BI_QUESTIONS,
  game_development: GAME_DEVELOPMENT_QUESTIONS,
};

export const TECHNICAL_QUESTIONS: TechnicalQuestion[] = [
  ...CS_QUESTIONS,
  ...AI_QUESTIONS,
  ...CYBERSECURITY_QUESTIONS,
  ...DATA_SCIENCE_QUESTIONS,
  ...CIS_QUESTIONS,
  ...MIS_QUESTIONS,
  ...BI_QUESTIONS,
  ...GAME_DEVELOPMENT_QUESTIONS,
];

export const TECHNICAL_QUESTION_COUNT = TECHNICAL_QUESTIONS.length;
