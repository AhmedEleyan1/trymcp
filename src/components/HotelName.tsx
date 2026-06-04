import React from 'react';

// figma: hotel name | key=4873c2b3b57f743b9c0c172adfb7458de8f06011 | variants: Dropdown='No'|'Yes', State='Active'|'Hover'|'Default'

export interface HotelNameProps {
  dropdown?: boolean;
  state?: 'active' | 'default' | 'hover';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const HotelName: React.FC<HotelNameProps> = ({ dropdown = false, state = 'active', label, onClick, children }: HotelNameProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">HotelName</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Dropdown:</strong> {String(dropdown)}</div>
        <div><strong>State:</strong> {String(state)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
