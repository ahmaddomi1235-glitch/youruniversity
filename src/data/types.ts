// ─── Major identifiers ────────────────────────────────────────────────────────

export type MajorId =
  | "cs"
  | "ai"
  | "cybersecurity"
  | "data_science"
  | "cis"
  | "mis"
  | "bi"
  | "game_development";

// ─── Profile identifiers ──────────────────────────────────────────────────────

export type ProfileId =
  | "builder"
  | "predictor"
  | "investigator"
  | "translator"
  | "organizer";

// ─── Core entities ────────────────────────────────────────────────────────────

export interface Major {
  id: MajorId;
  nameAr: string;
  nameEn: string;
  shortDescriptionAr: string;
  fullDescriptionAr: string;
  /** Ordered: primary profile first */
  relatedProfiles: ProfileId[];
}

export interface ThinkingProfile {
  id: ProfileId;
  /** Arabic label shown to the student, e.g. "عقل البنّاء" */
  labelAr: string;
  nameEn: string;
  /** One-line summary of how this mind works */
  taglineAr: string;
  /** Longer narrative describing the thinking style */
  descriptionAr: string;
  /** Ordered: strongest match first */
  relatedMajors: MajorId[];
  /** The single best-fit major for this profile */
  primaryMajor: MajorId;
}

// ─── Scoring helpers (used by quiz engine later) ──────────────────────────────

/** How strongly a single quiz answer points toward a profile (0–10) */
export interface ProfileWeight {
  profileId: ProfileId;
  weight: number;
}

/**
 * Accumulated score per profile after the student finishes the quiz.
 * Computed by summing weights from all chosen answers.
 */
export type ProfileScores = Record<ProfileId, number>;

/** Result returned after evaluating ProfileScores */
export interface QuizResult {
  /** Dominant profile */
  topProfile: ThinkingProfile;
  /** Recommended major based on scores */
  recommendedMajor: Major;
  /** All profiles sorted descending by score, with their raw scores */
  rankedProfiles: Array<{ profile: ThinkingProfile; score: number }>;
}
