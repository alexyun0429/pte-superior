/** Shared content types for the PTE Superior trainer. */

export type Priority = 'critical' | 'high' | 'medium' | 'low';

export interface QuestionTypeInfo {
  id: string;
  name: string;
  part: 'Speaking & Writing' | 'Reading' | 'Listening';
  skills: string[];
  approxItems: string;
  timing: string;
  priority: Priority;
  /** Why this priority, given targets L69 R70 W85 S88. */
  why: string;
  task: string;
  strategies: string[];
  framework?: string[];
  trap?: string;
}

export interface PlanTask {
  id: string;
  label: string;
}

export interface PlanWeek {
  id: string;
  title: string;
  goal: string;
  tasks: PlanTask[];
}

export interface Flashcard {
  front: string;
  back: string;
  /** Optional text spoken aloud via TTS (used by the spelling deck). */
  tts?: string;
}

export interface Deck {
  id: string;
  name: string;
  description: string;
  cards: Flashcard[];
}

/* ---------- speaking ---------- */

export interface ReadAloudItem {
  id: string;
  text: string;
}

export interface DescribeImageItem {
  id: string;
  kind: 'bar' | 'line' | 'pie' | 'table';
  title: string;
  unit: string;
  labels: string[];
  values: number[];
  model: string;
}

export interface RetellLectureItem {
  id: string;
  topic: string;
  script: string;
  model: string;
}

export interface RespondSituationItem {
  id: string;
  situation: string;
  register: 'formal' | 'semi-formal' | 'informal';
  model: string;
}

export interface GroupDiscussionItem {
  id: string;
  topic: string;
  lines: { speaker: string; text: string }[];
  model: string;
}

export interface ShortQuestionItem {
  q: string;
  a: string;
}

/* ---------- writing ---------- */

export interface SwtItem {
  id: string;
  title: string;
  passage: string;
  model: string;
}

export interface EssayPrompt {
  id: string;
  theme: string;
  prompt: string;
  angles: string[];
  model?: string;
}

/* ---------- reading ---------- */

export interface RwFibBlank {
  options: string[];
  answer: number;
}

export interface RwFibExercise {
  id: string;
  title: string;
  /** textParts.length === blanks.length + 1 */
  textParts: string[];
  blanks: RwFibBlank[];
}

export interface DragFibExercise {
  id: string;
  title: string;
  textParts: string[];
  answers: string[];
  distractors: string[];
}

export interface ReorderExercise {
  id: string;
  title: string;
  /** Sentences in the correct order; the component scrambles them. */
  sentences: string[];
}

export interface McqExercise {
  id: string;
  passage: string;
  question: string;
  options: string[];
  /** Indices of correct options; length 1 for single-answer items. */
  answers: number[];
  multi: boolean;
  explanation: string;
}

/* ---------- listening ---------- */

export interface SstItem {
  id: string;
  topic: string;
  script: string;
  model: string;
}

export interface HiwItem {
  id: string;
  /** What the audio says (correct version). */
  spoken: string;
  /** What is displayed; some words differ from the audio. */
  displayed: string;
}
