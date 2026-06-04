import React from 'react';

// figma: search company and fill | key=bd1ad69215f29acd2ac2ad9e6aa5b7cf58441d85 | variants: Property 1='pedrocle'|'maintenance'|'none'|'pedro'

export interface SearchCompanyAndFillProps {
  property1?: 'maintenance' | 'none' | 'pedro' | 'pedrocle';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const SearchCompanyAndFill: React.FC<SearchCompanyAndFillProps> = ({ property1 = 'maintenance', label, onClick, children }: SearchCompanyAndFillProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">SearchCompanyAndFill</span>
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
