import React from 'react';

// figma: Range Percentage | key=4fb0d94011d88b8d08f99f02ea63ba179c4f8918 | variants: Value='100'|'90'

export interface RangePercentageProps {
  value?: '100' | '90';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const RangePercentage: React.FC<RangePercentageProps> = ({ value = '100', label, onClick, children }: RangePercentageProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">RangePercentage</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Value:</strong> {String(value)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
