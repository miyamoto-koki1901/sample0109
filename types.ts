
export interface AnalysisResult {
  title: string;
  summary: string;
  keyPoints: string[];
  suggestions: string[];
  tone: string;
  audienceEngagement: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
