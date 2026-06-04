import React from 'react';

// figma: Load Link button | key=3fa9f30da0b6aa988f7e1aae957c40ac85fc8e27 | variants: State='Load7'|'Load1'|'Load4'|'Load8'|'Load3'|'Load2'|'Done'|'Load6'|'Active'|'hover'|'Load5'

export interface LoadLinkButtonProps {
  state?: 'active' | 'done' | 'load1' | 'load2' | 'load3' | 'load4' | 'load5' | 'load6' | 'load7' | 'load8' | 'hover';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const LoadLinkButton: React.FC<LoadLinkButtonProps> = ({ state = 'active', label, onClick, children }: LoadLinkButtonProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">LoadLinkButton</span>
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
