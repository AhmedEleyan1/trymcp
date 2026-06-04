import React from 'react';

// figma: top card | key=797377cb34f24970d7bb39dc3fecad72d349e062 | variants: type='check in'|'stayovers'|'check out', state='not available'|'hover'|'default'|'pressed'

export interface TopCardProps {
  type?: 'check in' | 'check out' | 'stayovers';
  state?: 'default' | 'hover' | 'not available' | 'pressed';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TopCard: React.FC<TopCardProps> = ({ type = 'check in', state = 'default', label, onClick, children }: TopCardProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TopCard</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>type:</strong> {String(type)}</div>
        <div><strong>state:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
