import type { MajorId, ProfileId } from "../data/types";

// ─── Input types ──────────────────────────────────────────────────────────────

/** One answered personality question. `profile` comes from the chosen choice. */
export type PersonalityAnswer = {
  questionId: string; // "pq-01"
  choiceId:   string; // "pq-01-a"
  profile:    ProfileId;
};

/**
 * One answered technical-readiness question.
 * `score` is the raw response-scale value (0 = lost, 3 = excited).
 */
export type TechnicalAnswer = {
  questionId: string;
  major:      MajorId;
  score:      0 | 1 | 2 | 3;
};

/**
 * One myth/reality card the student reacted to.
 * `believed` = true means the student said they held that misconception.
 */
export type MythAnswer = {
  itemId:   string;
  major:    MajorId;
  believed: boolean;
};

/** All three answer sets bundled as the single argument to calculateFinalResults. */
export type ScoringInput = {
  personalityAnswers: PersonalityAnswer[];
  technicalAnswers:   TechnicalAnswer[];
  mythAnswers:        MythAnswer[];
};

// ─── Intermediate score shapes ────────────────────────────────────────────────

/** Each profile gets a score 0-100 representing % of personality answers mapped to it. */
export type PersonalityScores = Record<ProfileId, number>;

/** Each major gets a score 0-100 from technical-readiness questions. */
export type TechnicalScores = Record<MajorId, number>;

// ─── Output type ─────────────────────────────────────────────────────────────

export type FinalResult = {
  /** The dominant thinking profile derived from personality answers. */
  thinkingProfile: {
    id:         ProfileId;
    arabicName: string;
    score:      number; // 0-100
  };
  /** Top 3 recommended majors, sorted descending by combined score. */
  topMajors: {
    major:  MajorId;
    score:  number; // 0-100 combined weighted score
    reason: string; // Arabic explanation
  }[];
  /** How decisive the top recommendation is. */
  confidence: "low" | "medium" | "high";
  /** Arabic advisory notes when something unusual was detected. */
  warnings: string[];
  /** Number of myths the student said they believed (fed to UI for correction display). */
  mythCorrectionCount: number;
};

// ─── Scoring constants ────────────────────────────────────────────────────────

const PERSONALITY_WEIGHT = 0.45; // 45 % of final major score
const TECHNICAL_WEIGHT   = 0.45; // 45 %
const MYTH_WEIGHT        = 0.10; // 10 % (myth awareness bonus)

const MAX_SCORE_PER_TECHNICAL_Q = 3; // "excited" response = 3 points

const CONFIDENCE_HIGH_THRESHOLD   = 15; // gap between 1st and 2nd
const CONFIDENCE_MEDIUM_THRESHOLD = 7;

// Minimum personality answers before a low-response warning is issued
const MIN_PERSONALITY_ANSWERS_FOR_QUALITY = 20;

// Threshold below which a "low technical interest" warning fires for the top major
const LOW_TECHNICAL_SCORE_THRESHOLD = 30;

// How many myths believed triggers a myth-awareness warning
const HIGH_MYTH_COUNT_THRESHOLD = 4;

// ─── Arabic display labels ────────────────────────────────────────────────────

const PROFILE_ARABIC: Record<ProfileId, string> = {
  builder:      "عقل البنّاء",
  predictor:    "عقل المتنبئ",
  investigator: "عقل المحقق",
  translator:   "عقل المترجم",
  organizer:    "عقل المنظّم",
};

const MAJOR_ARABIC: Record<MajorId, string> = {
  cs:               "علم الحاسوب",
  ai:               "الذكاء الاصطناعي",
  cybersecurity:    "الأمن السيبراني",
  data_science:     "علم البيانات",
  cis:              "نظم المعلومات الحاسوبية",
  mis:              "نظم المعلومات الإدارية",
  bi:               "ذكاء الأعمال",
  game_development: "تطوير الألعاب",
};

