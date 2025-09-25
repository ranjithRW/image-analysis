import React, { useCallback } from 'react';
import { Upload, Camera } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  isDisabled: boolean;
}

export function ImageUploader({ onImageSelect, isDisabled }: ImageUploaderProps) {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  return (
    <div
      className={`relative border-2 border-dashed border-orange-300 rounded-xl p-12 text-center transition-all duration-300 ${
        isDisabled 
          ? 'opacity-50 cursor-not-allowed bg-gray-50' 
          : 'hover:border-orange-400 hover:bg-orange-50 cursor-pointer bg-white'
      }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        disabled={isDisabled}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
      />
      
      <div className="flex flex-col items-center space-y-4">
        <div className="flex space-x-4">
          <div className="p-3 bg-orange-100 rounded-full">
            <Upload className="w-8 h-8 text-orange-600" />
          </div>
          <div className="p-3 bg-purple-100 rounded-full">
            <Camera className="w-8 h-8 text-purple-600" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-gray-800">
            Drop your photo here or click to upload
          </h3>
          <p className="text-gray-600">
            Ready to get describe about Upload a photo and let's have some fun! 🔥
          </p>
          <p className="text-sm text-gray-500">
            JPG, PNG, GIF up to 10MB
          </p>
        </div>
      </div>
    </div>
  );
}