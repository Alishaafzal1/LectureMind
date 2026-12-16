export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  hint?: string;
  explanation?: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  mastered: boolean;
  lastReviewed?: number;
}

export interface KeyTakeaway {
  id: string;
  concept: string;
  description: string;
}

export interface ProcessingOptions {
  targetLanguage: string; // English, Spanish, French, German, Japanese, Hindi, Mandarin, Arabic, Portuguese, or Roman Urdu
  focusArea: 'comprehensive' | 'exam_prep' | 'quick_summary' | 'key_concepts';
  flashcardCount: number;
  includeTimestamps: boolean;
}

export interface Lecture {
  id: string;
  title: string;
  youtubeUrl: string;
  youtubeId: string;
  channelTitle?: string;
  thumbnailUrl: string;
  detectedLanguage: string;
  outputLanguage: string;
  category: string;
  createdAt: number;
  
  // AI Generated Content
  summary: string;
  targetAudience?: string;
  difficultyLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  keyTakeaways: string[];
  lectureNotesMarkdown: string;
  flashcards: Flashcard[];
  suggestedQuestions: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: number;
}
