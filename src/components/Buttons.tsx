import React from 'react';

// figma: Buttons | key=20e403be798f7a9d7300a0d6184e71655b4c02c0 | variants: Type='Secondary'|'Negative'|'Link Button'|'Primary', Size='Small'|'Medium', State='Hover'|'Disabled'|'Pressed'|'Default'

export interface ButtonsProps {
  type?: 'link button' | 'negative' | 'primary' | 'secondary';
  size?: 'medium' | 'small';
  state?: 'default' | 'disabled' | 'hover' | 'pressed';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Buttons: React.FC<ButtonsProps> = ({
  type = 'primary',
  size = 'medium',
  state = 'default',
  label = 'Button',
  onClick,
  children,
}) => {
  let baseStyles = 'inline-flex items-center justify-center rounded-sm font-semibold transition-all duration-200 cursor-pointer shadow-sm active:scale-[0.98]';
  
  // Size mapping
  const sizeStyles = size === 'small' 
    ? 'px-sm py-xs text-label-sm' 
    : 'px-md py-sm text-label-md';
    
  // Type / variant mapping
  let typeStyles = '';
  if (type === 'primary') {
    typeStyles = 'bg-purple text-white hover:bg-burgundy';
  } else if (type === 'secondary') {
    typeStyles = 'bg-transparent border border-purple text-purple hover:bg-light-pink-40';
  } else if (type === 'negative') {
    typeStyles = 'bg-error text-white hover:bg-error-dark';
  } else if (type === 'link button') {
    typeStyles = 'bg-transparent text-purple underline shadow-none active:scale-100 hover:text-burgundy p-0';
  }
  
  // State styling
  if (state === 'disabled') {
    typeStyles += ' opacity-50 pointer-events-none';
  } else if (state === 'hover') {
    typeStyles += ' brightness-95';
  } else if (state === 'pressed') {
    typeStyles += ' scale-95';
  }
  
  return (
    <button 
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles} ${typeStyles}`}
    >
      {children || label}
    </button>
  );
};
