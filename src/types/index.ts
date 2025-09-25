export interface RoastResult {
  description: string;
  roast: string;
  timestamp: number;
}

export interface UploadState {
  isUploading: boolean;
  isAnalyzing: boolean;
  error: string | null;
}