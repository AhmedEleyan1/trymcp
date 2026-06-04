import React from 'react';

// figma: table cell | key=3ddab8566757e4c4a78353f3890ce72b60969aa1 | variants: Type='Check & Text'|'Checkbox'|'Link'|'Result amount'|'Text'|'2 Check'|'Button'|'Pagination'|'Badge'|'Icon', Size='Small'|'Default'

export interface TableCellProps {
  type?: '2 check' | 'badge' | 'button' | 'check & text' | 'checkbox' | 'icon' | 'link' | 'pagination' | 'result amount' | 'text';
  size?: 'default' | 'small';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const TableCell: React.FC<TableCellProps> = ({ type = '2 check', size = 'default', label, onClick, children }: TableCellProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">TableCell</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Type:</strong> {String(type)}</div>
        <div><strong>Size:</strong> {String(size)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
