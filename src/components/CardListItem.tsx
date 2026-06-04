import React from 'react';

// figma: card list item | key=a7ee8c2f6b4b17c3b2564f4286442e4fd752b0b2 | variants: State='active'|'hover'|'expanded'|'default'

export interface CardListItemProps {
  state?: 'active' | 'default' | 'expanded' | 'hover';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const CardListItem: React.FC<CardListItemProps> = ({ state = 'active', label, onClick, children }: CardListItemProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">CardListItem</span>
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
