import React from 'react';

// figma: search modal | key=e57f4519454a684436d3c775f35ee2765da772e0 | variants: State='loading'|'results companies'|'results groups'|'results guests'|'results all'|'recent'|'default'|'No results'

export interface SearchModalProps {
  state?: 'no results' | 'default' | 'loading' | 'recent' | 'results all' | 'results companies' | 'results groups' | 'results guests';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const SearchModal: React.FC<SearchModalProps> = ({ state = 'no results', label, onClick, children }: SearchModalProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">SearchModal</span>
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