// ─── Profile → Major personality weight matrix ────────────────────────────────
//
// For each major we define which thinking profiles contribute to its
// personality score and in what proportion.
// Weights MUST sum to 1.0 per major (they are already normalised).
//
// Derivation follows the relatedProfiles declared in majors.ts and
// relatedMajors in profiles.ts:
//   cs           ← builder (only)
//   ai           ← predictor (primary) + builder (secondary)
//   cybersecurity← investigator (only)
//   data_science ← predictor (primary) + organizer (secondary)
//   cis          ← translator (primary) + organizer (secondary)
//   mis          ← organizer (primary) + translator (secondary)
//   bi           ← organizer (primary) + predictor (secondary)

const MAJOR_PERSONALITY_WEIGHTS: Record<
  MajorId,
  Partial<Record<ProfileId, number>>
> = {
  cs:               { builder: 1.00 },
  ai:               { predictor: 0.70, builder: 0.30 },
  cybersecurity:    { investigator: 1.00 },
  data_science:     { predictor: 0.75, organizer: 0.25 },
  cis:              { translator: 0.75, organizer: 0.25 },
  mis:              { organizer: 0.65, translator: 0.35 },
  bi:               { organizer: 0.60, predictor: 0.40 },
  game_development: { builder: 0.80, investigator: 0.20 },
};

// The single profile that most strongly drives each major (used for reason text)
const MAJOR_PRIMARY_PROFILE: Record<MajorId, ProfileId> = {
  cs:               "builder",
  ai:               "predictor",
  cybersecurity:    "investigator",
  data_science:     "predictor",
  cis:              "translator",
  mis:              "organizer",
  bi:               "organizer",
  game_development: "builder",
};

const ALL_MAJORS: MajorId[] = [
  "cs", "ai", "cybersecurity", "data_science", "cis", "mis", "bi", "game_development",
];

const ALL_PROFILES: ProfileId[] = [
  "builder", "predictor", "investigator", "translator", "organizer",
];

// ─── Pure helpers ─────────────────────────────────────────────────────────────

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function clamp(n: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, n));
}

function zeroPersonality(): PersonalityScores {
  return { builder: 0, predictor: 0, investigator: 0, translator: 0, organizer: 0 };
}

function zeroTechnical(): TechnicalScores {
  return { cs: 0, ai: 0, cybersecurity: 0, data_science: 0, cis: 0, mis: 0, bi: 0, game_development: 0 };
}

// ─── 1. calculatePersonalityScores ───────────────────────────────────────────
//
// Each personality answer contributes 1 point to exactly one profile.
// The final score for each profile = (count / totalAnswered) × 100,
// giving the percentage of answers mapped to that profile.
// Because all profiles share the same denominator, the five scores always
// sum to 100 (or 0 if no answers).

export function calculatePersonalityScores(
  answers: PersonalityAnswer[]
): PersonalityScores {
  const raw: Record<ProfileId, number> = {
    builder: 0, predictor: 0, investigator: 0, translator: 0, organizer: 0,
  };

  if (answers.length === 0) return raw;

  for (const a of answers) {
    if (a.profile && (a.profile in raw)) {
      raw[a.profile]++;
    }
  }

  const total = answers.length;
  const out = zeroPersonality();
  for (const p of ALL_PROFILES) {
    out[p] = round2(clamp((raw[p] / total) * 100, 0, 100));
  }
  return out;
}

// ─── 2. calculateTechnicalScores ─────────────────────────────────────────────
//
// Each technical answer contributes 0-3 points to exactly one major.
// The final score per major = (sum of scores) / (answered questions × 3) × 100.
// Majors with no answers receive 0 — the calling code should handle this as
// "not measured" rather than "no interest".

export function calculateTechnicalScores(
  answers: TechnicalAnswer[]
): TechnicalScores {
  const rawSum: Record<MajorId, number>  = zeroTechnical();
  const count:  Record<MajorId, number>  = zeroTechnical();

  for (const a of answers) {
    if (a.major && (a.major in rawSum)) {
      rawSum[a.major] += clamp(a.score, 0, MAX_SCORE_PER_TECHNICAL_Q);
      count[a.major]++;
    }
  }

  const out = zeroTechnical();
  for (const m of ALL_MAJORS) {
    const maxPossible = count[m] * MAX_SCORE_PER_TECHNICAL_Q;
    out[m] = maxPossible === 0
      ? 0
      : round2(clamp((rawSum[m] / maxPossible) * 100, 0, 100));
  }
  return out;
}

