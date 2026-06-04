import React from 'react';

// figma: details card | key=99436c341ae7204318c76775dc94e3e6fee26cb5 | variants: State='Edit'|'State4'|'Expanded'|'Default', Active='No'|'Yes'

export interface DetailsCardProps {
  state?: 'default' | 'edit' | 'expanded' | 'state4';
  active?: boolean;
  label?: string;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const DetailsCard: React.FC<DetailsCardProps> = ({ state = 'default', active = false, label, onClick, children }) => {
  return (
    <div 
      onClick={onClick}
      className="p-md border border-warm-gray-2 rounded-sm bg-white text-left shadow-sm flex flex-col gap-md"
    >
      {label && <h3 className="text-heading-sm font-bold text-neutral-900 border-b border-warm-gray-2 pb-xs m-0">{label}</h3>}
      {children ? children : (
        <div className="text-paragraph-xs text-neutral-600 flex flex-col gap-[2px]">
          <div><strong>State:</strong> {String(state)}</div>
          <div><strong>Active:</strong> {String(active)}</div>
        </div>
      )}
    </div>
  );
};
