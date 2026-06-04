import React from 'react';

// figma: number button | key=715dd62971e964a9764b3110109933edfbed8b53 | variants: State='Selected'|'Selected Pressed'|'Hover Pressed'|'Hover'|'First item'|'Default'|'Last item'|'Range selected', Hover='No'|'Yes', Outline='No'|'Yes'

export interface NumberButtonProps {
  state?: 'default' | 'first item' | 'hover' | 'hover pressed' | 'last item' | 'range selected' | 'selected' | 'selected pressed';
  hover?: boolean;
  outline?: boolean;
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const NumberButton: React.FC<NumberButtonProps> = ({ state = 'default', hover = false, outline = false, label, onClick, children }: NumberButtonProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">NumberButton</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>State:</strong> {String(state)}</div>
        <div><strong>Hover:</strong> {String(hover)}</div>
        <div><strong>Outline:</strong> {String(outline)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
