export interface Chapter {
  chapterName: string;
  duration: string;
  topics: string[];
  imagePrompt: string;
}

export interface Course {
  name: string;
  description: string;
  category: string;
  level: string;
  includeVideo: boolean;
  noOfChapters: number;
  chapters: Chapter[];
  bannerPrompt?: string; // Extended to support the banner requirement
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface GeneratedImage {
  url: string;
  base64: string;
  mimeType: string;
}