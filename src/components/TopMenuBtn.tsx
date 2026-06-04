import React from 'react';

// figma: top menu btn | key=4a59ae97c2a06e772e853cad53042cf094326bc6 | variants: Type='picture'|'profile'|'notification', State='active'|'hover'|'default'

export interface TopMenuBtnProps {
  type?: 'notification' | 'picture' | 'profile';
  state?: 'active' | 'default' | 'hover';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TopMenuBtn: React.FC<TopMenuBtnProps> = ({ type = 'notification', state = 'active', label, onClick, children }: TopMenuBtnProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TopMenuBtn</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Type:</strong> {String(type)}</div>
        <div><strong>State:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
