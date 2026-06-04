import type { AppState } from "../types/appState";
import { INITIAL_STATE } from "../types/appState";

const STORAGE_KEY     = "btec-quiz-progress";
const STORAGE_VERSION = 1;

type StoredPayload = {
  version: number;
  state:   AppState;
};

// ─── Save ─────────────────────────────────────────────────────────────────────

export function saveProgress(state: AppState): void {
  try {
    const payload: StoredPayload = { version: STORAGE_VERSION, state };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // localStorage can be unavailable in private browsing or when quota is full.
    // Fail silently — the app still works, just won't persist across reloads.
  }
}

// ─── Load ─────────────────────────────────────────────────────────────────────

export function loadProgress(): AppState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const payload = JSON.parse(raw) as StoredPayload;

    // Discard data from older schema versions rather than risk corrupt state.
    if (payload.version !== STORAGE_VERSION) {
      resetProgress();
      return null;
    }

    const loaded = payload.state;

    // Defensive merge: fill any missing fields with initial values in case the
    // stored shape is incomplete (e.g., after a future schema migration).
    return {
      ...INITIAL_STATE,
      ...loaded,
      // Arrays must actually be arrays
      personalityAnswers: Array.isArray(loaded.personalityAnswers)
        ? loaded.personalityAnswers
        : [],
      technicalAnswers: Array.isArray(loaded.technicalAnswers)
        ? loaded.technicalAnswers
        : [],
      mythAnswers: Array.isArray(loaded.mythAnswers)
        ? loaded.mythAnswers
        : [],
      visitedSteps: Array.isArray(loaded.visitedSteps)
        ? loaded.visitedSteps
        : ["intro"],
    };
  } catch {
    return null;
  }
}

// ─── Reset ────────────────────────────────────────────────────────────────────

export function resetProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
