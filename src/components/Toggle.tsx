import React from 'react';

// figma: Toggle | key=b19ebe68611ee8d2bbae81b9217d68ba759d1a6c | variants: State On/Off='offHover'|'True'|'onHover'|'False'|'Disabled'

export interface ToggleProps {
  stateOnOff?: 'disabled' | 'false' | 'true' | 'offhover' | 'onhover';
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  stateOnOff = 'false',
  checked = false,
  onChange,
  label,
}) => {
  const isChecked = checked || stateOnOff === 'true' || stateOnOff === 'onhover';
  const isDisabled = stateOnOff === 'disabled';
  
  let toggleBg = isChecked ? 'bg-purple' : 'bg-warm-gray-4';
  if (isDisabled) {
    toggleBg += ' opacity-50 cursor-not-allowed';
  } else if (stateOnOff.endsWith('hover')) {
    toggleBg += ' brightness-90';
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
      <div className={`w-9 h-5 rounded-full ${toggleBg} p-[2px] transition-colors duration-200`}>
        <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 transform ${isChecked ? 'translate-x-4' : 'translate-x-0'}`} />
      </div>
      {label && <span className="text-paragraph-xs text-neutral-900">{label}</span>}
    </label>
  );
};
