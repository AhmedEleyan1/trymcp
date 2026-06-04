import React from 'react';

// figma: Table header | key=4bdf8d0a75be17de3e2b583c61bf212e9388c148 | variants: Help icon='False', Arrow='False', State='Default'

export interface TableHeaderProps {
  helpIcon?: boolean;
  arrow?: boolean;
  state?: 'default';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TableHeader: React.FC<TableHeaderProps> = ({ helpIcon = false, arrow = false, state = 'default', label, onClick, children }: TableHeaderProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TableHeader</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Help icon:</strong> {String(helpIcon)}</div>
        <div><strong>Arrow:</strong> {String(arrow)}</div>
        <div><strong>State:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
