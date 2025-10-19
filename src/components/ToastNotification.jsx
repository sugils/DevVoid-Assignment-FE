import React from 'react';
import { useAppContext } from '../context/AppContext';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import '../styles/ToastNotification.css';

const ToastNotification = () => {
  const { notification } = useAppContext();

  if (!notification.show) return null;

  const getIcon = () => {
    switch (notification.type) {
      case 'success': return <CheckCircle2 size={22} />;
      case 'error': return <XCircle size={22} />;
      case 'warning': return <AlertTriangle size={22} />;
      case 'info': return <Info size={22} />;
      default: return <CheckCircle2 size={22} />;
    }
  };

  return (
    <div className={`toast-notification toast-${notification.type}`}>
      <div className="toast-icon">{getIcon()}</div>
      <div className="toast-content">
        <p className="toast-message">{notification.message}</p>
      </div>
    </div>
  );
};

export default ToastNotification;