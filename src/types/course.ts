import type { LangCode } from '../seo/constants';

export type LocalizedText = Record<LangCode, string>;

export interface PhraseCard {
  id: string;
  hanzi: string;
  pinyin: string;
  meanings: LocalizedText;
  note: LocalizedText;
}

export interface ChallengeOption {
  hanzi: string;
  pinyin: string;
  gloss: LocalizedText;
}

export interface SceneChallenge {
  prompt: LocalizedText;
  options: ChallengeOption[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface Lesson {
  id: string;
  situationId: string;
  order: number;
  title: LocalizedText;
  register: LocalizedText;
  youtubeQuery: string;
  phrases: PhraseCard[];
  challenge: SceneChallenge;
}

export type UrgencyCategory =
  | 'travel'
  | 'food'
  | 'social'
  | 'shopping'
  | 'work'
  | 'urgent'
  | 'daily'
  | 'fun';

export interface Situation {
  id: string;
  order: number;
  category: UrgencyCategory;
  title: LocalizedText;
  subtitle: LocalizedText;
  youtubeQuery: string;
  lessons: Lesson[];
}

export interface ProgressState {
  completedLessons: string[];
  masteredPhrases: string[];
  solvedChallenges: string[];
  solvedVocabQuizzes: string[];
  score: number;
  streak: number;
  bestStreak: number;
  notes: Record<string, string>;
  customYoutubeIds: Record<string, string>;
}
