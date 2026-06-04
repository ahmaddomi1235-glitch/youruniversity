import { useState } from "react";
import { selectMyths } from "../lib/adaptiveEngine";
import { MAJORS } from "../data";
import type { MythAnswer } from "../lib/scoring";
import type { AppState } from "../types/appState";
import { canAccessStep } from "../types/appState";

type MythsStepProps = {
  state:    AppState;
  answers:  MythAnswer[];
  onAnswer: (answer: MythAnswer) => void;
  onNext:   () => void;
};

export function MythsStep({ state, answers, onAnswer, onNext }: MythsStepProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction,    setDirection]    = useState<"forward" | "backward">("forward");
  const [showComplete, setShowComplete] = useState(false);

  const majorIds  = state.adaptiveSession?.topMajorIds ?? [];
  const seed      = state.adaptiveSession?.mythsSeed ?? "default";
  const items     = selectMyths(majorIds, seed);
  const total     = items.length;
  const answeredIds    = new Set(answers.map(a => a.itemId));
  const answeredCount  = answeredIds.size;

  const item         = items[currentIndex];
  const currentAns   = item ? answers.find(a => a.itemId === item.id) : undefined;
  const isAnswered   = currentAns !== undefined;
  const isLast       = currentIndex === total - 1;
  const canProceed   = canAccessStep("results", state);
  const majorName    = item ? (MAJORS[item.major]?.nameAr ?? "") : "";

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
          <p className="phase-complete__phase">مرحلة كسر الأوهام</p>
          <h2 className="phase-complete__title">تم تصحيح أهم الأفكار المضللة</h2>
          <p className="phase-complete__msg">
            الآن لديك صورة أوضح عن واقع التخصصات. ملفك التقني جاهز للعرض.
          </p>

          <div className="phase-complete__stats">
            <div className="phase-stat">
              <div className="phase-stat__num">{answeredCount}</div>
              <div className="phase-stat__label">فكرة رُوجعت</div>
            </div>
            <div className="phase-stat">
              <div className="phase-stat__num">{total}</div>
              <div className="phase-stat__label">إجمالي الأفكار</div>
            </div>
          </div>

          {canProceed ? (
            <button type="button" className="btn btn--lava btn--xl" onClick={onNext}>
              عرض الملف التقني
            </button>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <p style={{ fontSize: ".85rem", color: "var(--muted)", maxWidth: "380px", textAlign: "center" }}>
                أكمل مراحل قراءة التفكير واختبار الاستعداد أولًا لإظهار النتائج.
              </p>
              <button type="button" className="btn btn--outline" onClick={() => setShowComplete(false)}>
                العودة
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="phase-shell">
        <p style={{ color: "var(--muted)", textAlign: "center", paddingTop: "4rem" }}>
          لا توجد أفكار للعرض. تأكد من إكمال المراحل السابقة.
        </p>
      </div>
    );
  }

  // ── Question view ────────────────────────────────────────────────────
  return (
    <div className="phase-shell">
      <div className="phase-header">
        <p className="phase-header__eyebrow">مرحلة كسر الأوهام — ٣ من ٣</p>
        <h1 className="phase-header__title" id="myths-heading">
          الأوهام والحقائق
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
            <div className="myth-stage" data-num={String(currentIndex + 1).padStart(2, "0")}>
              <p className="question-counter">
                الفكرة {currentIndex + 1} من {total}
              </p>
              {majorName && (
                <span className="question-major-tag">{majorName}</span>
              )}

              {/* Myth with stamp */}
              <div>
                <span className="myth-stamp" aria-label="وهم شائع">وهم</span>
                <p className="myth-text">{item.myth}</p>
              </div>

              {/* Question */}
              <div className="myth-question" style={{ marginTop: "1.5rem" }}>
                <span
                  className="myth-question__legend"
                  id={`myth-q-${item.id}`}
                >
                  هل كنت تعتقد هذا قبل الاختبار؟
                </span>
                <div className="myth-options" role="group" aria-labelledby={`myth-q-${item.id}`}>
                  <button
                    type="button"
                    className={`myth-option myth-option--yes${currentAns?.believed === true ? " myth-option--selected" : ""}`}
                    onClick={() => onAnswer({ itemId: item.id, major: item.major, believed: true })}
                    aria-pressed={currentAns?.believed === true}
                  >
                    نعم، كنت أعتقده
                  </button>
                  <button
                    type="button"
                    className={`myth-option myth-option--no${currentAns?.believed === false ? " myth-option--selected" : ""}`}
                    onClick={() => onAnswer({ itemId: item.id, major: item.major, believed: false })}
                    aria-pressed={currentAns?.believed === false}
                  >
                    لا، كنت أعرف الحقيقة
                  </button>
                </div>
              </div>

              {/* Reality revealed after answering */}
              {isAnswered && (
                <div className="reality-panel" aria-live="polite">
                  <span className="reality-stamp">الحقيقة</span>
                  <p className="reality-text">{item.reality}</p>
                </div>
              )}
            </div>
          </div>

          {/* Bottom bar */}
          <div className="question-bottom-bar">
            <div className="progress-signal" aria-label={`${answeredCount} من ${total} فكرة رُوجعت`}>
              <div className="progress-signal__dots" aria-hidden>
                {items.map((it, i) => (
                  <div
                    key={it.id}
                    className={[
                      "progress-signal__dot",
                      i === currentIndex         ? "progress-signal__dot--current"  : "",
                      answeredIds.has(it.id)     ? "progress-signal__dot--answered" : "",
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
                aria-label="الفكرة السابقة"
              >
                → السابق
              </button>
              <button
                type="button"
                className={`btn btn--xl${isAnswered ? " btn--lava" : " btn--outline"}`}
                onClick={handleNext}
                disabled={!isAnswered}
                aria-label={isLast ? "إنهاء مرحلة كسر الأوهام" : "الفكرة التالية"}
              >
                {isLast ? "إنهاء المرحلة" : "التالي ←"}
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="question-sidebar" aria-label="معلومات المرحلة">
          <div className="sidebar-card">
            <p className="sidebar-card__label">المرحلة الحالية</p>
            <p className="sidebar-card__value">كسر الأوهام</p>
            <p className="sidebar-card__sub">نكشف التصورات المغلوطة الشائعة عن التخصصات.</p>
          </div>
          <div className="sidebar-card">
            <p className="sidebar-card__label">تقدمك</p>
            <p className="sidebar-card__value">{Math.round((answeredCount / total) * 100)}٪</p>
            <p className="sidebar-card__sub">{answeredCount} فكرة من {total}</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
