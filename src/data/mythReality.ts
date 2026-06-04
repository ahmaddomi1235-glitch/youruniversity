import type { MajorId } from "./types";

export type MythRealityItem = {
  id: string;
  major: MajorId;
  myth: string;
  reality: string;
  severity: "low" | "medium" | "high";
};

export const MYTH_REALITY_ITEMS: MythRealityItem[] = [
  {
    id: "m001",
    major: "ai",
    myth: "إذا دخلت الذكاء الاصطناعي سأبدأ ببناء أدوات مثل ChatGPT من أول سنة.",
    reality: "غالبًا ستبدأ ببرمجة، رياضيات، إحصاء، هياكل بيانات، وقواعد بيانات قبل الوصول إلى التعلم الآلي والنماذج المتقدمة.",
    severity: "high"
  },
  {
    id: "m002",
    major: "cybersecurity",
    myth: "الأمن السيبراني يعني أنني سأتعلم الاختراق مباشرة.",
    reality: "قبل الاختراق الأخلاقي ستحتاج فهم الشبكات، أنظمة التشغيل، البرمجة، التشفير، والتحليل. الاختراق جزء من المجال وليس كله.",
    severity: "high"
  },
  {
    id: "m003",
    major: "cs",
    myth: "علم الحاسوب يعني تعلم لغات برمجة فقط.",
    reality: "علم الحاسوب أعمق من اللغات. ستدرس منطق، خوارزميات، هياكل بيانات، أنظمة تشغيل، وقواعد لفهم كيف تُبنى الحلول.",
    severity: "medium"
  },
  {
    id: "m004",
    major: "data_science",
    myth: "علم البيانات يعني رسم charts وتقارير جميلة.",
    reality: "جزء كبير من علم البيانات هو تنظيف البيانات، فهم المشكلة، التحليل الإحصائي، وبناء استنتاجات يمكن الوثوق بها.",
    severity: "medium"
  },
  {
    id: "m005",
    major: "cis",
    myth: "CIS هو نسخة أسهل من CS.",
    reality: "CIS تخصص مختلف، يركز على تحليل احتياجات المؤسسات والمستخدمين وتحويلها إلى أنظمة تقنية مناسبة.",
    severity: "high"
  },
  {
    id: "m006",
    major: "mis",
    myth: "MIS إدارة فقط ولا علاقة له بالتقنية.",
    reality: "MIS يربط الإدارة بالتقنية، ويركز على كيف تساعد الأنظمة في تحسين القرارات وسير العمل داخل المؤسسات.",
    severity: "high"
  },
  {
    id: "m007",
    major: "bi",
    myth: "ذكاء الأعمال مجرد داشبورد ورسوم بيانية.",
    reality: "BI يهتم بتحويل بيانات المؤسسة إلى مؤشرات وقرارات. الداشبورد هو الواجهة فقط، وليس كل المجال.",
    severity: "medium"
  },
  {
    id: "m008",
    major: "game_development",
    myth: "تطوير الألعاب يعني أنني سأقضي وقتي ألعب ألعاب.",
    reality: "تطوير الألعاب يعني برمجة، فيزياء، تصميم مراحل، حل مشاكل، وتجربة مستخدم. اللعب جزء صغير من الاختبار وليس العمل كله.",
    severity: "high"
  },
  {
    id: "m009",
    major: "ai",
    myth: "إذا لم أكن عبقري رياضيات فلا يمكنني دخول AI.",
    reality: "تحتاج استعدادًا للرياضيات والإحصاء، لكن يمكنك بناء مستواك تدريجيًا. المشكلة ليست أن تكون عبقريًا، بل أن تكون صبورًا.",
    severity: "medium"
  },
  {
    id: "m010",
    major: "cybersecurity",
    myth: "مشاهدة فيديوهات اختراق تعني أن التخصص مناسب لي.",
    reality: "الفضول مهم، لكن الدراسة والعمل يتطلبان تحليلًا طويلًا، فهمًا عميقًا للأنظمة، وتوثيقًا وانضباطًا، وليس إثارة فقط.",
    severity: "medium"
  }
];

export const MYTH_REALITY_BY_MAJOR: Record<string, MythRealityItem[]> = {
  cs:               MYTH_REALITY_ITEMS.filter(i => i.major === "cs"),
  ai:               MYTH_REALITY_ITEMS.filter(i => i.major === "ai"),
  cybersecurity:    MYTH_REALITY_ITEMS.filter(i => i.major === "cybersecurity"),
  data_science:     MYTH_REALITY_ITEMS.filter(i => i.major === "data_science"),
  cis:              MYTH_REALITY_ITEMS.filter(i => i.major === "cis"),
  mis:              MYTH_REALITY_ITEMS.filter(i => i.major === "mis"),
  bi:               MYTH_REALITY_ITEMS.filter(i => i.major === "bi"),
  game_development: MYTH_REALITY_ITEMS.filter(i => i.major === "game_development"),
};

export const MYTH_REALITY_COUNT = MYTH_REALITY_ITEMS.length;