// ─── 3. calculateMythScore ────────────────────────────────────────────────────
//
// For each major: mythAwareness = (myths shown − myths believed) / myths shown × 100.
// Score 100 = student believed zero myths (perfect awareness).
// Score 0   = student believed every myth shown.
// This is used as the myth-layer contribution: a fully myth-aware student
// gets the full 10% bonus; one who held every misconception gets 0%.

export type MythScoreResult = {
  /** Per-major myth-awareness score 0-100. */
  perMajor:         Record<MajorId, number>;
  /** Overall myth-awareness score 0-100 across all majors. */
  overallAwareness: number;
  /** Raw count of myths the student said they believed. */
  believedCount:    number;
};

export function calculateMythScore(answers: MythAnswer[]): MythScoreResult {
  const seenTotal: Record<MajorId, number>    = zeroTechnical();
  const believedMap: Record<MajorId, number>  = zeroTechnical();
  let   totalBelieved = 0;

  for (const a of answers) {
    if (a.major && (a.major in seenTotal)) {
      seenTotal[a.major]++;
      if (a.believed) {
        believedMap[a.major]++;
        totalBelieved++;
      }
    }
  }

  // Default to 100 (full awareness) for any major not shown during the session
  const perMajor = { cs: 100, ai: 100, cybersecurity: 100, data_science: 100, cis: 100, mis: 100, bi: 100, game_development: 100 } as Record<MajorId, number>;

  for (const m of ALL_MAJORS) {
    const seen = seenTotal[m];
    if (seen > 0) {
      perMajor[m] = round2(clamp(((seen - believedMap[m]) / seen) * 100, 0, 100));
    }
  }

  const totalSeen = answers.length;
  const overallAwareness = totalSeen === 0
    ? 100
    : round2(clamp(((totalSeen - totalBelieved) / totalSeen) * 100, 0, 100));

  return { perMajor, overallAwareness, believedCount: totalBelieved };
}

// ─── Reason generator ─────────────────────────────────────────────────────────
//
// Produces a short, honest Arabic sentence explaining why this major scored
// well. The text varies based on whether the personality match or the
// technical enthusiasm was the stronger driver.

