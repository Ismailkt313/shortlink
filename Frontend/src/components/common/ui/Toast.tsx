import React from 'react';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useToast } from '../../../hooks/useToast';
import './Toast.css';

const toastIcons = {
  success: <CheckCircle2 size={16} />,
  error: <AlertCircle size={16} />,
  info: <Info size={16} />,
  warning: <AlertTriangle size={16} />,
};

export const ToastContainer: React.FC = () => {
  const { toast, removeToast } = useToast();

  if (!toast) return null;

  return (
    <div className="ui-toast-container" aria-live="polite">
      <div className={`ui-toast ui-toast--${toast.type}`}>
        <span className="ui-toast__icon">{toastIcons[toast.type]}</span>
        <div className="ui-toast__content">
          <h5 className="ui-toast__title">{toast.title}</h5>
          {toast.description && <p className="ui-toast__desc">{toast.description}</p>}
        </div>
        <button
          className="ui-toast__close"
          onClick={removeToast}
          aria-label="Close notification"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};
