
import React from 'react';
import type { ImageItem } from '../types';
import Watermark from './Watermark';

interface ImageCardProps {
  image: ImageItem;
  onImageClick: (image: ImageItem) => void;
}

const ImageCard: React.FC<ImageCardProps> = ({ image, onImageClick }) => {
  return (
    <div
      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer aspect-square"
      onClick={() => onImageClick(image)}
    >
      <img
        src={image.src}
        alt="Gallery content"
        className="w-full h-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-110 pointer-events-none"
        // Prevent browser's native drag
        draggable="false"
      />
      <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-0 transition-opacity duration-300"></div>
      <Watermark />
    </div>
  );
};

export default ImageCard;
