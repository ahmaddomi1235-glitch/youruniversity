/**
 * Adaptive Assessment Engine
 *
 * Intelligently selects subsets of questions based on student progress:
 * 1. Personality: 20 random from 52 (reproducible via seed)
 * 2. Top 3 majors: calculated from personality scores
 * 3. Technical: 8 per major max (24 total)
 * 4. Myths: 5 per major max (15 total)
 *
 * Selections are deterministic (seeded by timestamp or session ID) and
 * stored in localStorage for consistency within a session.
 */

import {
  PERSONALITY_QUESTIONS,
} from "../data/personalityQuestions";
import type { PersonalityQuestion } from "../data/personalityQuestions";
import {
  TECHNICAL_QUESTIONS_BY_MAJOR,
} from "../data/technicalQuestions";
import type { TechnicalQuestion } from "../data/technicalQuestions";
import {
  MYTH_REALITY_BY_MAJOR,
} from "../data/mythReality";
import type { MythRealityItem } from "../data/mythReality";
import type {
  MajorId,
  ProfileId,
} from "../data/types";
import type { PersonalityScores } from "./scoring";

// ─── Seeded hash and shuffle ──────────────────────────────────────────────
//
// Convert string seeds to numbers and perform deterministic Fisher-Yates shuffles.

function seedFromString(str: string): number {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i);
  }
  return hash;
}

// ─── Fisher-Yates shuffle with seed ───────────────────────────────────────

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let state = seed;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (state * 1103515245 + 12345) & 0x7fffffff;
    const j = state % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ─── Phase 1: Select personality questions ─────────────────────────────────

const PERSONALITY_SELECTION_COUNT = 16;

/**
 * Selects 20 random personality questions deterministically.
 * If no seed provided, uses a default; in practice, this will be
 * stored and restored from localStorage for consistency.
 */
export function selectPersonalityQuestions(seed?: string): PersonalityQuestion[] {
  const seedStr = seed || "default-personality";
  const numSeed = seedFromString(seedStr);
  const shuffled = shuffleWithSeed(PERSONALITY_QUESTIONS, numSeed);
  return shuffled.slice(0, PERSONALITY_SELECTION_COUNT);
}

// ─── Phase 2: Determine top 3 majors from personality scores ───────────────

/**
 * Given personality profile scores, returns the 3 majors that align
 * most strongly with those profiles (using the weighting from scoring.ts).
 *
 * This mirrors the logic in scoring.ts's MAJOR_PERSONALITY_WEIGHTS,
 * but computes the reverse direction: given profile scores, what majors win?
 */
export function selectTopMajors(personalityScores: PersonalityScores): MajorId[] {
  // Weight mapping from profiles to majors (reversed from scoring.ts MAJOR_PERSONALITY_WEIGHTS)
  const profileToMajors: Record<ProfileId, { major: MajorId; weight: number }[]> = {
    builder: [
      { major: "cs",               weight: 1.0 },
      { major: "ai",               weight: 0.3 },
      { major: "game_development", weight: 0.7 },
    ],
    predictor: [
      { major: "ai",           weight: 0.7 },
      { major: "data_science", weight: 0.75 },
      { major: "bi",           weight: 0.4 },
    ],
    investigator: [
      { major: "cybersecurity",    weight: 1.0 },
      { major: "game_development", weight: 0.2 },
    ],
    translator: [
      { major: "cis", weight: 0.75 },
      { major: "mis", weight: 0.35 },
    ],
    organizer: [
      { major: "mis",          weight: 0.65 },
      { major: "bi",           weight: 0.6 },
      { major: "data_science", weight: 0.25 },
      { major: "cis",          weight: 0.25 },
    ],
  };

  // Compute score for each major by summing weighted profile contributions
  const majorScores: Record<MajorId, number> = {
    cs:               0,
    ai:               0,
    cybersecurity:    0,
    data_science:     0,
    cis:              0,
    mis:              0,
    bi:               0,
    game_development: 0,
  };

  for (const [profile, score] of Object.entries(personalityScores)) {
    const profileKey = profile as ProfileId;
    const contributors = profileToMajors[profileKey] || [];
    for (const { major, weight } of contributors) {
      majorScores[major] += score * (weight / 100); // score is 0-100
    }
  }

  // Sort descending, take top 3
  return (
    Object.entries(majorScores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([majorId]) => majorId as MajorId)
  );
}

