import React from 'react';

// figma: _Tab | key=7c742ef242107684edd1fea3d05d842f35f79285 | variants: Guideline='HIG', Active='False', Line='None', Icon='False', Text='True'

export interface TabProps {
  guideline?: 'hig';
  active?: boolean;
  line?: 'none';
  icon?: boolean;
  text?: boolean;
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Tab: React.FC<TabProps> = ({ guideline = 'hig', active = false, line = 'none', icon = false, text = false, label, onClick, children }: TabProps) => {
  // Auto-layout mapping:
  // Layout primitives are built using flex containers styled with tokens
  return (
    <div 
      onClick={onClick}
      className="p-md border border-dashed border-warm-gray-3 rounded-sm flex flex-col gap-sm bg-warm-gray-1 text-left"
    >
      <div className="flex items-center justify-between border-b border-warm-gray-2 pb-xs mb-xs">
        <span className="text-label-sm font-bold text-purple">Tab</span>
        <span className="text-paragraph-xs text-neutral-600 bg-white px-xs py-[2px] rounded-sm border border-warm-gray-2">Figma instance</span>
      </div>
      
      {label && <div className="text-paragraph-sm font-semibold text-neutral-900">{label}</div>}
      
      <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
        <div><strong>Guideline:</strong> {String(guideline)}</div>
        <div><strong>Active:</strong> {String(active)}</div>
        <div><strong>Line:</strong> {String(line)}</div>
        <div><strong>Icon:</strong> {String(icon)}</div>
        <div><strong>Text:</strong> {String(text)}</div>
      </div>
      
      {children && <div className="mt-xs pt-xs border-t border-warm-gray-2">{children}</div>}
    </div>
  );
};