function buildReason(
  major:             MajorId,
  personalityScores: PersonalityScores,
  technicalScore:    number
): string {
  const primaryProfile = MAJOR_PRIMARY_PROFILE[major];
  const profileScore   = personalityScores[primaryProfile];
  const highTech       = technicalScore >= 65;
  const highPersonality = profileScore >= 25; // 25% of answers → clear leaning

  const REASONS: Record<MajorId, { both: string; personality: string; technical: string; weak: string }> = {
    cs: {
      both:        "عقلك البنّاء وحماسك تجاه المفاهيم التقنية لـ" + MAJOR_ARABIC["cs"] + " يجعله خيارًا قويًا ومتوازنًا.",
      personality: "ميلك لبناء الحلول خطوة بخطوة وفهم كيف تعمل الأنظمة يتوافق مع طبيعة " + MAJOR_ARABIC["cs"] + ".",
      technical:   "تفاعلك الإيجابي مع مفاهيم " + MAJOR_ARABIC["cs"] + " التقنية يُشير إلى ارتياح حقيقي مع طبيعة هذا التخصص.",
      weak:        MAJOR_ARABIC["cs"] + " مسار يستحق الاستكشاف إذا وجدت متعة في التفكير المنطقي وحل المشاكل بشكل منهجي.",
    },
    ai: {
      both:        "ميلك لاكتشاف الأنماط وحماسك تجاه مفاهيم " + MAJOR_ARABIC["ai"] + " يجعله مسارًا مناسبًا وواعدًا.",
      personality: "قدرتك على رؤية الأنماط والتنبؤ بالنتائج تتوافق مع جوهر " + MAJOR_ARABIC["ai"] + ".",
      technical:   "تفاعلك مع مفاهيم " + MAJOR_ARABIC["ai"] + " يُظهر ارتياحًا واضحًا مع طريقة التفكير التي يتطلبها.",
      weak:        MAJOR_ARABIC["ai"] + " مسار واعد يستحق الاستكشاف، لكنه يتطلب أساسًا رياضيًا قويًا يُبنى تدريجيًا.",
    },
    cybersecurity: {
      both:        "طبيعتك الاستقصائية وتفاعلك مع مفاهيم " + MAJOR_ARABIC["cybersecurity"] + " يجعله مسارًا ملائمًا لأسلوب تفكيرك.",
      personality: "ميلك لاكتشاف ما وراء الأشياء وملاحظة التفاصيل غير المعتادة يتوافق مع جوهر " + MAJOR_ARABIC["cybersecurity"] + ".",
      technical:   "ارتياحك مع المفاهيم التقنية لـ" + MAJOR_ARABIC["cybersecurity"] + " يُشير إلى استعداد حقيقي لهذا المسار.",
      weak:        MAJOR_ARABIC["cybersecurity"] + " يناسب من يحب التساؤل والبحث عن أسباب خفية — استكشف مزيدًا من مفاهيمه قبل اتخاذ القرار.",
    },
    data_science: {
      both:        "حبك لاكتشاف الأنماط وتفاعلك مع مفاهيم " + MAJOR_ARABIC["data_science"] + " يجعله مسارًا يستحق الجدية.",
      personality: "قدرتك على رؤية الأنماط والمقارنة بين المعطيات تجعلك مؤهلًا لعالم " + MAJOR_ARABIC["data_science"] + ".",
      technical:   "تفاعلك مع أسئلة " + MAJOR_ARABIC["data_science"] + " يُظهر ارتياحًا مع أسلوب التفكير التحليلي الذي يتطلبه.",
      weak:        MAJOR_ARABIC["data_science"] + " مسار مثير يجمع الإحصاء والبرمجة — تعرّف أكثر على طبيعته اليومية قبل الاختيار.",
    },
    cis: {
      both:        "قدرتك على فهم احتياجات الناس وتحويلها لحلول، مع تفاعلك مع مفاهيم " + MAJOR_ARABIC["cis"] + "، يجعله مسارًا متوازنًا.",
      personality: "ميلك لفهم ما يحتاجه الناس وترجمته لحلول فعلية يجعل " + MAJOR_ARABIC["cis"] + " مسارًا طبيعيًا لأسلوب تفكيرك.",
      technical:   "ارتياحك مع الجانب التقني لـ" + MAJOR_ARABIC["cis"] + " يُعطيك قاعدة جيدة لبناء مهاراتك في تحليل الأنظمة.",
      weak:        MAJOR_ARABIC["cis"] + " يجمع التقنية بفهم احتياجات الناس — إذا أحببت الاثنين معًا فهذا المسار يستحق الاهتمام.",
    },
    mis: {
      both:        "تفكيرك التنظيمي وتفاعلك مع مفاهيم " + MAJOR_ARABIC["mis"] + " يجعله مسارًا مناسبًا لكيفية تعاملك مع المشاكل.",
      personality: "ميلك لتنظيم الأمور وتحسين كفاءة العمليات يجعل " + MAJOR_ARABIC["mis"] + " مسارًا يتوافق مع أسلوبك في التفكير.",
      technical:   "فهمك لكيفية استخدام التقنية في دعم القرارات يتطابق مع جوهر ما يدرسه طالب " + MAJOR_ARABIC["mis"] + ".",
      weak:        MAJOR_ARABIC["mis"] + " يناسب من يرى التقنية أداةً لتحسين المؤسسات — تعرّف على خطته الدراسية بتعمق قبل اختياره.",
    },
    bi: {
      both:        "تفكيرك التحليلي وارتياحك مع مفاهيم " + MAJOR_ARABIC["bi"] + " يجعله مسارًا يتوافق مع طريقتك في قراءة الواقع.",
      personality: "قدرتك على تنظيم المعلومات واستخلاص الرؤى منها تجعل " + MAJOR_ARABIC["bi"] + " مسارًا يناسب أسلوب تفكيرك.",
      technical:   "تفاعلك مع مفاهيم " + MAJOR_ARABIC["bi"] + " يُشير إلى اهتمام حقيقي بتحويل البيانات إلى قرارات.",
      weak:        MAJOR_ARABIC["bi"] + " مسار يجمع البيانات والأعمال — إذا أحببت القصص التي تحكيها الأرقام فهو يستحق الاستكشاف.",
    },
    game_development: {
      both:        "عقلك البنّاء وحماسك تجاه مفاهيم " + MAJOR_ARABIC["game_development"] + " يجعله مسارًا يستحق المتابعة بجدية.",
      personality: "ميلك لبناء الحلول خطوة بخطوة وفهم كيف تعمل الأنظمة يتوافق مع طبيعة " + MAJOR_ARABIC["game_development"] + ".",
      technical:   "تفاعلك مع مفاهيم " + MAJOR_ARABIC["game_development"] + " يُشير إلى استعداد حقيقي لعالم صناعة الألعاب.",
      weak:        MAJOR_ARABIC["game_development"] + " يجمع البرمجة والتصميم والفيزياء — استكشف مزيدًا من مفاهيمه قبل اتخاذ قرارك.",
    },
  };

  const r = REASONS[major];
  if (highPersonality && highTech) return r.both;
  if (highPersonality)            return r.personality;
  if (highTech)                   return r.technical;
  return r.weak;
}

