import React from 'react';

// figma: Add company list components | key=8c4778433afe157ba1c14764e422b3e0f2abb61e | variants: State='created'|'no results'|'Loading'|'created-no notification'|'Inactive'|'error creation'|'New company'|'In salesforce', Size='default'

export interface AddCompanyListComponentsProps {
  state?: 'in salesforce' | 'inactive' | 'loading' | 'new company' | 'created' | 'created-no notification' | 'error creation' | 'no results';
  size?: 'default';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const AddCompanyListComponents: React.FC<AddCompanyListComponentsProps> = ({ state = 'in salesforce', size = 'default', label, onClick, children }: AddCompanyListComponentsProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">AddCompanyListComponents</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>State:</strong> {String(state)}</div>
        <div><strong>Size:</strong> {String(size)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
