import { useEffect } from 'react';
import './Toast.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'default';

export interface ToastProps {
  /** Toast message content */
  message: string;
  /** Visual variant */
  type?: ToastType;
  /** Duration in ms before auto-dismiss (0 = no auto-dismiss) */
  duration?: number;
  /** Show manual close button */
  closeable?: boolean;
  /** Whether toast is visible (for animations) */
  visible?: boolean;
  /** Callback when toast is dismissed */
  onClose?: () => void;
  /** Callback when close button is clicked */
  onManualClose?: () => void;
}

const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/** Toast notification component - appears bottom right with fade/slide transition */
export const Toast = ({
  message,
  type = 'default',
  duration = 5000,
  closeable = true,
  visible = true,
  onClose,
  onManualClose,
}: ToastProps) => {
  useEffect(() => {
    if (duration <= 0) return;
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const handleClose = () => {
    onManualClose?.();
    onClose?.();
  };

  if (!visible) return null;

  return (
    <div
      className={`toast toast--${type} toast--visible`}
      role="alert"
      aria-live="polite"
    >
      <span className="toast-message">{message}</span>
      {closeable && (
        <button
          type="button"
          className="toast-close"
          onClick={handleClose}
          aria-label="Close notification"
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
};
