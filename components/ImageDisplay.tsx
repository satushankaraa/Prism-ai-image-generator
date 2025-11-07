
import React from 'react';
import { ImageIcon, AlertTriangleIcon, DownloadIcon } from './icons';

interface ImageDisplayProps {
  generatedUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

interface ImagePanelProps {
  title: string;
  imageUrl: string | null;
  onDownload?: () => void;
  children?: React.ReactNode;
}

const ImagePanel: React.FC<ImagePanelProps> = ({ title, imageUrl, onDownload, children }) => (
  <div className="flex-1">
    <h3 className="text-lg font-medium text-gray-300 mb-3 text-center">{title}</h3>
    <div className="relative group aspect-video bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center border border-gray-700">
      {imageUrl && <img src={imageUrl} alt={title} className="w-full h-full object-contain" />}
      {children}
      {imageUrl && onDownload && (
        <button
          onClick={onDownload}
          className="absolute top-3 right-3 bg-gray-900/60 backdrop-blur-sm text-white p-2 rounded-full hover:bg-cyan-500/80 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Download image"
          title="Download image"
        >
          <DownloadIcon className="w-5 h-5" />
        </button>
      )}
    </div>
  </div>
);

const LoadingSkeleton: React.FC = () => (
  <div className="absolute inset-0 bg-gray-900 animate-pulse flex flex-col items-center justify-center p-4">
    <div className="w-16 h-16 bg-gray-700 rounded-lg mb-4"></div>
    <div className="w-3/4 h-4 bg-gray-700 rounded-full mb-2"></div>
    <div className="w-1/2 h-4 bg-gray-700 rounded-full"></div>
  </div>
);

const Placeholder: React.FC<{ message: string }> = ({ message }) => (
  <div className="text-center text-gray-500 p-4">
    <ImageIcon className="w-12 h-12 mx-auto mb-2" />
    <p>{message}</p>
  </div>
);

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ generatedUrl, isLoading, error }) => {
  const handleDownload = () => {
    if (!generatedUrl) return;
    const link = document.createElement('a');
    link.href = generatedUrl;
    link.download = 'prism-ai-generated.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <ImagePanel title="Generated Image" imageUrl={generatedUrl} onDownload={generatedUrl ? handleDownload : undefined}>
      {isLoading && <LoadingSkeleton />}
      {!isLoading && error && (
        <div className="text-center text-red-400 p-4">
          <AlertTriangleIcon className="w-12 h-12 mx-auto mb-2" />
          <p className="font-semibold">Generation Failed</p>
          <p className="text-sm">{error}</p>
        </div>
      )}
      {!isLoading && !error && !generatedUrl && <Placeholder message="Your generated image will appear here." />}
    </ImagePanel>
  );
};
