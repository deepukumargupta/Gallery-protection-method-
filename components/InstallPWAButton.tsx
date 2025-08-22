import React from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

const InstallPWAButton: React.FC = () => {
  const { canInstall, triggerInstall } = usePWAInstall();

  if (!canInstall) {
    return null;
  }

  return (
    <button
      onClick={triggerInstall}
      className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75 transition-colors duration-200 flex items-center"
      aria-label="Install App"
      title="Install App"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      Install App
    </button>
  );
};

export default InstallPWAButton;
