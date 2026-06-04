import type {
  PersonalityAnswer,
  TechnicalAnswer,
  MythAnswer,
} from "../lib/scoring";
import type { AdaptiveSessionState } from "../lib/adaptiveEngine";

// ─── Step identifiers ─────────────────────────────────────────────────────────

export type AppStep =
  | "intro"
  | "personality"
  | "technical"
  | "myths"
  | "results";

export const STEP_ORDER: AppStep[] = [
  "intro",
  "personality",
  "technical",
  "myths",
  "results",
];

export const STEP_LABELS: Record<AppStep, string> = {
  intro:       "المقدمة",
  personality: "أسلوبك في التفكير",
  technical:   "الاستعداد التقني",
  myths:       "الأسطورة والحقيقة",
  results:     "النتائج",
};

// ─── Minimum answers required to unlock each step ────────────────────────────
//
// These thresholds are intentionally lenient: we want the student to try
// enough questions to get a meaningful signal, not to force completion.

export const STEP_UNLOCK_RULES = {
  // Personality: 16 questions, need at least 15 to unlock technical
  technicalUnlockMin:  15,
  // Technical: 40 questions (5 per major × 8 majors), need at least 30 to unlock myths
  mythsUnlockMin:      30,
  // Results: both phases must be substantially complete
  resultsPersonalityMin: 15,
  resultsTechnicalMin:   30,
} as const;

// ─── Core app state ───────────────────────────────────────────────────────────

export type AppState = {
  currentStep: AppStep;
  personalityAnswers: PersonalityAnswer[];
  technicalAnswers:   TechnicalAnswer[];
  mythAnswers:        MythAnswer[];
  /** Which steps the user has visited at least once (for journey-map display). */
  visitedSteps: AppStep[];
  /** ISO timestamp of when the student first started. */
  startedAt: string | null;
  /** Adaptive session state: controls which questions are shown to this student. */
  adaptiveSession: AdaptiveSessionState | null;
};

export const INITIAL_STATE: AppState = {
  currentStep:        "intro",
  personalityAnswers: [],
  technicalAnswers:   [],
  mythAnswers:        [],
  visitedSteps:       ["intro"],
  startedAt:          null,
  adaptiveSession:    null,
};

// ─── Step accessibility helper ────────────────────────────────────────────────

export function canAccessStep(step: AppStep, state: AppState): boolean {
  const {
    technicalUnlockMin,
    mythsUnlockMin,
    resultsPersonalityMin,
    resultsTechnicalMin,
  } = STEP_UNLOCK_RULES;

  switch (step) {
    case "intro":
    case "personality":
      return true;

    case "technical":
      return state.personalityAnswers.length >= technicalUnlockMin;

    case "myths":
      return state.technicalAnswers.length >= mythsUnlockMin;

    case "results":
      return (
        state.personalityAnswers.length >= resultsPersonalityMin &&
        state.technicalAnswers.length   >= resultsTechnicalMin
      );
  }
}

export function getStepIndex(step: AppStep): number {
  return STEP_ORDER.indexOf(step);
}

/** True when the step comes before currentStep in the journey. */
export function isStepBehind(step: AppStep, currentStep: AppStep): boolean {
  return getStepIndex(step) < getStepIndex(currentStep);
}

/** Next step in the sequence, or null if already at the last step. */
export function nextStep(current: AppStep): AppStep | null {
  const idx = getStepIndex(current);
  return idx < STEP_ORDER.length - 1 ? STEP_ORDER[idx + 1] ?? null : null;
}

/** Previous step in the sequence, or null if already at the first step. */
export function prevStep(current: AppStep): AppStep | null {
  const idx = getStepIndex(current);
  return idx > 0 ? STEP_ORDER[idx - 1] ?? null : null;
}
