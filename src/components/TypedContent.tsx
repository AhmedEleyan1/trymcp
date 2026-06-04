import React from 'react';

// figma: Typed Content | key=436ab74d48f0fd25b0b8732c7031046af496c9d3 | variants: state='initial'|'fully typed'

export interface TypedContentProps {
  state?: 'fully typed' | 'initial';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TypedContent: React.FC<TypedContentProps> = ({ state = 'fully typed', label, onClick, children }: TypedContentProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TypedContent</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>state:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
