
import React, { useState, useEffect, useCallback } from 'react';
import type { ImageItem, AlertMessage } from './types';
import { useImageProtection } from './hooks/useImageProtection';
import ImageUploader from './components/ImageUploader';
import ImageGrid from './components/ImageGrid';
import ImageModal from './components/ImageModal';
import Alert from './components/Alert';
import InstallPWAButton from './components/InstallPWAButton';

const App: React.FC = () => {
  useImageProtection();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [selectedImage, setSelectedImage] = useState<ImageItem | null>(null);
  const [alerts, setAlerts] = useState<AlertMessage[]>([]);

  useEffect(() => {
    const fetchInitialImages = () => {
      const initialImages = Array.from({ length: 50 }, (_, i) => ({
        id: `picsum-${Date.now()}-${i}`,
        src: `https://picsum.photos/500/500?random=${i}`,
      }));
      setImages(initialImages);
    };
    fetchInitialImages();
  }, []);

  const addAlert = (message: string, type: 'success' | 'error') => {
    const newAlert: AlertMessage = {
      id: Date.now(),
      message,
      type,
    };
    setAlerts((prevAlerts) => [...prevAlerts, newAlert]);
  };
  
  const dismissAlert = (id: number) => {
    setAlerts((prevAlerts) => prevAlerts.filter((alert) => alert.id !== id));
  };

  const handleImagesAdded = useCallback((files: File[]) => {
    const newImages: ImageItem[] = [];
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newImages.push({
          id: `${file.name}-${Date.now()}`,
          src: reader.result as string,
        });
        // This check ensures we update state only after all files are read
        if (newImages.length === files.length) {
          setImages((prevImages) => [...newImages, ...prevImages]);
        }
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleImageClick = (image: ImageItem) => {
    setSelectedImage(image);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="protector-overlay" />
      <header className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
            Deepu Gupta Secure Gallery
          </h1>
          <p className="mt-2 text-lg text-gray-400">A Modern & Protected Image Showcase</p>
        </div>
        <div className="mt-4 md:mt-0">
          <InstallPWAButton />
        </div>
      </header>
      <main className="container mx-auto px-4">
        <ImageUploader onImagesAdded={handleImagesAdded} setAlert={addAlert} />
        <ImageGrid images={images} onImageClick={handleImageClick} />
      </main>
      <ImageModal image={selectedImage} onClose={handleCloseModal} />
      <div className="fixed top-5 right-5 z-50 space-y-2">
         {alerts.map((alert) => (
           <Alert key={alert.id} alert={alert} onDismiss={dismissAlert} />
         ))}
      </div>
       <footer className="text-center py-6 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Deepu Gupta. All Rights Reserved.</p>
        <p>Content is protected. Unauthorized use is prohibited.</p>
      </footer>
    </div>
  );
};

export default App;
