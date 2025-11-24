export enum LessonType {
  TEXT = 'TEXT',
  CODE = 'CODE',
  DIAGRAM_INNODB = 'DIAGRAM_INNODB',
  DIAGRAM_MVCC = 'DIAGRAM_MVCC',
  DIAGRAM_B_PLUS_TREE = 'DIAGRAM_B_PLUS_TREE',
  DIAGRAM_ISOLATION = 'DIAGRAM_ISOLATION',
  DIAGRAM_JOIN = 'DIAGRAM_JOIN',
  QUIZ = 'QUIZ'
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizData {
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface LessonBlock {
  type: LessonType;
  content?: string; // For TEXT or CODE
  language?: string; // For CODE
  diagramData?: any; // For specific diagram configs
  quizData?: QuizData;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  blocks: LessonBlock[];
  labInitialSql?: string; // For the interactive lab
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}