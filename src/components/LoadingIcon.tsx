import React from 'react';

// figma: loading icon | key=a65a9846ccf8c437c9d094a15e7c7a6030a8c987 | variants: state='1'|'3'|'4'|'2'

export interface LoadingIconProps {
  state?: '1' | '2' | '3' | '4';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const LoadingIcon: React.FC<LoadingIconProps> = ({ state = '1', label, onClick, children }: LoadingIconProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">LoadingIcon</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>state:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
