
import React, { useRef } from 'react';
import { UploadIcon } from './icons';

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  imageUrl: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, imageUrl }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className="relative w-full aspect-video border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center text-gray-400 cursor-pointer hover:border-cyan-400 hover:text-cyan-400 transition-all duration-300 bg-gray-900/50 overflow-hidden"
      onClick={handleClick}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      {imageUrl ? (
        <img src={imageUrl} alt="Uploaded preview" className="w-full h-full object-contain" />
      ) : (
        <div className="text-center">
          <UploadIcon className="w-10 h-10 mx-auto mb-2" />
          <p className="font-semibold">Click to upload an image</p>
          <p className="text-sm">PNG, JPG, or WEBP</p>
        </div>
      )}
    </div>
  );
};
