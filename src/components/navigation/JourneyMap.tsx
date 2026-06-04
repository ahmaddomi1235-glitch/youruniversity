import type { AppStep } from "../../types/appState";
import { STEP_ORDER, getStepIndex, canAccessStep } from "../../types/appState";
import type { AppState } from "../../types/appState";

type JourneyMapProps = {
  state:       AppState;
  onStepClick: (step: AppStep) => void;
};

type StepStatus = "completed" | "current" | "accessible" | "locked";

// Mission-style phase labels (different from appState STEP_LABELS)
const MISSION_LABELS: Record<AppStep, string> = {
  intro:       "البداية",
  personality: "قراءة التفكير",
  technical:   "اختبار الاستعداد",
  myths:       "كسر الأوهام",
  results:     "الملف التقني",
};

// Short step numbers (1-based, skipping intro)
const STEP_NUM: Record<AppStep, string> = {
  intro:       "0",
  personality: "1",
  technical:   "2",
  myths:       "3",
  results:     "4",
};

function getStepStatus(step: AppStep, state: AppState): StepStatus {
  const stepIdx    = getStepIndex(step);
  const currentIdx = getStepIndex(state.currentStep);
  if (step === state.currentStep)       return "current";
  if (stepIdx < currentIdx)            return "completed";
  if (canAccessStep(step, state))      return "accessible";
  return "locked";
}

// Steps visible in the tracker (exclude intro)
const TRACKER_STEPS: AppStep[] = STEP_ORDER.filter(s => s !== "intro");

export function JourneyMap({ state, onStepClick }: JourneyMapProps) {
  return (
    <nav className="mission-tracker" aria-label="مراحل الاختبار">
      <ol className="mission-tracker__list">
        {TRACKER_STEPS.map((step, idx) => {
          const status   = getStepStatus(step, state);
          const canClick = status !== "locked";
          const isDone   = status === "completed";
          const isFirst  = idx === 0;

          return [
            !isFirst && (
              <li
                key={`connector-${step}`}
                className={`mission-tracker__connector${isDone ? " mission-tracker__connector--done" : ""}`}
                aria-hidden
              />
            ),
            <li key={step} className="mission-tracker__item">
              <button
                type="button"
                className={`mission-node mission-node--${status}`}
                onClick={() => canClick && onStepClick(step)}
                disabled={!canClick}
                aria-current={step === state.currentStep ? "step" : undefined}
                aria-label={`${MISSION_LABELS[step]} — ${
                  status === "completed" ? "مكتمل" :
                  status === "current"   ? "الخطوة الحالية" :
                  status === "locked"    ? "مقفل" : "متاح"
                }`}
              >
                <span className="mission-node__dot" aria-hidden>
                  {isDone ? "✓" : STEP_NUM[step]}
                </span>
                <span>{MISSION_LABELS[step]}</span>
              </button>
            </li>,
          ];
        })}
      </ol>
    </nav>
  );
}
