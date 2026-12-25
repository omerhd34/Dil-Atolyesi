export type AuthUser = {
  id: string;
  email: string;
  name: string | null;
  username: string | null;
  phone: string | null;
  emailVerifiedAt: string | null;
  createdAt: string;
  avatarUrl: string | null;
  hasPassword: boolean;
};

export type UpdateAvatarBody = {
  dataUrl: string;
};

export type UpdateAvatarPayload = {
  user: AuthUser;
};

export type UpdateProfileBody = {
  firstName: string;
  lastName: string;
  username: string;
  phone?: string;
};

export type UpdateProfilePayload = {
  user: AuthUser;
};

export type AuthPayload = {
  user: AuthUser;
  accessToken: string;
  refreshToken: string;
};

export type RegisterPayload = {
  email: string;
};

export type RegisterBody = {
  email: string;
  password: string;
  name?: string;
};

export type LoginBody = {
  identifier: string;
  password: string;
};

export type VerifyEmailBody = {
  token: string;
};

export type ChangePasswordBody = {
  currentPassword: string;
  newPassword: string;
};

export type ChangePasswordPayload = {
  message: string;
};

export type SetPasswordBody = {
  newPassword: string;
};

export type SetPasswordPayload = {
  message: string;
};

export type DeleteAccountPayload = {
  message: string;
};

export type VocabularyWordStatusValue = "KNOWN" | "LEARNING";

export type VocabularyStatusPayload = {
  statuses: Record<string, VocabularyWordStatusValue>;
  learningSelectedInPeriod: number;
  learnLimit: number;
  lockedUntil: string | null;
  learningSelectedToday: number;
  dailyLearnLimit: number;
  pendingStudyCount: number;
  pendingStudyWordIds: string[];
  lastLearnSelectedAt: string | null;
  learnUnlockedAt: string | null;
  xpAwarded?: number;
};

export type SetVocabularyWordStatusBody = {
  wordId: string;
  status: VocabularyWordStatusValue | null;
};

export type KnownVocabularyWord = {
  id: string;
  en: string;
  tr: string;
  categoryId: string;
  categoryTitle: string;
  statusSetAt: string;
};

export type KnownVocabularyWordsPayload = {
  words: KnownVocabularyWord[];
  count: number;
};

export type StudiedTodayVocabularyWord = KnownVocabularyWord & {
  status: "LEARNING";
  dueAt: string;
};

export type StudiedTodayVocabularyWordsPayload = {
  words: StudiedTodayVocabularyWord[];
  count: number;
  cancellableCount: number;
};

export type VocabularyTestTypeProgress = {
  multiple_choice: boolean;
  fill_blank: boolean;
  true_false: boolean;
  listening: boolean;
};

export type VocabularyTestWord = {
  id: string;
  en: string;
  tr: string;
  passed: VocabularyTestTypeProgress;
  correctCount: number;
};

export type VocabularyTestQuestion = {
  wordId: string;
  prompt: string;
  options: string[];
};

export type VocabularyTestPayload = {
  dueCount: number;
  words: VocabularyTestWord[];
  questions: VocabularyTestQuestion[];
  nextDueAt: string | null;
  earlyAccess: boolean;
  typeCounts: {
    multiple_choice: number;
    fill_blank: number;
    true_false: number;
    listening: number;
  };
  knownThreshold: number;
  practiceMinWords: number;
};

export type VocabularyTestReadinessPayload = {
  ready: boolean;
  wordCount: number;
};

export type VocabularyTestAnswerBody = {
  wordId: string;
  answer: string;
  testType: "multiple_choice" | "fill_blank" | "true_false" | "listening";
};

export type StartVocabularyStudyTimerPayload = {
  startedCount: number;
};

export type CancelVocabularyStudyTimerPayload = {
  cancelledCount: number;
};

export type VocabularyTestAnswerPayload = {
  correct: boolean;
  expected: string;
  status: VocabularyWordStatusValue;
  dueCount: number;
  newlyKnown: boolean;
  passed: VocabularyTestTypeProgress;
  correctCount: number;
  knownThreshold: number;
  xpAwarded?: number;
};

export type ProgressResetScope =
  | "grammar"
  | "vocabulary"
  | "reading"
  | "listening"
  | "writing"
  | "speaking"
  | "all";

export type ProgressResetBody = {
  scope: ProgressResetScope;
};

export type ProgressResetPayload = {
  scope: ProgressResetScope;
  vocabularyDeleted: number;
  topicProgressDeleted: number;
  streakReset: boolean;
  pointsDeleted: number;
};

export type StreakPayload = {
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
  lastActivityAt: string | null;
};

export type PointsSummaryPayload = {
  daily: number;
  weekly: number;
  monthly: number;
  total: number;
};

export type AwardPointsPayload = {
  awarded: boolean;
  amount: number;
};

export type NrgPayload = {
  nrg: number;
  maxNrg: number;
  msUntilNext: number;
  jetons: number;
  dailyAnswers: number;
};

export type SpendNrgPayload = NrgPayload & {
  spent: boolean;
};

export type {
  RankingListEntry,
  RankingsMeSummary,
  RankingsPayload,
} from "@/lib/rankings/types";

export type {
  AchievementItemPayload,
  AchievementsPayload,
} from "@/lib/achievements/types";
