import { useState } from "react";
import { selectPersonalityQuestions } from "../lib/adaptiveEngine";
import type { PersonalityAnswer } from "../lib/scoring";
import type { AppState } from "../types/appState";
import { STEP_UNLOCK_RULES } from "../types/appState";

type PersonalityStepProps = {
  state:    AppState;
  answers:  PersonalityAnswer[];
  onAnswer: (answer: PersonalityAnswer) => void;
  onNext:   () => void;
};

export function PersonalityStep({ state, answers, onAnswer, onNext }: PersonalityStepProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction,    setDirection]    = useState<"forward" | "backward">("forward");
  const [showComplete, setShowComplete] = useState(false);

  const seed      = state.adaptiveSession?.personalitySeed ?? "default";
  const questions = selectPersonalityQuestions(seed);
  const total     = questions.length;
  const answeredIds   = new Set(answers.map(a => a.questionId));
  const answeredCount = answeredIds.size;

  const q            = questions[currentIndex];
  const currentAns   = answers.find(a => a.questionId === q.id);
  const isAnswered   = currentAns !== undefined;
  const isLast       = currentIndex === total - 1;
  const canProceed   = answeredCount >= STEP_UNLOCK_RULES.technicalUnlockMin;

  function handleNext() {
    if (isLast) { setShowComplete(true); return; }
    setDirection("forward");
    setCurrentIndex(i => i + 1);
  }

  function handlePrev() {
    if (currentIndex === 0) return;
    setDirection("backward");
    setCurrentIndex(i => i - 1);
  }

  // ── Phase complete screen ────────────────────────────────────────────
  if (showComplete) {
    return (
      <div className="phase-shell">
        <div className="phase-complete">
          <div className="phase-complete__check" aria-hidden>✓</div>
          <p className="phase-complete__phase">مرحلة قراءة التفكير</p>
          <h2 className="phase-complete__title">تم بناء أول صورة عن طريقة تفكيرك</h2>
          <p className="phase-complete__msg">
            حللنا إجاباتك واستخلصنا نمط تفكيرك. الخطوة القادمة تقيس استعدادك للتخصصات.
          </p>

          <div className="phase-complete__stats">
            <div className="phase-stat">
              <div className="phase-stat__num">{answeredCount}</div>
              <div className="phase-stat__label">سؤال أُجيب</div>
            </div>
            <div className="phase-stat">
              <div className="phase-stat__num">{total}</div>
              <div className="phase-stat__label">إجمالي الأسئلة</div>
            </div>
          </div>

          {canProceed ? (
            <button type="button" className="btn btn--lava btn--xl" onClick={onNext}>
              الانتقال إلى مرحلة اختبار الاستعداد
            </button>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <p style={{ fontSize: ".85rem", color: "var(--muted)", maxWidth: "380px", textAlign: "center" }}>
                تحتاج إلى الإجابة على {STEP_UNLOCK_RULES.technicalUnlockMin} سؤال على الأقل
                ({answeredCount} من {total} حتى الآن)
              </p>
              <button type="button" className="btn btn--outline" onClick={() => setShowComplete(false)}>
                العودة للأسئلة
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── Question view ────────────────────────────────────────────────────
  return (
    <div className="phase-shell">
      <div className="phase-header">
        <p className="phase-header__eyebrow">مرحلة قراءة التفكير — ١ من ٣</p>
        <h1 className="phase-header__title" id="personality-heading">
          أسلوبك في التفكير
        </h1>
        <div className="phase-header__line" aria-hidden />
      </div>

      <div className="question-layout">
        {/* Main column */}
        <div>
          <div
            key={currentIndex}
            className={`question-arena question-arena--${direction}`}
          >
            <div
              className="question-card"
              data-num={String(currentIndex + 1).padStart(2, "0")}
            >
              <p className="question-counter">
                السؤال {currentIndex + 1} من {total}
              </p>
              <p className="question-text">{q.scenario}</p>

              <div className="choice-tiles" role="group" aria-labelledby="personality-heading">
                {q.choices.map(choice => {
                  const selected = currentAns?.choiceId === choice.id;
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      className={`choice-tile${selected ? " choice-tile--selected" : ""}`}
                      onClick={() => onAnswer({ questionId: q.id, choiceId: choice.id, profile: choice.profile })}
                      aria-pressed={selected}
                    >
                      <span className="choice-tile__indicator" aria-hidden />
                      <span className="choice-tile__text">{choice.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom bar (sticky on mobile) */}
          <div className="question-bottom-bar">
            <div className="progress-signal" aria-label={`${answeredCount} من ${total} سؤال أُجيب`}>
              <div className="progress-signal__dots" aria-hidden>
                {questions.map((qq, i) => (
                  <div
                    key={qq.id}
                    className={[
                      "progress-signal__dot",
                      i === currentIndex             ? "progress-signal__dot--current"  : "",
                      answeredIds.has(qq.id)         ? "progress-signal__dot--answered" : "",
                    ].filter(Boolean).join(" ")}
                  />
                ))}
              </div>
              <span className="progress-signal__text">{answeredCount}/{total}</span>
            </div>

            <div className="question-nav">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={handlePrev}
                disabled={currentIndex === 0}
                aria-label="السؤال السابق"
              >
                → السابق
              </button>

              <button
                type="button"
                className={`btn btn--xl${isAnswered ? " btn--lava" : " btn--outline"}`}
                onClick={handleNext}
                disabled={!isAnswered}
                aria-label={isLast ? "إنهاء مرحلة قراءة التفكير" : "السؤال التالي"}
              >
                {isLast ? "إنهاء المرحلة" : "التالي ←"}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar (desktop) */}
        <aside className="question-sidebar" aria-label="معلومات المرحلة">
          <div className="sidebar-card">
            <p className="sidebar-card__label">المرحلة الحالية</p>
            <p className="sidebar-card__value">قراءة التفكير</p>
            <p className="sidebar-card__sub">تكشف أسلوبك في التفكير وحل المشكلات من خلال مواقف يومية.</p>
          </div>
          <div className="sidebar-card">
            <p className="sidebar-card__label">تقدمك</p>
            <p className="sidebar-card__value">{Math.round((answeredCount / total) * 100)}٪</p>
            <p className="sidebar-card__sub">{answeredCount} إجابة من {total}</p>
          </div>
          {answeredCount >= STEP_UNLOCK_RULES.technicalUnlockMin && (
            <div className="sidebar-card">
              <p className="sidebar-card__label" style={{ color: "var(--lime)" }}>جاهز للمتابعة</p>
              <p className="sidebar-card__sub">أجبت على عدد كافٍ للانتقال للمرحلة التالية.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
