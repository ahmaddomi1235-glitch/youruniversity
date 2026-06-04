import type { AppStep } from "../../types/appState";
import { prevStep, nextStep, canAccessStep, STEP_LABELS } from "../../types/appState";
import type { AppState } from "../../types/appState";

type StepControlsProps = {
  state:    AppState;
  onBack:   () => void;
  onNext:   () => void;
  onReset:  () => void;
};

export function StepControls({
  state,
  onBack,
  onNext,
  onReset,
}: StepControlsProps) {
  const prev = prevStep(state.currentStep);
  const next = nextStep(state.currentStep);

  const canGoBack = prev !== null;
  const canGoNext = next !== null && canAccessStep(next, state);

  const isLastStep = next === null;

  return (
    <div className="step-controls">
      {/* Reset — always available but visually subdued */}
      <button
        type="button"
        className="ink-button ink-button--ghost ink-button--sm"
        onClick={onReset}
        aria-label="إعادة البدء من الصفحة الأولى"
      >
        إعادة البدء
      </button>

      <div className="step-controls__nav">
        {/* Back */}
        <button
          type="button"
          className="ink-button ink-button--outline"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label={prev ? `العودة إلى ${STEP_LABELS[prev]}` : "لا توجد خطوة سابقة"}
        >
          ← السابق
        </button>

        {/* Next / Finish */}
        {!isLastStep && (
          <button
            type="button"
            className="ink-button ink-button--primary"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label={
              next
                ? `المتابعة إلى ${STEP_LABELS[next]}`
                : "لا توجد خطوة تالية"
            }
            title={
              !canGoNext && next
                ? buildLockedReason(next, state)
                : undefined
            }
          >
            {next ? `${STEP_LABELS[next]} ←` : ""}
          </button>
        )}
      </div>
    </div>
  );
}

function buildLockedReason(step: AppStep, state: AppState): string {
  switch (step) {
    case "technical":
      return `أجب على 15 سؤالًا على الأقل في قسم الشخصية أولًا (لديك حالياً ${state.personalityAnswers.length})`;
    case "myths":
      return `أجب على 30 سؤالًا على الأقل في مرحلة الاستعداد التقني أولًا (لديك حالياً ${state.technicalAnswers.length})`;
    case "results":
      return "أكمل المراحل السابقة للحصول على نتائجك";
    default:
      return "";
  }
}
