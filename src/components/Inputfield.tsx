import React from 'react';

// figma: Inputfield | key=68ea748184b10662f70e64e7212870fadd75dce3 | variants: Type='Filled'|'Placeholder', Size='Large'

export interface InputfieldProps {
  type?: 'active' | 'disabled' | 'error' | 'filled' | 'hover' | 'placeholder';
  size?: 'large' | 'medium' | 'small';
  outlined?: boolean;
  label?: string;
  supportingText?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export const Inputfield: React.FC<InputfieldProps> = ({
  type = 'placeholder',
  size = 'medium',
  outlined = true,
  label = 'Label',
  supportingText,
  value,
  onChange,
  placeholder = 'Enter text...',
}) => {
  let borderStyles = outlined 
    ? 'border border-neutral-600 rounded-sm' 
    : 'border-b border-neutral-600 rounded-none';
    
  let stateStyles = 'bg-white text-neutral-900 focus:outline-none focus:border-purple';
  if (type === 'disabled') {
    stateStyles = 'bg-warm-gray-1 text-neutral-600 border-neutral-600 cursor-not-allowed';
  } else if (type === 'error') {
    stateStyles = 'border-error text-error-dark focus:border-error-dark bg-error-light';
  } else if (type === 'hover') {
    stateStyles += ' border-neutral-900';
  }
  
  const sizeStyles = size === 'small' 
    ? 'p-xs text-paragraph-xs' 
    : size === 'large' 
      ? 'p-md text-paragraph-lg' 
      : 'p-sm text-paragraph-sm';
      
  return (
    <div className="flex flex-col gap-xs w-full text-left">
      {label && <label className="text-label-sm font-semibold text-neutral-900">{label}</label>}
      <input 
        type="text" 
        value={value}
        onChange={onChange}
        disabled={type === 'disabled'}
        placeholder={placeholder}
        className={`${borderStyles} ${stateStyles} ${sizeStyles} w-full transition-all`}
      />
      {supportingText && (
        <span className={`text-paragraph-xs ${type === 'error' ? 'text-error' : 'text-neutral-600'}`}>
          {supportingText}
        </span>
      )}
    </div>
  );
};
