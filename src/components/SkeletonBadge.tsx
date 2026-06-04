import React from 'react';

// figma: skeleton badge | key=83be5c129644092b3355aa64ff002cbaae96519e | variants: State='State9'|'Load1'|'State10'|'Load4'|'Load3'|'Load2'|'Active'|'State6'|'State8'|'State7'

export interface SkeletonBadgeProps {
  state?: 'active' | 'load1' | 'load2' | 'load3' | 'load4' | 'state10' | 'state6' | 'state7' | 'state8' | 'state9';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const SkeletonBadge: React.FC<SkeletonBadgeProps> = ({ state = 'active', label, onClick, children }: SkeletonBadgeProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">SkeletonBadge</span>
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
