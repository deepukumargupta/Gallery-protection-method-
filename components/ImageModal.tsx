
import React, { useEffect } from 'react';
import type { ImageItem } from '../types';
import Watermark from './Watermark';

interface ImageModalProps {
  image: ImageItem | null;
  onClose: () => void;
}

const ImageModal: React.FC<ImageModalProps> = ({ image, onClose }) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl max-h-[90vh] p-4 bg-gray-900 rounded-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 bg-white text-gray-900 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold z-10 hover:bg-indigo-400 hover:text-white transition-colors"
          aria-label="Close image view"
        >
          &times;
        </button>
        <div className="relative overflow-hidden rounded-md">
            <img
                src={image.src}
                alt="Enlarged gallery view"
                className="w-full h-full object-contain max-h-[85vh] pointer-events-none"
                draggable="false"
            />
            <Watermark />
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
