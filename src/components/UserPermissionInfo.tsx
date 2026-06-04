import React from 'react';

// figma: user permission info | key=abbab24d99d56492cd6517db81b7ef250d04763f | variants: Property 1='closed'|'open'

export interface UserPermissionInfoProps {
  property1?: 'closed' | 'open';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const UserPermissionInfo: React.FC<UserPermissionInfoProps> = ({ property1 = 'closed', label, onClick, children }: UserPermissionInfoProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">UserPermissionInfo</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Property 1:</strong> {String(property1)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
