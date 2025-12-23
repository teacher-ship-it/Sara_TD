
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Chapter {
  id: string;
  title: string;
  part: number;
  description: string;
}

export interface UserStats {
  conceptsMastered: number;
  exercisesCompleted: number;
  totalInteractions: number;
  learningProgress: { name: string; score: number }[];
}
