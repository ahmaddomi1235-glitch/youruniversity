import type { ProfileId } from "./types";

export type PersonalityQuestion = {
  id: string;
  layer: "personality";
  title: string;
  scenario: string;
  choices: {
    id: string;
    text: string;
    profile: ProfileId;
    weight: 1;
  }[];
};

export const PERSONALITY_QUESTIONS: PersonalityQuestion[] = [
  {
    id: "p001",
    layer: "personality",
    title: "موقف غامض",
    scenario: "دخلت غرفة فيها شيء واضح أنه تغيّر، لكن لا أحد يعرف ماذا تغيّر. ماذا تفعل أولًا؟",
    choices: [
      { id: "a", text: "أعيد ترتيب المشهد في رأسي خطوة خطوة.", profile: "builder", weight: 1 },
      { id: "b", text: "أبحث عن الأشياء التي لا تشبه النمط المعتاد.", profile: "predictor", weight: 1 },
      { id: "c", text: "أفتش عن تفصيل صغير قد يكشف ما حدث.", profile: "investigator", weight: 1 },
      { id: "d", text: "أسأل الموجودين كيف لاحظوا التغيير.", profile: "translator", weight: 1 },
      { id: "e", text: "أفكر كيف أثر هذا التغيير على سير المكان.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p002",
    layer: "personality",
    title: "لعبة جديدة",
    scenario: "بدأت لعبة لا تعرف قوانينها. بعد أول عشر دقائق، أكثر شيء يشدك هو:",
    choices: [
      { id: "a", text: "فهم القواعد التي تحكم اللعبة.", profile: "builder", weight: 1 },
      { id: "b", text: "ملاحظة الطريقة التي تتكرر فيها الأحداث.", profile: "predictor", weight: 1 },
      { id: "c", text: "اكتشاف الطرق غير المتوقعة للفوز.", profile: "investigator", weight: 1 },
      { id: "d", text: "فهم كيف يتصرف اللاعبون الآخرون.", profile: "translator", weight: 1 },
      { id: "e", text: "تحديد أفضل خطة لإدارة الموارد والوقت.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p003",
    layer: "personality",
    title: "فريق متأخر",
    scenario: "فريقك متأخر في تسليم مشروع. ما أول شيء تحاول فهمه؟",
    choices: [
      { id: "a", text: "أين تعطلت خطوات العمل بالضبط.", profile: "builder", weight: 1 },
      { id: "b", text: "هل التأخير يتكرر بنفس الشكل كل مرة.", profile: "predictor", weight: 1 },
      { id: "c", text: "هل يوجد سبب مخفي لم ينتبه له أحد.", profile: "investigator", weight: 1 },
      { id: "d", text: "هل كل شخص فهم المطلوب منه بشكل صحيح.", profile: "translator", weight: 1 },
      { id: "e", text: "كيف نعيد توزيع المهام حتى ننجز أسرع.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p004",
    layer: "personality",
    title: "قصة ناقصة",
    scenario: "قرأت قصة ناقصة النهاية. أكثر شيء تريد معرفته:",
    choices: [
      { id: "a", text: "كيف كانت الأحداث ستترتب منطقيًا.", profile: "builder", weight: 1 },
      { id: "b", text: "ما النهاية الأكثر احتمالًا بناءً على ما سبق.", profile: "predictor", weight: 1 },
      { id: "c", text: "ما السر الذي أخفاه الكاتب طوال القصة.", profile: "investigator", weight: 1 },
      { id: "d", text: "كيف كانت الشخصيات ستفهم بعضها.", profile: "translator", weight: 1 },
      { id: "e", text: "ما القرار الذي كان سيغير مسار القصة.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p005",
    layer: "personality",
    title: "خطة سفر",
    scenario: "أصدقاؤك يريدون رحلة، وكل شخص يريد شيئًا مختلفًا. أنت غالبًا:",
    choices: [
      { id: "a", text: "أقسم الرحلة إلى خطوات واضحة.", profile: "builder", weight: 1 },
      { id: "b", text: "أقارن الخيارات وأتوقع الأنسب للجميع.", profile: "predictor", weight: 1 },
      { id: "c", text: "أبحث عن المشاكل التي قد تظهر فجأة.", profile: "investigator", weight: 1 },
      { id: "d", text: "أفهم ما يريده كل شخص فعلًا.", profile: "translator", weight: 1 },
      { id: "e", text: "أرتب الميزانية والوقت والمسؤوليات.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p006",
    layer: "personality",
    title: "قرار صعب",
    scenario: "أمامك خياران، وكلاهما له إيجابيات وسلبيات. كيف تقرر؟",
    choices: [
      { id: "a", text: "أبني مقارنة واضحة بين الخطوات والنتائج.", profile: "builder", weight: 1 },
      { id: "b", text: "أبحث عن مؤشرات تساعدني أتوقع النتيجة.", profile: "predictor", weight: 1 },
      { id: "c", text: "أركز على الخطر الذي قد لا يظهر من البداية.", profile: "investigator", weight: 1 },
      { id: "d", text: "أفكر بمن سيتأثر بهذا القرار وكيف.", profile: "translator", weight: 1 },
      { id: "e", text: "أختار القرار الذي يحسن الصورة العامة على المدى الأطول.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p007",
    layer: "personality",
    title: "شيء لا يعمل",
    scenario: "شيء أمامك لا يعمل كما يجب. رد فعلك الطبيعي:",
    choices: [
      { id: "a", text: "أفككه ذهنيًا لأعرف أي جزء لا يعمل.", profile: "builder", weight: 1 },
      { id: "b", text: "أقارن بين حالته الآن وحالته عندما كان يعمل.", profile: "predictor", weight: 1 },
      { id: "c", text: "أبحث عن علامة صغيرة تكشف سبب العطل.", profile: "investigator", weight: 1 },
      { id: "d", text: "أسأل من استخدمه وماذا حدث معه.", profile: "translator", weight: 1 },
      { id: "e", text: "أفكر كيف نمنع هذا التعطل مرة أخرى.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p008",
    layer: "personality",
    title: "نقاش طويل",
    scenario: "في نقاش طويل، أكثر شيء تلاحظه هو:",
    choices: [
      { id: "a", text: "هل الكلام مرتب وله منطق واضح.", profile: "builder", weight: 1 },
      { id: "b", text: "النقاط التي تتكرر عند أكثر من شخص.", profile: "predictor", weight: 1 },
      { id: "c", text: "التناقضات أو التفاصيل التي لا تركب.", profile: "investigator", weight: 1 },
      { id: "d", text: "سبب اختلاف الناس في فهم نفس الموضوع.", profile: "translator", weight: 1 },
      { id: "e", text: "كيف يمكن تحويل النقاش إلى قرار عملي.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p009",
    layer: "personality",
    title: "تحدي جديد",
    scenario: "أعطاك أحدهم تحديًا جديدًا. أكثر شيء يجعلك تكمله للنهاية:",
    choices: [
      { id: "a", text: "أنه يحتاج بناء حل واضح من الصفر.", profile: "builder", weight: 1 },
      { id: "b", text: "أنه يحتاج اكتشاف نمط أو علاقة.", profile: "predictor", weight: 1 },
      { id: "c", text: "أنه يحتوي لغزًا أو سببًا مخفيًا.", profile: "investigator", weight: 1 },
      { id: "d", text: "أنه مرتبط بفهم الناس واحتياجاتهم.", profile: "translator", weight: 1 },
      { id: "e", text: "أنه يحسن طريقة عمل شيء كامل.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p010",
    layer: "personality",
    title: "معلومة كثيرة",
    scenario: "أمامك كمية كبيرة من المعلومات المتفرقة. أول شيء تفعله:",
    choices: [
      { id: "a", text: "أرتبها في مجموعات واضحة.", profile: "builder", weight: 1 },
      { id: "b", text: "أبحث عن تكرارات وعلاقات بينها.", profile: "predictor", weight: 1 },
      { id: "c", text: "أبحث عن معلومة غريبة قد تغير الفهم كله.", profile: "investigator", weight: 1 },
      { id: "d", text: "أحاول فهم من يحتاج هذه المعلومات ولماذا.", profile: "translator", weight: 1 },
      { id: "e", text: "أحولها إلى قرار أو خطة عمل.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p011",
    layer: "personality",
    title: "مشكلة بين أشخاص",
    scenario: "صار سوء فهم بين مجموعة أشخاص. أنت تميل إلى:",
    choices: [
      { id: "a", text: "ترتيب الأحداث لمعرفة أين بدأ الخلل.", profile: "builder", weight: 1 },
      { id: "b", text: "ملاحظة إن كان هذا النوع من المشاكل يتكرر.", profile: "predictor", weight: 1 },
      { id: "c", text: "البحث عن الشيء الذي لم يقله أحد بوضوح.", profile: "investigator", weight: 1 },
      { id: "d", text: "فهم وجهة نظر كل طرف.", profile: "translator", weight: 1 },
      { id: "e", text: "اقتراح طريقة تمنع تكرار المشكلة.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p012",
    layer: "personality",
    title: "اختيار الأفضل",
    scenario: "أمامك عدة حلول لمشكلة واحدة. الحل الذي يجذبك أكثر هو:",
    choices: [
      { id: "a", text: "الحل الأكثر ترتيبًا وقابلية للتنفيذ.", profile: "builder", weight: 1 },
      { id: "b", text: "الحل المبني على توقع ذكي لما سيحدث.", profile: "predictor", weight: 1 },
      { id: "c", text: "الحل الذي يعالج السبب الخفي لا العرض الظاهر.", profile: "investigator", weight: 1 },
      { id: "d", text: "الحل الذي يناسب الناس الذين سيستخدمونه.", profile: "translator", weight: 1 },
      { id: "e", text: "الحل الذي يحسن الأداء العام للجميع.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p013",
    layer: "personality",
    title: "مشروع جماعي",
    scenario: "في مشروع جماعي، الدور الذي تأخذه غالبًا بدون تخطيط:",
    choices: [
      { id: "a", text: "أبني الهيكل وأقسم العمل.", profile: "builder", weight: 1 },
      { id: "b", text: "أتوقع أين سننجح وأين سنتعطل.", profile: "predictor", weight: 1 },
      { id: "c", text: "أراجع التفاصيل حتى لا نُفاجأ لاحقًا.", profile: "investigator", weight: 1 },
      { id: "d", text: "أفهم كل شخص وأقرب وجهات النظر.", profile: "translator", weight: 1 },
      { id: "e", text: "أتابع الوقت والقرار والنتيجة النهائية.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p014",
    layer: "personality",
    title: "منافسة",
    scenario: "دخلت منافسة. أكثر شيء تركز عليه:",
    choices: [
      { id: "a", text: "بناء خطة واضحة خطوة بخطوة.", profile: "builder", weight: 1 },
      { id: "b", text: "قراءة أسلوب المنافسين وتوقع حركتهم.", profile: "predictor", weight: 1 },
      { id: "c", text: "اكتشاف نقطة ضعف لا ينتبه لها أحد.", profile: "investigator", weight: 1 },
      { id: "d", text: "فهم الجمهور أو الحكام وما يهمهم.", profile: "translator", weight: 1 },
      { id: "e", text: "إدارة الفريق والوقت والموارد.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p015",
    layer: "personality",
    title: "تعلم شيء جديد",
    scenario: "عندما تتعلم شيئًا جديدًا، الطريقة الأقرب لك:",
    choices: [
      { id: "a", text: "أفهم الأساس ثم أبني عليه.", profile: "builder", weight: 1 },
      { id: "b", text: "أرى أمثلة كثيرة حتى ألاحظ النمط.", profile: "predictor", weight: 1 },
      { id: "c", text: "أجربه بطرق مختلفة حتى أعرف حدوده.", profile: "investigator", weight: 1 },
      { id: "d", text: "أحتاج أن أفهم أين سأستخدمه في الواقع.", profile: "translator", weight: 1 },
      { id: "e", text: "أربطه بهدف واضح أو نتيجة عملية.", profile: "organizer", weight: 1 }
    ]
  },
  {
    id: "p016",
    layer: "personality",
    title: "بعد انتهاء المشكلة",
    scenario: "بعد حل مشكلة كبيرة، أكثر شيء يهمك أن تعرفه:",
    choices: [
      { id: "a", text: "ما الطريقة التي جعلت الحل يعمل.", profile: "builder", weight: 1 },
      { id: "b", text: "هل يمكن توقع المشكلة قبل حدوثها لاحقًا.", profile: "predictor", weight: 1 },
      { id: "c", text: "ما العلامة التي كان يجب أن نلاحظها مبكرًا.", profile: "investigator", weight: 1 },
      { id: "d", text: "هل الحل كان مناسبًا للناس الذين تأثروا.", profile: "translator", weight: 1 },
      { id: "e", text: "كيف نغير الطريقة حتى لا تتكرر المشكلة.", profile: "organizer", weight: 1 }
    ]
  }
];

export const PERSONALITY_QUESTION_COUNT = PERSONALITY_QUESTIONS.length;
