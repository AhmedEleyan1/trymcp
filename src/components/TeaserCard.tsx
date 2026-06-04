import React from 'react';
import { Badge } from './Badge';

// figma: teaser card | key=72f83a1639ed1b68cabfde150d4d11f802f7590d

export interface TeaserCardProps {
  title?: string;
  agreementType?: string;
  duration?: string;
  owner?: string;
  status?: string;
  onClick?: () => void;
}

export const TeaserCard: React.FC<TeaserCardProps> = ({
  title = 'Contract Title',
  agreementType = 'Framework agreement',
  duration = '01.01.2024 - 31.12.2024',
  owner = 'Account contract owner',
  status = 'Active',
  onClick,
}) => {
  return (
    <div 
      onClick={onClick}
      className="p-md border border-warm-gray-2 bg-white rounded-sm text-left shadow-sm flex items-center justify-between hover:border-purple transition-colors cursor-pointer group"
    >
      <div className="flex gap-md items-start">
        <div className="w-10 h-10 rounded-sm bg-light-pink flex items-center justify-center text-burgundy text-lg font-bold">
          📄
        </div>
        <div className="flex flex-col gap-xs">
          <h4 className="text-label-md font-bold text-neutral-900 m-0 group-hover:text-purple transition-colors">{title}</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-sm sm:gap-lg mt-xs">
            <div className="flex flex-col">
              <span className="text-paragraph-xs text-neutral-600">Agreement type</span>
              <span className="text-paragraph-xs font-semibold text-neutral-900">{agreementType}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-paragraph-xs text-neutral-600">Duration</span>
              <span className="text-paragraph-xs font-semibold text-neutral-900">{duration}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-paragraph-xs text-neutral-600">Contracted by</span>
              <span className="text-paragraph-xs font-semibold text-neutral-900">{owner}</span>
            </div>
          </div>
        </div>
      </div>
      <Badge size="sm" state="default" label={status} />
    </div>
  );
};
