import React from 'react';

// figma: Day | key=8ad158bd8e8e38c7d7faf367305582065da04e91 | variants: Property 1='Period added'|'Closed'|'Default'

export interface DayProps {
  property1?: 'closed' | 'default' | 'period added';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Day: React.FC<DayProps> = ({ property1 = 'closed', label, onClick, children }: DayProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Day</span>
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
