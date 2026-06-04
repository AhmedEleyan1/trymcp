import React from 'react';

// figma: card heading | key=62311d193bef1cb4a08dae085bf58ef2ee704f4e | variants: Background='no'|'yes', Size='Small'|'Medium'

export interface CardHeadingProps {
  background?: boolean;
  size?: 'medium' | 'small';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const CardHeading: React.FC<CardHeadingProps> = ({ background = false, size = 'medium', label, onClick, children }: CardHeadingProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">CardHeading</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Background:</strong> {String(background)}</div>
        <div><strong>Size:</strong> {String(size)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
