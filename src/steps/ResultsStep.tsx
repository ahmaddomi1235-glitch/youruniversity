import type { CSSProperties } from "react";
import { calculateFinalResults } from "../lib/scoring";
import { MAJORS, ROADMAPS_BY_MAJOR, PROFILES } from "../data";
import type { AppState } from "../types/appState";

type ResultsStepProps = {
  state:   AppState;
  onReset: () => void;
};

const CONFIDENCE_ARABIC = {
  high:   "عالٍ — توصية واضحة",
  medium: "متوسط — راجع الخيارين الأولين",
  low:    "يحتاج استكشافًا أكثر",
} as const;

const CONFIDENCE_NOTE = {
  high:   null,
  medium: "نتائجك متقاربة — اطلع على تخصصين على الأقل بعمق.",
  low:    "نتائجك متقاربة جدًا. لا توصية نهائية دون استكشاف أعمق للتخصصات الثلاثة.",
} as const;

export function ResultsStep({ state, onReset }: ResultsStepProps) {
  const result = calculateFinalResults({
    personalityAnswers: state.personalityAnswers,
    technicalAnswers:   state.technicalAnswers,
    mythAnswers:        state.mythAnswers,
  });

  const topMajorId = result.topMajors[0]?.major;
  const topMajor   = topMajorId ? MAJORS[topMajorId]   : null;
  const topRoadmap = topMajorId ? ROADMAPS_BY_MAJOR[topMajorId] : null;
  const topProfile = PROFILES[result.thinkingProfile.id];

  return (
    <div className="results-page">

      {/* ── Big reveal header ─────────────────────────────────────────── */}
      <div className="results-header">
        <p className="results-header__eyebrow">ملفك التقني</p>
        <h1 className="results-header__title">ملفك التقني جاهز</h1>
      </div>

      {/* ── Thinking profile (classified card) ───────────────────────── */}
      <div className="profile-reveal">
        <p className="profile-reveal__badge">نمط التفكير المكتشف</p>
        <h2 className="profile-reveal__name">{result.thinkingProfile.arabicName}</h2>
        {topProfile && (
          <p className="profile-reveal__tagline">{topProfile.taglineAr}</p>
        )}
        <p className="profile-reveal__score">
          {Math.round(result.thinkingProfile.score)}٪ من إجاباتك تعبّر عن هذا النمط
        </p>
      </div>

      {/* ── Confidence ───────────────────────────────────────────────── */}
      <div className={`confidence-signal confidence-signal--${result.confidence}`}>
        <span className="confidence-signal__label">وضوح التوصية</span>
        <span className="confidence-signal__value">{CONFIDENCE_ARABIC[result.confidence]}</span>
        {CONFIDENCE_NOTE[result.confidence] && (
          <span className="confidence-signal__note">{CONFIDENCE_NOTE[result.confidence]}</span>
        )}
      </div>

      {/* ── Warnings ─────────────────────────────────────────────────── */}
      {result.warnings.length > 0 && (
        <ul className="results-warnings" role="list" aria-label="ملاحظات مهمة">
          {result.warnings.map((w, i) => (
            <li key={i} className="warning-item">
              <span className="warning-item__mark" aria-hidden>!</span>
              <span>{w}</span>
            </li>
          ))}
        </ul>
      )}

      {/* ── Myth correction count ─────────────────────────────────────── */}
      {result.mythCorrectionCount > 0 && (
        <div className="myth-count-note">
          تبيّن أنك كنت تحمل{" "}
          <strong>{result.mythCorrectionCount}</strong>{" "}
          {result.mythCorrectionCount === 1 ? "فكرة مغلوطة" : "أفكارًا مغلوطة"}{" "}
          عن هذه التخصصات — وهذا طبيعي جدًا.
          راجع قسم الأوهام والحقائق لمعرفة الصورة الكاملة.
        </div>
      )}

      {/* ── Top 3 majors ─────────────────────────────────────────────── */}
      <div style={{ marginBottom: "3rem" }}>
        <h2 className="section-heading">التخصصات الأنسب لك</h2>
        <ol className="major-score-cards" style={{ listStyle: "none" }}>
          {result.topMajors.map(({ major: majorId, score, reason }, rank) => {
            const major    = MAJORS[majorId];
            const rankNum  = rank + 1;
            const delay    = `${0.7 + rank * 0.18}s`;
            const fillDelay = `${0.9 + rank * 0.2}s`;
            return (
              <li
                key={majorId}
                className={`major-score-card major-score-card--rank-${rankNum}`}
                style={{ "--card-delay": delay } as CSSProperties}
              >
                <div className="major-score-card__header">
                  <span className={`rank-badge rank-badge--${rankNum}`} aria-label={`المرتبة ${rankNum}`}>
                    {rankNum}
                  </span>
                  <div className="major-score-card__info">
                    <h3 className="major-score-card__name">{major.nameAr}</h3>
                    <p className="major-score-card__desc">{major.shortDescriptionAr}</p>
                  </div>
                </div>

                <p className="major-score-card__reason">{reason}</p>

                <div className="score-bar-wrap">
                  <div className="score-bar" role="progressbar" aria-valuenow={Math.round(score)} aria-valuemin={0} aria-valuemax={100}>
                    <div
                      className={`score-fill score-fill--rank-${rankNum}`}
                      style={{ "--score": `${score}%`, "--fill-delay": fillDelay } as CSSProperties}
                    />
                  </div>
                  <span className="score-percent">{Math.round(score)}٪</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ── Roadmap for top major ─────────────────────────────────────── */}
      {topMajor && topRoadmap && (
        <div className="roadmap-mission">
          <h2 className="section-heading">مسار {topMajor.nameAr} — خريطة السنوات الأربع</h2>

          <ol className="roadmap-stages roadmap-timeline" style={{ listStyle: "none" }}>
            {topRoadmap.stages.map((stage, idx) => (
              <li
                key={stage.id}
                className="roadmap-stage"
                style={{ "--stage-delay": `${1.2 + idx * 0.15}s` } as CSSProperties}
              >
                <div className="roadmap-stage__dot" aria-hidden />
                <div className="roadmap-stage__header">
                  <span className="roadmap-stage__period">{stage.period}</span>
                  <h3 className="roadmap-stage__title">{stage.title}</h3>
                </div>
                <p className="roadmap-stage__desc">{stage.description}</p>
                <ul className="roadmap-courses" style={{ listStyle: "none" }}>
                  {stage.courses.map(course => (
                    <li key={course} className="roadmap-course">{course}</li>
                  ))}
                </ul>
                <p className="roadmap-stage__reality">{stage.realityNote}</p>
              </li>
            ))}
          </ol>

          <div style={{ padding: "1.25rem", background: "var(--surface-2)", border: "1px solid var(--line)", borderRadius: "var(--r-lg)", marginTop: "1.25rem" }}>
            <p style={{ fontSize: ".875rem", color: "var(--muted)", lineHeight: "1.75" }}>
              {topRoadmap.honestSummary}
            </p>
          </div>
        </div>
      )}

      {/* ── Final advisory ────────────────────────────────────────────── */}
      <div className="results-disclaimer">
        <strong>ملاحظة مهمة:</strong>{" "}
        هذه النتيجة تساعدك على الاستكشاف، لكنها لا تغني عن قراءة الخطط الدراسية وسؤال طلاب التخصص.
      </div>

      {/* ── Reset ────────────────────────────────────────────────────── */}
      <div className="results-reset">
        <button
          type="button"
          className="btn btn--outline"
          onClick={onReset}
        >
          إعادة الاختبار من البداية
        </button>
      </div>

      {/* ── Brand credit ─────────────────────────────────────────────── */}
      <div className="results-credit">
        <p>
          <strong>تم تصميم هذا الموقع من قبل الأستاذ أحمد دومي</strong>
          {" — "}منصة أساس التعليمية
        </p>
      </div>

    </div>
  );
}
