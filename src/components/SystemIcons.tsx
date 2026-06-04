import React from 'react';

// figma: System icons | key=dab5d8408b012254c0d5983d47ed991d8c8a3a10 | variants: Icon='Check'

export interface SystemIconsProps {
  icon?: 'check';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const SystemIcons: React.FC<SystemIconsProps> = ({ icon = 'check', label, onClick, children }: SystemIconsProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">SystemIcons</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Icon:</strong> {String(icon)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
