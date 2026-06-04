import React from 'react';

// figma: Tooltip | key=b3d790e19b44159b6bf2950e0a34a288332ee73b | variants: Position='right'|'bottom'|'top'|'left'

export interface TooltipProps {
  position?: 'bottom' | 'left' | 'right' | 'top';
  text?: string;
  children?: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({
  position = 'top',
  text = 'Tooltip content',
  children,
}) => {
  const positionClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-xs',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-xs',
    left: 'right-full top-1/2 -translate-y-1/2 mr-xs',
    right: 'left-full top-1/2 -translate-y-1/2 ml-xs',
  }[position] || 'bottom-full left-1/2 -translate-x-1/2 mb-xs';

  return (
    <div className="relative group inline-block">
      {children}
      <div className={`absolute z-10 hidden group-hover:block bg-neutral-900 text-white text-paragraph-xs px-sm py-xs rounded-sm whitespace-nowrap shadow-md ${positionClasses}`}>
        {text}
      </div>
    </div>
  );
};
