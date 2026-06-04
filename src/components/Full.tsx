import React from 'react';

// figma: Full | key=5532e39725a52112cb360fe56e5f8881b140af4e | variants: Type='error'|'View guidance'|'success'|'warning'|'information'

export interface FullProps {
  type?: 'view guidance' | 'error' | 'information' | 'success' | 'warning';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Full: React.FC<FullProps> = ({ type = 'view guidance', label, onClick, children }: FullProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Full</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Type:</strong> {String(type)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
