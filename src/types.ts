// 类型定义

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export interface QuizQuestion {
  question: string;
  options?: string[];
  correctIndex?: number;
  explanation?: string;
  isOpenEnded?: boolean;
}

export interface TeachingSegment {
  content: string;
  shouldQuiz: boolean;
}

export interface Chapter {
  id: number;
  title: string;
  segments: TeachingSegment[];
  quiz: QuizQuestion[];
}

export interface KnowledgeBase {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  chapters: Chapter[];
}

// AI动态生成的学习会话（不再使用预设知识库）
export interface AILearningSession {
  id: string;
  topic: string;
  currentLevel: number; // 0-3，AI评估的用户水平
  createdAt: number;
}

export type MessageType = 'ai' | 'user' | 'quiz' | 'system';

export interface ChatMessage {
  id: string;
  type: MessageType;
  content: string;
  options?: string[];
  correctIndex?: number;
  selectedIndex?: number;
  isCorrect?: boolean;
  explanation?: string;
  isOpenEnded?: boolean;
  timestamp: number;
}

export interface LearningProgress {
  knowledgeBaseId: string;
  currentChapter: number;
  currentSegment: number;
  quizResults: { correct: number; total: number }[];
}

// 动态学习的进度
export interface AILearningProgress {
  sessionId: string;
  topic: string;
  currentLevel: number;
  answers: string[];
  correctCount: number;
  totalCount: number;
}

export type AppView = 'select' | 'learning' | 'summary' | 'setup' | 'topic-input';
