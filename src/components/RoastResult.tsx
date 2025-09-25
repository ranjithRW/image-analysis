import React from 'react';
import { Share2, RotateCcw } from 'lucide-react';
import { RoastResult as RoastResultType } from '../types';

interface RoastResultProps {
  result: RoastResultType;
  imageUrl: string;
  onReset: () => void;
}

export function RoastResult({ result, imageUrl, onReset }: RoastResultProps) {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Roast Me Bot',
          text: `${result.roast}\n\nGet roasted too at:`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Share cancelled or failed');
      }
    } else {
      // Fallback for browsers without Web Share API
      navigator.clipboard.writeText(`${result.roast}\n\nGet roasted too at: ${window.location.href}`);
      alert('Roast copied to clipboard! 📋');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md mx-auto">
      {/* Image Container */}
      <div className="relative">
        <img
          src={imageUrl}
          alt="Your photo"
          className="w-full h-80 object-cover"
        />
        <div className="absolute top-4 right-4">
          <button
            onClick={onReset}
            className="bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
            title="Upload new photo"
          >
            <RotateCcw className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Description */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold text-gray-800 mb-2">What I See:</h4>
          <p className="text-gray-600 text-sm leading-relaxed">{result.description}</p>
        </div>

        {/* Roast */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-4 text-white">
          <h4 className="font-bold mb-2 flex items-center">
            🔥 The Describe
          </h4>
          <p className="font-medium text-lg leading-relaxed">{result.roast}</p>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={handleShare}
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          
          <button
            onClick={onReset}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
          >
            New Photo
          </button>
        </div>
      </div>

      {/* Timestamp */}
      <div className="px-6 pb-4">
        <p className="text-xs text-gray-500 text-center">
          Roasted at {new Date(result.timestamp).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
}