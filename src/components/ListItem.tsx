import React from 'react';

// figma: list item | key=8b18b4dfc51292ab2e969f0294e9328c7a3cb6da | variants: State='pressed'|'loading'|'1 inactive result'|'hover'|'default', Size='small'|'default'

export interface ListItemProps {
  state?: '1 inactive result' | 'default' | 'hover' | 'loading' | 'pressed';
  size?: 'default' | 'small';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const ListItem: React.FC<ListItemProps> = ({ state = '1 inactive result', size = 'default', label, onClick, children }: ListItemProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">ListItem</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>State:</strong> {String(state)}</div>
        <div><strong>Size:</strong> {String(size)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
