export type FileType = 'pdf' | 'image';

export interface DocumentFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: FileType;
  mimeType: string;
  previewUrl?: string;
  uploadedAt: Date;
}

export type ProcessingStage = 'idle' | 'reading' | 'ocr' | 'summarizing' | 'completed' | 'error';

export interface ProcessingStatus {
  stage: ProcessingStage;
  progress: number; // 0 to 100
  message: string;
  error?: string;
}

export type SummaryLength = 'short' | 'medium' | 'long';

export interface SummaryOptions {
  length: SummaryLength;
  focusTone?: 'balanced' | 'executive' | 'technical' | 'simplified';
  customPrompt?: string;
  apiKey?: string;
  useAiApi?: boolean;
}

export interface KeyPoint {
  category: 'takeaway' | 'metric' | 'action_item' | 'key_concept';
  text: string;
  confidence?: number;
}

export interface ReadabilityMetrics {
  fleschKincaidScore: number; // 0-100
  readingEase: string; // e.g. "Easy", "Standard", "Difficult"
  gradeLevel: string; // e.g. "College", "High School"
  avgSentenceLength: number;
  avgWordLength: number;
  readingTimeMinutes: number;
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
}

export interface ImprovementSuggestion {
  id: string;
  type: 'structure' | 'clarity' | 'conciseness' | 'formatting' | 'tone';
  severity: 'low' | 'medium' | 'high';
  title: string;
  description: string;
  example?: string;
}

export interface SummaryResult {
  summary: string;
  bulletPoints: string[];
  keyPoints: KeyPoint[];
  metrics: ReadabilityMetrics;
  suggestions: ImprovementSuggestion[];
  extractedText: string;
  pageCount?: number;
  wordCount: number;
  extractedAt: Date;
  processingTimeMs: number;
  isAiGenerated?: boolean;
}

export interface SampleDocument {
  id: string;
  title: string;
  description: string;
  category: string;
  type: FileType;
  content: string;
  size: number;
}
