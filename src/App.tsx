import { useReducer, useEffect, useCallback } from "react";

import type { AppState, AppStep } from "./types/appState";
import {
  INITIAL_STATE,
  STEP_UNLOCK_RULES,
  canAccessStep,
  nextStep,
} from "./types/appState";

import { saveProgress, loadProgress, resetProgress } from "./lib/storage";
import type { PersonalityAnswer, TechnicalAnswer, MythAnswer } from "./lib/scoring";
import { calculatePersonalityScores } from "./lib/scoring";
import type { AdaptiveSessionState } from "./lib/adaptiveEngine";
import {
  selectTopMajors,
  generateSessionSeed,
  saveAdaptiveSession,
  clearAdaptiveSession,
} from "./lib/adaptiveEngine";

import { AppShell }    from "./components/layout/AppShell";
import { JourneyMap }  from "./components/navigation/JourneyMap";

import { IntroStep }       from "./steps/IntroStep";
import { PersonalityStep } from "./steps/PersonalityStep";
import { TechnicalStep }   from "./steps/TechnicalStep";
import { MythsStep }       from "./steps/MythsStep";
import { ResultsStep }     from "./steps/ResultsStep";

// ─── Reducer ─────────────────────────────────────────────────────────────────

type Action =
  | { type: "GO_TO_STEP";      step: AppStep }
  | { type: "ADD_PERSONALITY"; answer: PersonalityAnswer }
  | { type: "ADD_TECHNICAL";   answer: TechnicalAnswer }
  | { type: "ADD_MYTH";        answer: MythAnswer }
  | { type: "RESET" }
  | { type: "RESTORE";         state: AppState }
  | { type: "INIT_ADAPTIVE" };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {

    case "RESTORE": {
      const s = action.state;

      // If the saved state is missing an adaptiveSession (e.g. saved before
      // INIT_ADAPTIVE ran, or from an older schema), build one now so the rest
      // of the app can always assume adaptiveSession is non-null.
      if (!s.adaptiveSession) {
        // Use the same deterministic seeds the fallback path uses so that any
        // personality answers already in state resolve to consistent questions.
        const adaptiveSession: AdaptiveSessionState = {
          personalitySeed: "default-personality",
          topMajorIds:     [],
          technicalSeed:   "default-technical",
          mythsSeed:       "default-myths",
        };
        // Proactively compute top majors if personality is already complete.
        if (s.personalityAnswers.length >= STEP_UNLOCK_RULES.technicalUnlockMin) {
          const pScores = calculatePersonalityScores(s.personalityAnswers);
          adaptiveSession.topMajorIds = selectTopMajors(pScores);
        }
        saveAdaptiveSession(adaptiveSession);
        return { ...s, adaptiveSession };
      }

      saveAdaptiveSession(s.adaptiveSession);
      return s;
    }

    case "RESET":
      clearAdaptiveSession();
      return { ...INITIAL_STATE, startedAt: new Date().toISOString() };

    case "INIT_ADAPTIVE": {
      if (state.adaptiveSession) return state;
      const personalitySeed = generateSessionSeed();
      const adaptiveSession = {
        personalitySeed,
        topMajorIds: [],
        technicalSeed: personalitySeed,
        mythsSeed: personalitySeed,
      };
      saveAdaptiveSession(adaptiveSession);
      return { ...state, adaptiveSession };
    }

    case "GO_TO_STEP": {
      if (!canAccessStep(action.step, state)) return state;
      const visited = state.visitedSteps.includes(action.step)
        ? state.visitedSteps
        : [...state.visitedSteps, action.step];

      let adaptiveSession = state.adaptiveSession;

      if (action.step === "technical") {
        // Ensure adaptiveSession exists — it should always be set after INIT_ADAPTIVE
        // or RESTORE, but create a fallback here as a safety net.
        if (!adaptiveSession) {
          const seed = generateSessionSeed();
          adaptiveSession = {
            personalitySeed: seed,
            topMajorIds:     [],
            technicalSeed:   seed,
            mythsSeed:       seed,
          };
        }
        // Always recompute from the latest personality answers so that returning
        // to the personality step and changing answers is reflected here.
        const personalityScores = calculatePersonalityScores(state.personalityAnswers);
        const topMajorIds = selectTopMajors(personalityScores);
        adaptiveSession = { ...adaptiveSession, topMajorIds };
        saveAdaptiveSession(adaptiveSession);
      }

      return { ...state, currentStep: action.step, visitedSteps: visited, adaptiveSession };
    }

    case "ADD_PERSONALITY": {
      const exists = state.personalityAnswers.some(a => a.questionId === action.answer.questionId);
      const personalityAnswers = exists
        ? state.personalityAnswers.map(a => a.questionId === action.answer.questionId ? action.answer : a)
        : [...state.personalityAnswers, action.answer];
      return {
        ...state,
        personalityAnswers,
        startedAt: state.startedAt ?? new Date().toISOString(),
      };
    }

    case "ADD_TECHNICAL": {
      const exists = state.technicalAnswers.some(a => a.questionId === action.answer.questionId);
      const technicalAnswers = exists
        ? state.technicalAnswers.map(a => a.questionId === action.answer.questionId ? action.answer : a)
        : [...state.technicalAnswers, action.answer];
      return { ...state, technicalAnswers };
    }

    case "ADD_MYTH": {
      const exists = state.mythAnswers.some(a => a.itemId === action.answer.itemId);
      const mythAnswers = exists
        ? state.mythAnswers.map(a => a.itemId === action.answer.itemId ? action.answer : a)
        : [...state.mythAnswers, action.answer];
      return { ...state, mythAnswers };
    }
  }
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  useEffect(() => {
    const saved = loadProgress();
    if (saved) {
      dispatch({ type: "RESTORE", state: saved });
    } else {
      dispatch({ type: "INIT_ADAPTIVE" });
    }
  }, []);

  useEffect(() => {
    saveProgress(state);
  }, [state]);

  const goTo = useCallback((step: AppStep) => {
    dispatch({ type: "GO_TO_STEP", step });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goNext = useCallback(() => {
    const next = nextStep(state.currentStep);
    if (next && canAccessStep(next, state)) goTo(next);
  }, [state, goTo]);

  const handleReset = useCallback(() => {
    if (window.confirm("هل تريد إعادة البدء؟ ستُحذف جميع إجاباتك الحالية.")) {
      resetProgress();
      dispatch({ type: "RESET" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handlePersonalityAnswer = useCallback(
    (answer: PersonalityAnswer) => dispatch({ type: "ADD_PERSONALITY", answer }),
    []
  );

  const handleTechnicalAnswer = useCallback(
    (answer: TechnicalAnswer) => dispatch({ type: "ADD_TECHNICAL", answer }),
    []
  );

  const handleMythAnswer = useCallback(
    (answer: MythAnswer) => dispatch({ type: "ADD_MYTH", answer }),
    []
  );

  return (
    <AppShell>
      {/* Mission tracker — hidden on landing page */}
      {state.currentStep !== "intro" && (
        <JourneyMap state={state} onStepClick={goTo} />
      )}

      <main className="app-main" id="main-content">
        {state.currentStep === "intro" && (
          <IntroStep onStart={() => goTo("personality")} />
        )}
        {state.currentStep === "personality" && (
          <PersonalityStep
            state={state}
            answers={state.personalityAnswers}
            onAnswer={handlePersonalityAnswer}
            onNext={goNext}
          />
        )}
        {state.currentStep === "technical" && (
          <TechnicalStep
            state={state}
            answers={state.technicalAnswers}
            onAnswer={handleTechnicalAnswer}
            onNext={goNext}
          />
        )}
        {state.currentStep === "myths" && (
          <MythsStep
            state={state}
            answers={state.mythAnswers}
            onAnswer={handleMythAnswer}
            onNext={goNext}
          />
        )}
        {state.currentStep === "results" && (
          <ResultsStep state={state} onReset={handleReset} />
        )}
      </main>
    </AppShell>
  );
}
