import React from 'react';
import { Zap, Github, Heart } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { LoadingSpinner } from './components/LoadingSpinner';
import { RoastResult } from './components/RoastResult';
import { ErrorMessage } from './components/ErrorMessage';
import { useImageAnalysis } from './hooks/useImageAnalysis';

function App() {
  const { result, uploadState, imageUrl, analyzeImage, reset, retry } = useImageAnalysis();

  const isProcessing = uploadState.isUploading || uploadState.isAnalyzing;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-orange-100 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-xl">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                Image describition
              </h1>
              {/* <p className="text-sm text-gray-600">AI-Powered Comedy Club</p> */}
            </div>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
            title="View on GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {!result && !isProcessing && !uploadState.error && (
          <div className="text-center mb-12">
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Ready to get <span className="text-orange-600">image describition</span>? 🔥
              </h2>
              {/* <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Upload your photo and let our AI comedian give you a safe, witty roast that'll make you laugh!
                Perfect for social media or just having fun with friends.
              </p> */}
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-8 text-center">
              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-orange-100">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">📸</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Upload Photo</h3>
                <p className="text-gray-600 text-sm">Drop your image or click to select</p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-purple-100">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">AI Analysis</h3>
                <p className="text-gray-600 text-sm">Our bot analyzes your photo safely</p>
              </div>

              <div className="bg-white/50 backdrop-blur-sm rounded-xl p-6 border border-red-100">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl">🔥</span>
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">Get analysis</h3>
                <p className="text-gray-600 text-sm">Enjoy your personalized, safe roast!</p>
              </div>
            </div>
          </div>
        )}

        {/* Upload Area or Results */}
        <div className="space-y-8">
          {uploadState.error && (
            <ErrorMessage message={uploadState.error} onRetry={retry} />
          )}

          {!result && !isProcessing && !uploadState.error && (
            <ImageUploader onImageSelect={analyzeImage} isDisabled={isProcessing} />
          )}

          {isProcessing && (
            <LoadingSpinner
              message={
                uploadState.isUploading
                  ? "Processing your photo..."
                  : "Image analysis... 🤖✨"
              }
            />
          )}

          {result && imageUrl && (
            <div className="flex justify-center">
              <RoastResult
                result={result}
                imageUrl={imageUrl}
                onReset={reset}
              />
            </div>
          )}
        </div>

        {/* Safety Notice */}
        {/* <div className="mt-16 bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <h3 className="font-semibold text-green-800 mb-2">Safe & Fun Roasting 🛡️</h3>
          <p className="text-green-700 text-sm max-w-2xl mx-auto">
            Our AI is designed to keep roasts playful and appropriate for all audiences.
            No offensive content, just lighthearted fun that everyone can enjoy and share!
          </p>
        </div> */}
      </main>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center text-gray-600">
          <p className="flex items-center justify-center space-x-1">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>By</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;