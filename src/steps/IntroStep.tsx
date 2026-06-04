import type { CSSProperties } from "react";

const MAJOR_TAGS = ["CS", "AI", "Cybersecurity", "Data Science", "CIS", "MIS", "BI", "Game Dev"];

const HOW_STEPS = [
  "نقرأ طريقة تفكيرك",
  "نختبر استعدادك التقني",
  "نكشف الأوهام الشائعة",
  "نعطيك خريطة طريق واقعية",
];

type IntroStepProps = {
  onStart: () => void;
};

export function IntroStep({ onStart }: IntroStepProps) {
  const allTags = [...MAJOR_TAGS, ...MAJOR_TAGS];

  return (
    <div className="landing">

      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="landing__hero" aria-labelledby="hero-heading">
        <p className="landing__eyebrow">BTEC IT · اختبار التوجيه الجامعي</p>

        <h1 id="hero-heading" className="landing__title">
          <span className="landing__title-word" style={{ "--delay": "0.10s" } as CSSProperties}>اكتشف</span>
          {" "}
          <span className="landing__title-word" style={{ "--delay": "0.22s" } as CSSProperties}>تخصصك</span>
          {" "}
          <span className="landing__title-word landing__title-accent" style={{ "--delay": "0.36s" } as CSSProperties}>التقني</span>
          <br />
          <span className="landing__title-word" style={{ "--delay": "0.52s" } as CSSProperties}>قبل ما</span>
          {" "}
          <span className="landing__title-word" style={{ "--delay": "0.66s" } as CSSProperties}>تختاره</span>
        </h1>

        <p className="landing__subtitle">
          تجربة تفاعلية تكشف طريقة تفكيرك، استعدادك للتخصص، والأوهام اللي ممكن تخدعك قبل الجامعة.
        </p>

        <div className="landing__cta">
          <button
            type="button"
            className="btn btn--lava btn--xl"
            onClick={onStart}
          >
            ابدأ الاختبار
          </button>
          <p className="landing__cta-note">
            مناسب لطلاب BTEC IT والتوجيهي المهتمين بتخصصات كلية تكنولوجيا المعلومات
          </p>
        </div>

        <div className="landing__scroll-hint" aria-hidden>
          <span className="landing__scroll-line" />
        </div>
      </section>

      {/* ── Hook cards ───────────────────────────────────────────────── */}
      <section className="landing__hooks" aria-label="ما يميز هذا الاختبار">
        <div className="landing__hooks-grid">
          <div className="hook-card hook-card--1">
            <span className="hook-card__num">01</span>
            <p className="hook-card__text">مش اختبار شخصية عادي</p>
          </div>
          <div className="hook-card hook-card--2">
            <span className="hook-card__num">02</span>
            <p className="hook-card__text">مش استبيان جامعي ممل</p>
          </div>
          <div className="hook-card hook-card--3">
            <span className="hook-card__num">03</span>
            <p className="hook-card__text">خريطة تفكير + استعداد + واقع التخصص</p>
          </div>
        </div>
      </section>

      {/* ── Majors strip ─────────────────────────────────────────────── */}
      <section className="landing__majors" aria-label="التخصصات المدعومة">
        <div className="majors-strip" role="presentation">
          <div className="majors-strip__track">
            {allTags.map((tag, i) => (
              <span key={i} className="majors-strip__tag">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className="landing__how" aria-labelledby="how-heading">
        <div className="landing__section-num" aria-hidden>02</div>
        <h2 id="how-heading" className="landing__section-title">كيف يعمل الاختبار</h2>
        <ol className="how-steps">
          {HOW_STEPS.map((step, i) => (
            <li key={i} className="how-step">
              <span className="how-step__num" aria-hidden>{i + 1}</span>
              <p className="how-step__text">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Brand credit ─────────────────────────────────────────────── */}
      <footer className="brand-credit">
        <p>
          <strong>تم تصميم هذا الموقع من قبل الأستاذ أحمد دومي</strong>
          {" — "}منصة أساس التعليمية
        </p>
      </footer>

    </div>
  );
}
