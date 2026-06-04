import type { ThinkingProfile } from "./types";

export const PROFILES: Record<string, ThinkingProfile> = {
  builder: {
    id: "builder",
    labelAr: "عقل البنّاء",
    nameEn: "The Builder",
    taglineAr: "يرى المشكلة كلبنات يمكن تفكيكها وإعادة بنائها.",
    descriptionAr:
      "تفكيرك منظّم ومنطقي — تحب أن تفهم كيف تعمل الأشياء من الداخل. " +
      "عندما تواجه مشكلة، تبحث أولًا عن القواعد التي تحكمها، ثم تبني الحل خطوة بخطوة. " +
      "تجد متعة حقيقية في البناء من الصفر، وتشعر بالرضا حين ترى نظامًا يعمل بشكل مثالي بفضل جهدك.",
    relatedMajors: ["cs", "ai", "game_development"],
    primaryMajor: "cs",
  },

  predictor: {
    id: "predictor",
    labelAr: "عقل المتنبئ",
    nameEn: "The Predictor",
    taglineAr: "يرى الأنماط قبل أن يراها الآخرون.",
    descriptionAr:
      "عقلك يبحث دائمًا عن التكرار والانتظام في كل ما حولك. " +
      "تلاحظ أن بعض الأشياء تحدث بشكل متكرر، وتسأل نفسك: لماذا؟ وماذا سيحدث بعد ذلك؟ " +
      "تستمتع بمقارنة الأرقام والبيانات، وتشعر بإثارة خاصة حين تصحّ توقعاتك.",
    relatedMajors: ["ai", "data_science", "bi"],
    primaryMajor: "ai",
  },

  investigator: {
    id: "investigator",
    labelAr: "عقل المحقق",
    nameEn: "The Investigator",
    taglineAr: "يرى ما لا يُفترض أن يُرى.",
    descriptionAr:
      "لا تقبل الأشياء كما هي — عقلك يسأل دائمًا: ما الذي يُخفى هنا؟ " +
      "تلاحظ التفاصيل الغريبة والسلوكيات المشبوهة التي يتجاهلها الآخرون. " +
      "تجد متعة في فك الألغاز والوصول إلى الحقيقة خلف الأحداث، ولا تهدأ حتى تجد الجواب.",
    relatedMajors: ["cybersecurity"],
    primaryMajor: "cybersecurity",
  },

  translator: {
    id: "translator",
    labelAr: "عقل المترجم",
    nameEn: "The Translator",
    taglineAr: "يحول احتياجات الناس إلى أنظمة تعمل.",
    descriptionAr:
      "لديك قدرة نادرة على فهم ما يريده الناس، حتى حين لا يُعبّرون عنه بوضوح. " +
      "تفكر في الحلول من منظور المستخدم أولًا، وتجيد ترجمة المتطلبات البشرية إلى خطوات تقنية. " +
      "تشعر بالرضا حين يستخدم شخص ما نظامًا صممته، ويقول: 'هذا بالضبط ما كنت أحتاجه!'",
    relatedMajors: ["cis", "mis"],
    primaryMajor: "cis",
  },

  organizer: {
    id: "organizer",
    labelAr: "عقل المنظّم",
    nameEn: "The Organizer",
    taglineAr: "يرى الفوضى ويتخيل النظام الأمثل الذي يحل محلها.",
    descriptionAr:
      "تزعجك الأنظمة غير الفعّالة والعمليات المهدرة للوقت. " +
      "عقلك يرصد دائمًا كيف يمكن تحسين الأمور: تقليل الخطوات الزائدة، وتحسين القرارات، ورفع كفاءة الفرق. " +
      "تستمتع بوضع الهياكل التي تجعل المؤسسات تعمل بشكل أذكى وأسرع.",
    relatedMajors: ["mis", "bi"],
    primaryMajor: "mis",
  },
} as const;

export const PROFILES_LIST = Object.values(PROFILES);
