import React from 'react';

// figma: tab button | key=f67a4525615b9a9675143f41b35017388efa9c4a | variants: state='active'|'inactive'|'next'|'previous', hover='no'|'yes'

export interface TabButtonProps {
  state?: 'active' | 'inactive' | 'next' | 'previous';
  hover?: boolean;
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TabButton: React.FC<TabButtonProps> = ({ state = 'active', hover = false, label, onClick, children }: TabButtonProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TabButton</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>state:</strong> {String(state)}</div>
        <div><strong>hover:</strong> {String(hover)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
