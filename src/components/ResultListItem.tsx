import React from 'react';

// figma: result list item | key=8622a4cd972f452e81af5cb72d5b5cfd3c0ed236 | variants: State='pressed'|'loading'|'last item'|'hover'|'default'

export interface ResultListItemProps {
  state?: 'default' | 'hover' | 'last item' | 'loading' | 'pressed';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const ResultListItem: React.FC<ResultListItemProps> = ({ state = 'default', label, onClick, children }: ResultListItemProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">ResultListItem</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>State:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
