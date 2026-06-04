import React from 'react';

// figma: menu icons | key=5377d7c8de9e631a0d3c6fdcb6b84eb2225ca39f | variants: icon='support'|'group'|'feedback'|'my hotel'|'Noshow'|'settings'|'guest'|'dashboard'|'companies', color='default'|'selected'

export interface MenuIconsProps {
  icon?: 'noshow' | 'companies' | 'dashboard' | 'feedback' | 'group' | 'guest' | 'my hotel' | 'settings' | 'support';
  color?: 'default' | 'selected';
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const MenuIcons: React.FC<MenuIconsProps> = ({ icon = 'noshow', color = 'default', label, onClick, children }: MenuIconsProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">MenuIcons</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>icon:</strong> {String(icon)}</div>
        <div><strong>color:</strong> {String(color)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
