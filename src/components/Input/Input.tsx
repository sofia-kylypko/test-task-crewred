import { useState, useCallback } from 'react';
import './Input.css';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Input type - password shows visibility toggle */
  type?: 'text' | 'password' | 'number' | 'email' | 'search';
  /** Show clear button when input has value */
  clearable?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Additional class name */
  className?: string;
  /** Callback when clear button is clicked */
  onClear?: () => void;
}

const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const ClearIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

/** Smart Input component with password visibility toggle and clearable option */
export const Input = ({
  type = 'text',
  clearable = false,
  placeholder,
  disabled = false,
  className = '',
  value,
  defaultValue,
  onChange,
  onClear,
  ...rest
}: InputProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');
  const [showPassword, setShowPassword] = useState(false);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const hasValue = String(currentValue ?? '').length > 0;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalValue(e.target.value);
      onChange?.(e);
    },
    [isControlled, onChange]
  );

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!isControlled) setInternalValue('');
      onChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
      onClear?.();
    },
    [isControlled, onChange, onClear]
  );

  const inputType =
    type === 'password' && showPassword ? 'text' : type;

  const showClearButton = clearable && hasValue && !disabled;
  const showPasswordToggle = type === 'password' && !disabled;

  return (
    <div className={`input-wrapper ${className}`.trim()}>
      <input
        type={inputType}
        className="input-field"
        placeholder={placeholder}
        disabled={disabled}
        value={isControlled ? value : undefined}
        defaultValue={!isControlled ? defaultValue : undefined}
        onChange={handleChange}
        aria-label={placeholder}
        {...rest}
      />
      <span className="input-suffix">
        {showClearButton && (
          <button
            type="button"
            className="input-action input-clear"
            onClick={handleClear}
            aria-label="Clear input"
            tabIndex={-1}
          >
            <ClearIcon />
          </button>
        )}
        {showPasswordToggle && (
          <button
            type="button"
            className="input-action input-toggle-password"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </span>
    </div>
  );
};
