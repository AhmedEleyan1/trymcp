import React from 'react';

// figma: back button | key=eee443bcc2bf893c544efa68683aea0c93a7da6d | variants: state='hover'|'default'|'pressed'

export interface BackButtonProps {
  state?: 'default' | 'hover' | 'pressed';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const BackButton: React.FC<BackButtonProps> = ({ state = 'default', label = 'Back to Companies & Rates', onClick }) => {
  let stateStyles = 'text-purple hover:text-burgundy';
  if (state === 'pressed') stateStyles = 'scale-95 text-burgundy';
  
  return (
    <button 
      onClick={onClick}
      className={`inline-flex items-center gap-xs font-semibold text-label-md transition-all ${stateStyles}`}
    >
      <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
      </svg>
      {label}
    </button>
  );
};
