import { useEffect } from 'react';

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: '✅',
    error: '❌',
    info: 'ℹ️',
  };

  return (
    <div className={`toast ${type}`} onClick={onClose}>
      <span>{icons[type] || 'ℹ️'}</span>
      <span>{message}</span>
    </div>
  );
}

export default Toast;
