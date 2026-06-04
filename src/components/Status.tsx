import React from 'react';

// figma: _status | key=fd58638e8526bd4d70cf4bfa88dc6cd334e8d62a | variants: Property 1='⭐️ New'

export interface StatusProps {
  property1?: '⭐️ new';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Status: React.FC<StatusProps> = ({ property1 = '⭐️ new', label, onClick, children }: StatusProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Status</span>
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
