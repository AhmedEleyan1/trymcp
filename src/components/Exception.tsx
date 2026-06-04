import React from 'react';

// figma: exception | key=952d01aa712063a0a7f968fae25cec5eb07e7b70 | variants: Property 1='closed'|'Open'

export interface ExceptionProps {
  property1?: 'open' | 'closed';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Exception: React.FC<ExceptionProps> = ({ property1 = 'open', label, onClick, children }: ExceptionProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Exception</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Property 1:</strong> {String(property1)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
