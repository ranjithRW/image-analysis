import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  const isApiKeyError = message.toLowerCase().includes('api key');

  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-lg">
      <div className="flex items-start space-x-3">
        <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-red-800 mb-2">
            {isApiKeyError ? 'Configuration Required' : 'Oops! Something went wrong'}
          </h3>
          <p className="text-red-700 mb-4">{message}</p>
          
          {isApiKeyError && (
            <div className="bg-white border border-red-200 rounded-lg p-4 mb-4">
              <h4 className="font-medium text-red-800 mb-2">How to fix this:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-red-700">
                <li>Get an API key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="underline hover:text-red-800">OpenAI Platform</a></li>
                <li>Create a <code className="bg-red-100 px-1 rounded">.env</code> file in your project root</li>
                <li>Add: <code className="bg-red-100 px-1 rounded">VITE_OPENAI_API_KEY=your_api_key_here</code></li>
                <li>Restart the development server</li>
              </ol>
            </div>
          )}
          
          {onRetry && !isApiKeyError && (
            <button
              onClick={onRetry}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}