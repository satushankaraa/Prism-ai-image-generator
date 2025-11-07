
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ImageDisplay } from './components/ImageDisplay';
import { GenerateButton } from './components/GenerateButton';
import { generateImageFromText } from './services/geminiService';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateClick = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const generatedImageBase64 = await generateImageFromText(prompt);
      
      if (generatedImageBase64) {
        setGeneratedImageUrl(`data:image/png;base64,${generatedImageBase64}`);
      } else {
        throw new Error("The AI model did not return an image. Please try a different prompt.");
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt]);

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <div className="container mx-auto px-4 py-8">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Controls Column */}
          <div className="flex flex-col space-y-6">
            <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-semibold text-cyan-400 mb-4">1. Describe the Image</h2>
              <PromptInput
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'A photorealistic portrait of a cat wearing a tiny wizard hat', 'A synthwave cityscape at dusk'"
                disabled={isLoading}
              />
            </div>
            <div className="sticky bottom-4">
              <GenerateButton
                onClick={handleGenerateClick}
                isLoading={isLoading}
                disabled={!prompt}
              />
            </div>
          </div>

          {/* Display Column */}
          <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-semibold text-cyan-400 mb-4">Result</h2>
            <ImageDisplay
              generatedUrl={generatedImageUrl}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
