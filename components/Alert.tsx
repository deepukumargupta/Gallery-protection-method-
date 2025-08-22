
import React, { useEffect } from 'react';
import type { AlertMessage } from '../types';

interface AlertProps {
  alert: AlertMessage;
  onDismiss: (id: number) => void;
}

const Alert: React.FC<AlertProps> = ({ alert, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(alert.id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [alert.id, onDismiss]);

  const bgColor = alert.type === 'success' ? 'bg-green-500' : 'bg-red-500';

  return (
    <div className={`fixed top-5 right-5 ${bgColor} text-white py-2 px-4 rounded-lg shadow-lg flex items-center animate-fade-in-down`}>
      <p>{alert.message}</p>
      <button onClick={() => onDismiss(alert.id)} className="ml-4 font-bold">
        &times;
      </button>
    </div>
  );
};

export default Alert;
