
import React from 'react';
import { SparklesIcon } from './icons';

export const Header: React.FC = () => (
  <header className="text-center">
    <div className="flex items-center justify-center gap-4 mb-2">
       <SparklesIcon className="w-10 h-10 text-cyan-400" />
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
        Prism AI Photo Studio
      </h1>
    </div>
    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
      Transform your images with the power of generative AI. Upload a photo, describe your vision, and watch it come to life.
    </p>
  </header>
);
