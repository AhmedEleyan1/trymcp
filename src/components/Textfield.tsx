import React from 'react';

// figma: Textfield | key=318b6f22593992c376a5798878f1944497429adf | variants: Style='Outlined'|'White', State='Placeholder'|'FIlled'|'Disabled'|'Hover'|'Error'|'Active'

export interface TextfieldProps {
  style?: 'outlined' | 'white';
  state?: 'active' | 'disabled' | 'error' | 'filled' | 'hover' | 'placeholder';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Textfield: React.FC<TextfieldProps> = ({ style = 'outlined', state = 'active', label, onClick, children }: TextfieldProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Textfield</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Style:</strong> {String(style)}</div>
        <div><strong>State:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
