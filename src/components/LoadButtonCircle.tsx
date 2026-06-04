import React from 'react';

// figma: Load Button circle | key=07ad0ca42ef7ec689d314586791165fe262c12fd | variants: State='Load9'|'Load1'|'Load10'|'Load14'|'Load4'|'Load11'|'Load8'|'Load15'|'Load3'|'Load2'|'Load16'|'Done'|'Load6'|'Active'|'Load7'|'Load13'|'Load12'|'Load5'

export interface LoadButtonCircleProps {
  state?: 'active' | 'done' | 'load1' | 'load10' | 'load11' | 'load12' | 'load13' | 'load14' | 'load15' | 'load16' | 'load2' | 'load3' | 'load4' | 'load5' | 'load6' | 'load7' | 'load8' | 'load9';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const LoadButtonCircle: React.FC<LoadButtonCircleProps> = ({ state = 'active', label, onClick, children }: LoadButtonCircleProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">LoadButtonCircle</span>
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
