export type {
  MajorId,
  ProfileId,
  Major,
  ThinkingProfile,
  ProfileWeight,
  ProfileScores,
  QuizResult,
} from "./types";

export { MAJORS, MAJORS_LIST } from "./majors";
export { PROFILES, PROFILES_LIST } from "./profiles";
export {
  PERSONALITY_QUESTIONS,
  PERSONALITY_QUESTION_COUNT,
} from "./personalityQuestions";
export type { PersonalityQuestion } from "./personalityQuestions";

export {
  TECHNICAL_QUESTIONS,
  TECHNICAL_QUESTIONS_BY_MAJOR,
  TECHNICAL_QUESTION_COUNT,
} from "./technicalQuestions";
export type { TechnicalQuestion } from "./technicalQuestions";

export {
  MYTH_REALITY_ITEMS,
  MYTH_REALITY_BY_MAJOR,
  MYTH_REALITY_COUNT,
} from "./mythReality";
export type { MythRealityItem } from "./mythReality";

export { ROADMAPS, ROADMAPS_BY_MAJOR } from "./roadmaps";
export type { RoadmapStage, MajorRoadmap } from "./roadmaps";
