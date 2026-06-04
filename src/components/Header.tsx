import React from 'react';

// figma: header | key=b0fe01dcb0ad8974c1cfa7c9428fd434fa1dee95

export interface HeaderProps {
  hotelName?: string;
  searchPlaceholder?: string;
}

export const Header: React.FC<HeaderProps> = ({
  hotelName = 'Strömstad Spa & Resort',
  searchPlaceholder = 'Search here...',
}) => {
  return (
    <header className="h-16 border-b border-warm-gray-2 bg-warm-gray-1 px-md flex items-center justify-between shrink-0 shadow-sm">
      {/* Left side: Hotel Selection */}
      <div className="flex items-center gap-sm">
        <span className="text-xl font-bold">🏨</span>
        <div className="flex items-center gap-xs cursor-pointer">
          <span className="text-label-md font-bold text-neutral-900">{hotelName}</span>
          <span className="text-neutral-600 text-xs">▼</span>
        </div>
      </div>

      {/* Right side: Search & Icons */}
      <div className="flex items-center gap-md">
        <div className="relative">
          <input 
            type="text" 
            placeholder={searchPlaceholder}
            className="w-64 pl-lg pr-sm py-xs text-paragraph-xs border border-neutral-600 rounded-sm bg-white focus:outline-none focus:border-purple"
          />
          <span className="absolute left-xs top-1/2 -translate-y-1/2 text-neutral-600 text-sm">🔍</span>
        </div>

        <div className="h-6 w-[1px] bg-warm-gray-3" />

        <div className="flex items-center gap-sm">
          <button className="p-xs text-xl hover:bg-warm-gray-2 rounded-full relative">
            🔔
            <span className="absolute top-1 right-1 w-2 h-2 bg-coral rounded-full" />
          </button>
          <button className="p-xs text-xl hover:bg-warm-gray-2 rounded-full">
            ➕
          </button>
          <div className="w-8 h-8 rounded-full bg-purple border border-warm-gray-3 flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-pointer hover:scale-105 transition-all">
            AS
          </div>
        </div>
      </div>
    </header>
  );
};
