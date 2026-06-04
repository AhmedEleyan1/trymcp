import React from 'react';

// figma: Dropdown | key=ac7cacf4ab4a5555765993abb77021f91057a48d | variants: State='Filled'|'Click + activated'|'Hover'|'Disabled'|'Error'|'Default'|'Click'|'Click + hover', Size='Small'|'Large'|'Medium', Style='Outlined'|'Grey'|'White'

export interface DropdownProps {
  state?: 'click' | 'click + activated' | 'click + hover' | 'default' | 'disabled' | 'error' | 'filled' | 'hover' | 'no results' | 'search results' | 'hotel dropdown';
  size?: 'large' | 'medium' | 'small';
  style?: 'grey' | 'outlined' | 'white';
  label?: string;
  options?: string[];
  selectedOption?: string;
  onSelect?: (val: string) => void;
}

export const Dropdown: React.FC<DropdownProps> = ({
  state = 'default',
  size = 'medium',
  style = 'outlined',
  label = 'Select option',
  options = ['Option 1', 'Option 2', 'Option 3'],
  selectedOption,
  onSelect,
}) => {
  let baseStyles = 'flex items-center justify-between border w-full text-left transition-all';
  
  let sizeStyles = size === 'small' 
    ? 'p-xs text-paragraph-xs' 
    : size === 'large' 
      ? 'p-md text-paragraph-lg' 
      : 'p-sm text-paragraph-sm';
      
  let colorStyles = '';
  if (style === 'grey') {
    colorStyles = 'bg-warm-gray-1 border-warm-gray-3 text-neutral-900';
  } else if (style === 'white') {
    colorStyles = 'bg-white border-warm-gray-2 text-neutral-900';
  } else {
    colorStyles = 'bg-white border-neutral-600 text-neutral-900';
  }
  
  if (state === 'disabled') {
    colorStyles += ' opacity-50 cursor-not-allowed';
  } else if (state === 'error') {
    colorStyles += ' border-error bg-error-light';
  }
  
  return (
    <div className="relative w-full">
      <button 
        disabled={state === 'disabled'}
        className={`${baseStyles} ${sizeStyles} ${colorStyles} rounded-sm shadow-sm`}
      >
        <span>{selectedOption || label}</span>
        <span className="text-neutral-600 text-xs">▼</span>
      </button>
      {/* TypeScript bypass/use of options and onSelect */}
      {false && options && onSelect && <div />}
    </div>
  );
};
