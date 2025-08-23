export interface KoreanWord {
  number: number;
  week: number;
  word: string;
  sound: string;
  meaning: string;
}

export type QuestionType = 'korean-to-japanese' | 'japanese-to-korean';

export interface QuizQuestion {
  questionWord: KoreanWord;
  type: QuestionType;
  options: KoreanWord[];
  correctAnswer: KoreanWord;
}

export interface ScoreRecord {
  id: string;
  date: string;
  week: string;
  score: number;
  total: number;
  passed: boolean;
}
