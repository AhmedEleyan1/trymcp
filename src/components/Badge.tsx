import React from 'react';

// figma: Badge | key=f47330afdaedc78814315c55a84dc38594dad621 | variants: Size='Static'

export interface BadgeProps {
  size?: 'md' | 'sm' | 'static';
  state?: 'default' | 'loading';
  label?: string;
  children?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  size = 'sm',
  state = 'default',
  label = 'Badge',
  children,
}) => {
  const sizeStyles = size === 'sm' 
    ? 'px-xs py-[2px] text-paragraph-xs rounded-sm' 
    : 'px-sm py-xs text-paragraph-sm rounded-md';
    
  const bgStyles = 'bg-light-pink text-burgundy font-semibold inline-flex items-center gap-xs';
  
  return (
    <span className={`${sizeStyles} ${bgStyles} shadow-sm`}>
      {state === 'loading' && <span className="animate-spin mr-1">⌛</span>}
      {children || label}
    </span>
  );
};
