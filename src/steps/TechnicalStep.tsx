import { useState } from "react";
import { selectTechnicalQuestions } from "../lib/adaptiveEngine";
import type { MajorId } from "../data/types";
import type { TechnicalAnswer } from "../lib/scoring";
import type { AppState } from "../types/appState";
import { STEP_UNLOCK_RULES } from "../types/appState";

type TechnicalStepProps = {
  state:    AppState;
  answers:  TechnicalAnswer[];
  onAnswer: (answer: TechnicalAnswer) => void;
  onNext:   () => void;
};

// All 8 supported majors — always pass the full set so all 40 questions appear.
const ALL_MAJOR_IDS: MajorId[] = [
  "cs", "ai", "cybersecurity", "data_science",
  "cis", "mis", "bi", "game_development",
];

// Exact response scale as specified — measures curiosity and enthusiasm, not correctness.
const RESPONSE_OPTIONS: { id: string; label: string; score: 0 | 1 | 2 | 3 }[] = [
  { id: "lost",    label: "ما فهمت الفكرة",                      score: 0 },
  { id: "neutral", label: "فهمتها بس ما شدتني",                   score: 1 },
  { id: "curious", label: "فهمتها وحسيتها مثيرة",                 score: 2 },
  { id: "excited", label: "تحمست أجربها أو أعرف أكثر عنها",      score: 3 },
];

export function TechnicalStep({ state, answers, onAnswer, onNext }: TechnicalStepProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction,    setDirection]    = useState<"forward" | "backward">("forward");
  const [showComplete, setShowComplete] = useState(false);

  const seed      = state.adaptiveSession?.technicalSeed ?? "default-technical";
  const questions = selectTechnicalQuestions(ALL_MAJOR_IDS, seed);
  const total     = questions.length;

  const answeredIds   = new Set(answers.map(a => a.questionId));
  const answeredCount = answeredIds.size;

  const q          = questions[currentIndex];
  const currentAns = q ? answers.find(a => a.questionId === q.id) : undefined;
  const isAnswered = currentAns !== undefined;
  const isLast     = currentIndex === total - 1;
  const canProceed = answeredCount >= STEP_UNLOCK_RULES.mythsUnlockMin;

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

  // ── Phase complete screen ────────────────────────────────────────────────
  if (showComplete) {
    return (
      <div className="phase-shell">
        <div className="phase-complete">
          <div className="phase-complete__check" aria-hidden>✓</div>
          <p className="phase-complete__phase">مرحلة اختبار الاستعداد</p>
          <h2 className="phase-complete__title">تم قياس استعدادك للتخصصات الأقرب لك</h2>
          <p className="phase-complete__msg">
            قسنا مدى ارتياحك وفضولك تجاه المهام الحقيقية في كل تخصص.
            الخطوة التالية تختبر وضوح تصوراتك.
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
              الانتقال إلى مرحلة كسر الأوهام
            </button>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <p style={{ fontSize: ".85rem", color: "var(--muted)", maxWidth: "380px", textAlign: "center" }}>
                تحتاج إلى الإجابة على {STEP_UNLOCK_RULES.mythsUnlockMin} سؤال على الأقل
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

  if (!q) {
    return (
      <div className="phase-shell">
        <p style={{ color: "var(--muted)", textAlign: "center", paddingTop: "4rem" }}>
          حدث خطأ في تحميل أسئلة الاستعداد. أعد تشغيل الاختبار.
        </p>
      </div>
    );
  }

  // ── Question view ────────────────────────────────────────────────────────
  return (
    <div className="phase-shell">
      <div className="phase-header">
        <p className="phase-header__eyebrow">مرحلة اختبار الاستعداد — ٢ من ٣</p>
        <h1 className="phase-header__title" id="technical-heading">
          الاستعداد التقني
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

              {q.studentPrompt && (
                <p className="question-prompt">{q.studentPrompt}</p>
              )}

              <div className="choice-tiles" role="group" aria-labelledby="technical-heading">
                {RESPONSE_OPTIONS.map(opt => {
                  const selected = currentAns?.score === opt.score;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`choice-tile${selected ? " choice-tile--selected" : ""}`}
                      onClick={() => onAnswer({ questionId: q.id, major: q.major, score: opt.score })}
                      aria-pressed={selected}
                    >
                      <span className="choice-tile__indicator" aria-hidden />
                      <span className="choice-tile__text">{opt.label}</span>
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
                      i === currentIndex         ? "progress-signal__dot--current"  : "",
                      answeredIds.has(qq.id)     ? "progress-signal__dot--answered" : "",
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
                aria-label={isLast ? "إنهاء مرحلة اختبار الاستعداد" : "السؤال التالي"}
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
            <p className="sidebar-card__value">اختبار الاستعداد</p>
            <p className="sidebar-card__sub">
              نقيس فضولك وارتياحك تجاه المهام الحقيقية في التخصصات المختلفة.
            </p>
          </div>
          <div className="sidebar-card">
            <p className="sidebar-card__label">تقدمك</p>
            <p className="sidebar-card__value">{Math.round((answeredCount / total) * 100)}٪</p>
            <p className="sidebar-card__sub">{answeredCount} إجابة من {total}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
