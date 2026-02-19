import { Toast } from './Toast';
import './Toast.css';

export interface ToastConfig {
  id: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info' | 'default';
  duration?: number;
  closeable?: boolean;
}

interface ToastContainerProps {
  toasts: ToastConfig[];
  onClose: (id: string) => void;
}

/** Container that positions toasts at bottom right */
export const ToastContainer = ({ toasts, onClose }: ToastContainerProps) => {
  return (
    <div className="toast-container" aria-label="Notifications">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-wrapper"
          style={{ '--toast-index': toasts.indexOf(toast) } as React.CSSProperties}
        >
          <Toast
            message={toast.message}
            type={toast.type}
            duration={toast.duration}
            closeable={toast.closeable}
            onClose={() => onClose(toast.id)}
            onManualClose={() => onClose(toast.id)}
          />
        </div>
      ))}
    </div>
  );
};
