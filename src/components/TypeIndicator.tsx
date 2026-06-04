import React from 'react';

// figma: type indicator | key=397c655caa6510be5b72a0550a7fae5edd5f9cb8 | variants: Property 1='Rectangle 1'

export interface TypeIndicatorProps {
  property1?: 'rectangle 1';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TypeIndicator: React.FC<TypeIndicatorProps> = ({ property1 = 'rectangle 1', label, onClick, children }: TypeIndicatorProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TypeIndicator</span>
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
