import React from 'react';

// figma: modal content | key=43f2a4117311dd39dc866767f475b66ce8428b75 | variants: Type='list'|'text'|'booking'|'table'

export interface ModalContentProps {
  type?: 'booking' | 'list' | 'table' | 'text';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const ModalContent: React.FC<ModalContentProps> = ({ type = 'booking', label, onClick, children }: ModalContentProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">ModalContent</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Type:</strong> {String(type)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
