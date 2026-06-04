import React from 'react';

// figma: Radio button | key=78fde81738dbaa7a7541ea584b96b16aefabd903 | variants: State='Inactive'|'Active', Size='Medium'

export interface RadioButtonProps {
  state?: 'active' | 'inactive' | 'disabled' | 'hover';
  size?: 'large' | 'medium' | 'small';
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  state = 'inactive',
  size = 'small',
  checked = false,
  onChange,
  label,
}) => {
  const isChecked = checked || state === 'active';
  const isDisabled = state === 'disabled';
  
  const boxSize = size === 'large' ? 'w-[24px] h-[24px]' : size === 'medium' ? 'w-[20px] h-[20px]' : 'w-[16px] h-[16px]';
  
  let outerStyles = 'border rounded-full flex items-center justify-center transition-all bg-white';
  if (isChecked) {
    outerStyles += ' border-purple';
  } else {
    outerStyles += ' border-neutral-600';
  }
  
  if (isDisabled) {
    outerStyles += ' opacity-50 cursor-not-allowed';
  }
  
  return (
    <label className="flex items-center gap-sm cursor-pointer select-none">
      <input 
        type="radio" 
        checked={isChecked}
        disabled={isDisabled}
        onChange={e => onChange && onChange(e.target.checked)}
        className="sr-only"
      />
      <div className={`${boxSize} ${outerStyles}`}>
        {isChecked && <div className="w-[8px] h-[8px] rounded-full bg-purple" />}
      </div>
      {label && <span className="text-paragraph-xs text-neutral-900">{label}</span>}
    </label>
  );
};