// ─── Warning generator ────────────────────────────────────────────────────────

function buildWarnings(
  personalityAnswers: PersonalityAnswer[],
  technicalScores:   TechnicalScores,
  mythResult:        MythScoreResult,
  topMajor:          MajorId,
  confidence:        "low" | "medium" | "high"
): string[] {
  const warnings: string[] = [];

  // Warn when the top recommendation is not decisive
  if (confidence === "low") {
    warnings.push(
      "نتائجك متقاربة بين عدة تخصصات. ننصحك بالاطلاع على مسارات التخصصات المقترحة بتعمق قبل اتخاذ قرارك النهائي."
    );
  }

  // Warn when very few personality questions were answered
  if (personalityAnswers.length < MIN_PERSONALITY_ANSWERS_FOR_QUALITY) {
    warnings.push(
      "أجبت على عدد محدود من أسئلة الشخصية. كلما أكملت أسئلة أكثر، كانت النتيجة أدق وأكثر موثوقية."
    );
  }

  // Warn when technical enthusiasm for the top major is low despite it topping the list
  if (technicalScores[topMajor] < LOW_TECHNICAL_SCORE_THRESHOLD) {
    warnings.push(
      `مستوى تفاعلك مع المحتوى التقني لـ${MAJOR_ARABIC[topMajor]} جاء منخفضًا نسبيًا. نقترح الاطلاع على خطته الدراسية بعناية للتأكد من أن طبيعة الدراسة فيه تناسبك.`
    );
  }

  // Warn when all technical scores are low (student may be early in their exploration)
  const avgTech =
    ALL_MAJORS.reduce((s, m) => s + technicalScores[m], 0) / ALL_MAJORS.length;
  if (avgTech < 25) {
    warnings.push(
      "مستوى الراحة مع المحتوى التقني جاء منخفضًا بشكل عام. هذا لا يعني عدم الأهلية — قد يعني أنك تحتاج مزيدًا من التعرض لهذه المجالات قبل اتخاذ قرارك."
    );
  }

  // Warn when many myths were believed
  if (mythResult.believedCount >= HIGH_MYTH_COUNT_THRESHOLD) {
    warnings.push(
      `لاحظنا أنك تبنّيت ${mythResult.believedCount} مفاهيم مغلوطة عن التخصصات. راجع قسم "الأسطورة والحقيقة" بعناية لتصحيح توقعاتك قبل التسجيل.`
    );
  }

  return warnings;
}

