import React from 'react';

// figma: Chargers | key=c7b2dc21e2dad9e982aded947a693d9f870535f6 | variants: Property 1='CCS Combo Type 2'|'CHADEMO'|'Type 2'|'CCS Combo Type 1'|'Type 1'

export interface ChargersProps {
  property1?: 'ccs combo type 1' | 'ccs combo type 2' | 'chademo' | 'type 1' | 'type 2';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Chargers: React.FC<ChargersProps> = ({ property1 = 'ccs combo type 1', label, onClick, children }: ChargersProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Chargers</span>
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
