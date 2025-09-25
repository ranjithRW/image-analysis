import { useState, useCallback } from 'react';
import { analyzeImageForRoast } from '../services/openai';
import { RoastResult, UploadState } from '../types';

export function useImageAnalysis() {
  const [result, setResult] = useState<RoastResult | null>(null);
  const [uploadState, setUploadState] = useState<UploadState>({
    isUploading: false,
    isAnalyzing: false,
    error: null
  });
  const [imageUrl, setImageUrl] = useState<string>('');

  const analyzeImage = useCallback(async (file: File) => {
    setUploadState({
      isUploading: true,
      isAnalyzing: false,
      error: null
    });

    try {
      // Create image URL for display
      const url = URL.createObjectURL(file);
      setImageUrl(url);

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          setUploadState(prev => ({
            ...prev,
            isUploading: false,
            isAnalyzing: true
          }));

          const base64 = (reader.result as string).split(',')[1];
          const analysis = await analyzeImageForRoast(base64);
          
          setResult({
            ...analysis,
            timestamp: Date.now()
          });

          setUploadState({
            isUploading: false,
            isAnalyzing: false,
            error: null
          });
        } catch (error) {
          console.error('Analysis error:', error);
          setUploadState({
            isUploading: false,
            isAnalyzing: false,
            error: error instanceof Error ? error.message : 'Failed to analyze image'
          });
        }
      };

      reader.onerror = () => {
        setUploadState({
          isUploading: false,
          isAnalyzing: false,
          error: 'Failed to read image file'
        });
      };

      reader.readAsDataURL(file);
    } catch (error) {
      setUploadState({
        isUploading: false,
        isAnalyzing: false,
        error: error instanceof Error ? error.message : 'Failed to process image'
      });
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setUploadState({
      isUploading: false,
      isAnalyzing: false,
      error: null
    });
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
      setImageUrl('');
    }
  }, [imageUrl]);

  const retry = useCallback(() => {
    setUploadState(prev => ({
      ...prev,
      error: null
    }));
  }, []);

  return {
    result,
    uploadState,
    imageUrl,
    analyzeImage,
    reset,
    retry
  };
}