// ─── 4. calculateFinalResults ─────────────────────────────────────────────────
//
// Pipeline:
//   1. Compute personality scores (0-100 per profile).
//   2. Compute technical scores  (0-100 per major).
//   3. Compute myth awareness    (0-100 per major, 100 = no myths believed).
//   4. For each major combine:
//        finalScore = personalityContrib × 0.45
//                   + technicalScore    × 0.45
//                   + mythAwareness     × 0.10
//      where personalityContrib is a weighted sum of relevant profiles (0-100).
//   5. Sort majors, pick top 3, determine confidence, generate reasons + warnings.

export function calculateFinalResults(input: ScoringInput): FinalResult {
  const { personalityAnswers, technicalAnswers, mythAnswers } = input;

  // ── Step 1: raw intermediate scores ───────────────────────────────────────
  const pScores  = calculatePersonalityScores(personalityAnswers);
  const tScores  = calculateTechnicalScores(technicalAnswers);
  const mythData = calculateMythScore(mythAnswers);

  // ── Step 2: personality contribution per major ─────────────────────────────
  //
  // For each major we take a weighted average of the relevant profile scores.
  // Because MAJOR_PERSONALITY_WEIGHTS sums to 1.0 per major, the result is
  // already on the 0-100 scale.

  const personalityContrib: Record<MajorId, number> = zeroTechnical();
  for (const major of ALL_MAJORS) {
    const weights = MAJOR_PERSONALITY_WEIGHTS[major];
    let contrib = 0;
    for (const [profile, weight] of Object.entries(weights) as [ProfileId, number][]) {
      contrib += (pScores[profile] ?? 0) * weight;
    }
    personalityContrib[major] = round2(clamp(contrib, 0, 100));
  }

  // ── Step 3: combine into final major scores ────────────────────────────────

  const finalScores: Record<MajorId, number> = zeroTechnical();
  for (const major of ALL_MAJORS) {
    finalScores[major] = round2(clamp(
      personalityContrib[major]     * PERSONALITY_WEIGHT +
      tScores[major]                * TECHNICAL_WEIGHT   +
      (mythData.perMajor[major] ?? 100) * MYTH_WEIGHT,
      0,
      100
    ));
  }

  // ── Step 4: rank majors ────────────────────────────────────────────────────

  const ranked = ALL_MAJORS
    .map(m => ({ major: m, score: finalScores[m] }))
    .sort((a, b) => b.score - a.score);

  const top3 = ranked.slice(0, 3);

  // ── Step 5: confidence ─────────────────────────────────────────────────────

  const gap = top3[0].score - (top3[1]?.score ?? top3[0].score);
  const confidence: "low" | "medium" | "high" =
    gap >= CONFIDENCE_HIGH_THRESHOLD   ? "high"   :
    gap >= CONFIDENCE_MEDIUM_THRESHOLD ? "medium" : "low";

  // ── Step 6: dominant thinking profile ─────────────────────────────────────
  //
  // Simply the profile with the highest percentage of personality answers.

  const topProfileId = (Object.entries(pScores) as [ProfileId, number][])
    .reduce((best, cur) => (cur[1] > best[1] ? cur : best))[0];

  // ── Step 7: assemble result ────────────────────────────────────────────────

  const topMajors = top3.map(({ major, score }) => ({
    major,
    score,
    reason: buildReason(major, pScores, tScores[major]),
  }));

  const warnings = buildWarnings(
    personalityAnswers,
    tScores,
    mythData,
    top3[0].major,
    confidence
  );

  return {
    thinkingProfile: {
      id:         topProfileId,
      arabicName: PROFILE_ARABIC[topProfileId],
      score:      round2(pScores[topProfileId]),
    },
    topMajors,
    confidence,
    warnings,
    mythCorrectionCount: mythData.believedCount,
  };
}