// ─── Phase 3: Select technical questions ──────────────────────────────────────
//
// All 40 questions (5 per major × 8 majors) are shown every session.
// The caller passes ALL major IDs so the full bank is used.
// A final cross-major shuffle mixes questions from different majors
// while keeping the sequence reproducible for a given session seed.

const TECHNICAL_PER_MAJOR = 5;
const TECHNICAL_MAX_TOTAL = 40;

export function selectTechnicalQuestions(
  majorIds: MajorId[],
  seed?: string
): TechnicalQuestion[] {
  const seedStr = seed || "default-technical";
  const questions: TechnicalQuestion[] = [];
  let count = 0;

  for (const majorId of majorIds) {
    if (count >= TECHNICAL_MAX_TOTAL) break;

    const forMajor = TECHNICAL_QUESTIONS_BY_MAJOR[majorId] || [];
    const majorSeed = seedFromString(`${seedStr}-${majorId}`);
    const shuffled = shuffleWithSeed(forMajor, majorSeed);
    const take = Math.min(TECHNICAL_PER_MAJOR, TECHNICAL_MAX_TOTAL - count);
    questions.push(...shuffled.slice(0, take));
    count += take;
  }

  // Shuffle the combined list so majors appear interleaved, not grouped.
  // Uses the session seed so the order is stable across page reloads.
  return shuffleWithSeed(questions, seedFromString(seedStr));
}

// ─── Phase 4: Select myths for top majors ─────────────────────────────────

const MYTHS_PER_MAJOR = 5;
const MYTHS_MAX_TOTAL = 15;

export function selectMyths(
  majorIds: MajorId[],
  seed?: string
): MythRealityItem[] {
  const seedStr = seed || "default-myths";
  const items: MythRealityItem[] = [];
  let count = 0;

  for (const majorId of majorIds) {
    if (count >= MYTHS_MAX_TOTAL) break;

    const forMajor = MYTH_REALITY_BY_MAJOR[majorId] || [];
    const majorSeed = seedFromString(`${seedStr}-${majorId}`);
    const shuffled = shuffleWithSeed(forMajor, majorSeed);
    const take = Math.min(MYTHS_PER_MAJOR, MYTHS_MAX_TOTAL - count);
    items.push(...shuffled.slice(0, take));
    count += take;
  }

  return items;
}

// ─── Session storage & restore ────────────────────────────────────────────

/**
 * Encapsulates which subsets of the full question bank are active in this session.
 * Stored in localStorage so selections persist across page reloads.
 */
export type AdaptiveSessionState = {
  personalitySeed: string;
  topMajorIds: MajorId[];
  technicalSeed: string;
  mythsSeed: string;
};

const ADAPTIVE_SESSION_KEY = "btec-quiz-adaptive-session";

export function saveAdaptiveSession(session: AdaptiveSessionState): void {
  try {
    localStorage.setItem(ADAPTIVE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // localStorage unavailable; fail silently
  }
}

export function loadAdaptiveSession(): AdaptiveSessionState | null {
  try {
    const raw = localStorage.getItem(ADAPTIVE_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearAdaptiveSession(): void {
  try {
    localStorage.removeItem(ADAPTIVE_SESSION_KEY);
  } catch {
    // ignore
  }
}

// ─── Seed generation (called once per session, then stored) ────────────────

/**
 * Generates a reproducible seed from the current timestamp.
 * In practice, this is called once when the student starts, then stored
 * for the duration of the session.
 */
export function generateSessionSeed(): string {
  return `session-${Date.now()}`;
}
