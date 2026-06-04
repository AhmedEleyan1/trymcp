import React from 'react';

// figma: Checkbox | key=84a92aeb40fd89854230efb77106b295b3f42b02 | variants: State='Inactive'|'Disabled active'|'Active'|'Disabled'|'Hover', Size='Small'|'Large'

export interface CheckboxProps {
  state?: 'active' | 'disabled' | 'disabled active' | 'hover' | 'inactive';
  size?: 'large' | 'small';
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  state = 'inactive',
  size = 'small',
  checked = false,
  onChange,
  label,
}) => {
  const isChecked = checked || state === 'active' || state === 'disabled active';
  const isDisabled = state.startsWith('disabled');
  
  const boxSize = size === 'large' ? 'w-[24px] h-[24px]' : 'w-[16px] h-[16px]';
  const labelSize = size === 'large' ? 'text-paragraph-sm' : 'text-paragraph-xs';
  
  let boxStyles = 'border rounded flex items-center justify-center transition-all';
  if (isChecked) {
    boxStyles += ' bg-purple border-purple text-white';
  } else {
    boxStyles += ' border-neutral-600 bg-white';
  }
  
  if (isDisabled) {
    boxStyles += ' opacity-50 cursor-not-allowed';
  } else if (state === 'hover') {
    boxStyles += ' border-neutral-900 shadow-sm';
  }
  
  return (
    <label className="flex items-center gap-sm cursor-pointer select-none">
      <input 
        type="checkbox"
        checked={isChecked}
        disabled={isDisabled}
        onChange={e => onChange && onChange(e.target.checked)}
        className="sr-only"
      />
      <div className={`${boxSize} ${boxStyles}`}>
        {isChecked && <span className="text-[10px] font-bold">✓</span>}
      </div>
      {label && <span className={`${labelSize} text-neutral-900 font-medium`}>{label}</span>}
    </label>
  );
};
