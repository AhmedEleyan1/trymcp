import React from 'react';
import { NavLink } from 'react-router-dom';

// figma: left nav | key=e006f8580bff20abf5bd82cf0c674d9ec70436e6

export interface LeftNavProps {
  activeTab?: string;
}

export const LeftNav: React.FC<LeftNavProps> = ({ activeTab = 'my hotel' }) => {
  const tabs = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', path: '/' },
    { id: 'my hotel', icon: '🏨', label: 'My Hotel', path: '/screen/company-page' },
    { id: 'guests', icon: '👤', label: 'Guests', path: '#' },
    { id: 'groups', icon: '👥', label: 'Groups', path: '#' },
    { id: 'companies', icon: '🏢', label: 'Companies', path: '/library' },
    { id: 'settings', icon: '⚙️', label: 'Settings', path: '#' },
    { id: 'support', icon: '💬', label: 'Support', path: '#' },
  ];

  return (
    <aside className="w-20 bg-purple text-white flex flex-col items-center py-md justify-between h-full border-r border-warm-gray-2 shadow-sm shrink-0">
      <div className="flex flex-col items-center gap-md w-full">
        {/* Logo */}
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-purple text-xl font-bold shadow-sm mb-md">
          🍓
        </div>
        {/* Navigation Tabs */}
        <nav className="flex flex-col gap-sm w-full items-center">
          {tabs.slice(0, 5).map(tab => (
            <NavLink
              key={tab.id}
              to={tab.path}
              className={({ isActive }) => 
                `w-12 h-12 rounded-sm flex flex-col items-center justify-center gap-[2px] transition-all text-xs font-semibold ${
                  isActive || activeTab === tab.id
                    ? 'bg-burgundy text-white shadow-sm'
                    : 'text-light-pink hover:bg-burgundy/40 hover:text-white'
                }`
              }
            >
              <span className="text-lg">{tab.icon}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer Nav */}
      <div className="flex flex-col gap-sm w-full items-center">
        {tabs.slice(5).map(tab => (
          <a
            key={tab.id}
            href={tab.path}
            className="w-12 h-12 rounded-sm flex flex-col items-center justify-center gap-[2px] transition-all text-xs font-semibold text-light-pink hover:bg-burgundy/40 hover:text-white"
          >
            <span className="text-lg">{tab.icon}</span>
          </a>
        ))}
      </div>
    </aside>
  );
};
