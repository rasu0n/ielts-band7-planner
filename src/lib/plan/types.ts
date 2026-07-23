// Tipos centrales del plan de estudio IELTS General Band 7

export type TaskType =
  | "vocabulary"
  | "grammar"
  | "reading"
  | "listening"
  | "speaking"
  | "writing"
  | "culture"
  | "review"
  | "test"
  | "rest"
  | "ielts";

export type Skill =
  | "Reading"
  | "Listening"
  | "Speaking"
  | "Writing"
  | "Vocabulary"
  | "Grammar"
  | "Culture"
  | "Mock";

export interface Task {
  id: string;
  type: TaskType;
  skill: Skill | null;
  title: string;
  description: string;
  duration: number; // minutos
  resource?: string;
}

export interface DayPlan {
  id: string;
  index: number; // 0..335
  date: string; // ISO yyyy-mm-dd
  weekday: string; // Lun..Dom
  isHoliday: boolean;
  holidayName?: string;
  isRest: boolean;
  tasks: Task[];
}

export interface WeeklyTest {
  id: string;
  weekId: string;
  title: string;
  description: string;
  questionIds: string[];
}

export interface MonthTest {
  id: string;
  monthId: string;
  title: string;
  description: string;
  questionIds: string[];
}

export interface WeekPlan {
  id: string;
  index: number; // 0..47
  number: number; // 1..48
  monthId: string;
  label: string; // "Semana 1"
  theme: string;
  dateRange: string; // "22 jul – 28 jul"
  days: DayPlan[];
  weeklyTest: WeeklyTest;
  objectives: string[];
}

export interface MonthPlan {
  id: string;
  index: number; // 0..11
  number: number; // 1..12
  trimesterId: string;
  name: string; // "Julio"
  title: string; // "Llegada a Canadá"
  levelStart: string;
  levelEnd: string;
  cefr: string;
  objective: string;
  grammar: string[];
  vocabulary: string[];
  canadianTopic: string;
  ieltsFocus: string;
  eslUnit: string;
  weeks: WeekPlan[];
  monthTest: MonthTest;
  holidays: { date: string; name: string }[];
}

export interface TrimesterPlan {
  id: string;
  index: number; // 0..3
  number: number; // 1..4
  name: string;
  title: string;
  levelRange: string;
  goal: string;
  accent: string; // color tailwind base
  months: MonthPlan[];
}

export interface Question {
  id: string;
  monthIndex: number; // -1 para generales
  skill: Skill;
  topic: string;
  prompt: string;
  options: string[];
  answer: number; // índice correcto
  explanation: string;
}

export interface PlanData {
  startDate: string;
  endDate: string;
  trimesters: TrimesterPlan[];
  questions: Question[];
}

// Progreso guardado en localStorage
export interface TaskProgress {
  [taskId: string]: boolean;
}

export interface TestResult {
  testId: string;
  score: number;
  total: number;
  date: string;
  answers: number[];
}

export interface ProgressState {
  tasks: TaskProgress;
  weeklyTests: Record<string, TestResult>;
  monthlyTests: Record<string, TestResult>;
  notes: Record<string, string>; // dayId -> note text
  customTasks: Record<string, CustomTask[]>; // dayId -> custom tasks
  lastVisited: string | null;
}

export interface CustomTask {
  id: string;
  title: string;
  type: TaskType;
  duration: number;
  createdAt: string;
}

// ===== Study sessions (Pomodoro) =====
export interface StudySession {
  id: string;
  dayId: string | null;
  startedAt: string; // ISO
  durationSec: number;
  label: string;
  completed: boolean;
}

// ===== Flashcards (spaced repetition) =====
export interface FlashcardState {
  // cardId -> { box: 1..5, lastSeen, correctStreak }
  [cardId: string]: {
    box: number; // Leitner box 1-5
    lastSeen: string | null;
    correctStreak: number;
  };
}

// ===== Achievements =====
export type AchievementTier = "bronze" | "silver" | "gold" | "platinum";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  tier: AchievementTier;
  icon: string; // emoji
  goal: number;
  progress: number; // 0..goal
  unlocked: boolean;
  unlockedAt?: string;
}

// ===== Export bundle =====
export interface ProgressBundle {
  version: number;
  exportedAt: string;
  progress: ProgressState;
}
