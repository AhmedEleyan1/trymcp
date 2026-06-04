import React, { useState } from 'react';
import * as Components from '../components';
import tokens from '../../design/tokens.json';

export const LibraryShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tokens' | 'components'>('tokens');
  
  // Component states for interactive play
  const [btnType, setBtnType] = useState<'primary' | 'secondary' | 'negative' | 'link button'>('primary');
  const [btnSize, setBtnSize] = useState<'medium' | 'small'>('medium');
  const [btnState, setBtnState] = useState<'default' | 'disabled' | 'hover' | 'pressed'>('default');
  
  const [inpType, setInpType] = useState<'active' | 'disabled' | 'error' | 'filled' | 'hover' | 'placeholder'>('placeholder');
  const [inpSize, setInpSize] = useState<'large' | 'medium' | 'small'>('medium');
  const [inpOutlined, setInpOutlined] = useState(true);
  
  const [badgeSize, setBadgeSize] = useState<'md' | 'sm' | 'static'>('sm');
  const [badgeState, setBadgeState] = useState<'default' | 'loading'>('default');
  
  const [dropState, setDropState] = useState<'default' | 'disabled' | 'error' | 'hover'>('default');
  const [dropSize, setDropSize] = useState<'medium' | 'small' | 'large'>('medium');
  const [dropStyle, setDropStyle] = useState<'grey' | 'outlined' | 'white'>('outlined');

  const [cbState, setCbState] = useState<'active' | 'disabled' | 'disabled active' | 'hover' | 'inactive'>('inactive');
  const [cbSize, setCbSize] = useState<'large' | 'small'>('small');

  const [toggleState, setToggleState] = useState<'disabled' | 'false' | 'true' | 'offhover' | 'onhover'>('false');

  const [tooltipPos, setTooltipPos] = useState<'bottom' | 'left' | 'right' | 'top'>('top');

  // Search filter for all components
  const [searchTerm, setSearchTerm] = useState('');
  
  // List of all components in design system
  const allComponents = Object.keys(tokens.type).concat([
    'Buttons', 'Inputfield', 'Badge', 'Dropdown', 'Checkbox', 'RadioButton', 'Toggle', 'Tooltip',
    'CardHeading', 'CardHeadingButton', 'CardListItem', 'TopCard', 'DashboardCard', 'SearchField', 
    'SearchModal', 'RecentListItem', 'ResultListItem', 'DetailsCard', 'Weekday', 'Calendar', 'Modal'
  ]).sort();

  const filteredComponents = allComponents.filter(c => 
    c.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-text flex flex-col">
      {/* Header */}
      <header className="border-b border-warm-gray-2 bg-warm-gray-1 px-lg py-md flex items-center justify-between">
        <div className="flex items-center gap-sm">
          <span className="w-8 h-8 bg-purple rounded-full flex items-center justify-center text-white font-bold">🍓</span>
          <h1 className="text-heading-md font-bold tracking-tight m-0">Strawberry Design System Showcase</h1>
        </div>
        <div className="flex gap-sm">
          <button 
            onClick={() => setActiveTab('tokens')}
            className={`px-md py-xs rounded-sm font-semibold transition-all ${activeTab === 'tokens' ? 'bg-purple text-white' : 'bg-transparent text-neutral-900 border border-warm-gray-3 hover:bg-warm-gray-2'}`}
          >
            Design Tokens
          </button>
          <button 
            onClick={() => setActiveTab('components')}
            className={`px-md py-xs rounded-sm font-semibold transition-all ${activeTab === 'components' ? 'bg-purple text-white' : 'bg-transparent text-neutral-900 border border-warm-gray-3 hover:bg-warm-gray-2'}`}
          >
            Components Showcase
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-lg max-w-7xl mx-auto w-full">
        {activeTab === 'tokens' ? (
          <div className="flex flex-col gap-lg">
            {/* Color section */}
            <section className="border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1">
              <h2 className="text-heading-sm font-bold border-b border-warm-gray-2 pb-xs mb-md text-purple">Color Palette</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-md">
                {Object.entries(tokens.color).map(([name, hex]) => (
                  <div key={name} className="flex flex-col border border-warm-gray-2 rounded-sm bg-white p-xs shadow-sm">
                    <div 
                      className="h-20 rounded-sm mb-xs border border-warm-gray-2" 
                      style={{ backgroundColor: `var(--color-${name})` }}
                    />
                    <span className="text-label-sm font-bold truncate">{name.replace('-', ' ')}</span>
                    <span className="text-paragraph-xs text-neutral-600 truncate">var(--color-{name})</span>
                    <span className="text-paragraph-xs font-semibold text-burgundy">{hex}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Spacing section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div className="border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1">
                <h2 className="text-heading-sm font-bold border-b border-warm-gray-2 pb-xs mb-md text-purple">Spacing Scale</h2>
                <div className="flex flex-col gap-sm">
                  {Object.entries(tokens.space).map(([name, size]) => (
                    <div key={name} className="flex items-center gap-md">
                      <span className="w-12 text-paragraph-xs font-bold text-neutral-600">space-{name}</span>
                      <span className="w-10 text-paragraph-xs text-neutral-900">{size}</span>
                      <div className="flex-1 bg-warm-gray-2 h-6 rounded-sm overflow-hidden flex items-center px-1">
                        <div 
                          className="bg-purple h-4 rounded-sm" 
                          style={{ width: `var(--space-${name})` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Radius / Borders section */}
              <div className="border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1">
                <h2 className="text-heading-sm font-bold border-b border-warm-gray-2 pb-xs mb-md text-purple">Border Radius Specimen</h2>
                <div className="grid grid-cols-3 gap-md">
                  {Object.entries(tokens.radius).map(([name, val]) => (
                    <div key={name} className="flex flex-col items-center">
                      <div 
                        className="w-20 h-20 bg-purple text-white flex items-center justify-center font-bold border border-warm-gray-3 mb-xs"
                        style={{ borderRadius: `var(--radius-${name})` }}
                      >
                        {name}
                      </div>
                      <span className="text-paragraph-xs font-semibold">radius-{name} ({val})</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Shadows spec */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <div className="border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1">
                <h2 className="text-heading-sm font-bold border-b border-warm-gray-2 pb-xs mb-md text-purple">Shadows (Effects)</h2>
                <div className="flex gap-lg justify-around p-sm">
                  <div className="w-32 h-20 bg-white rounded-sm border border-warm-gray-2 shadow-sm flex items-center justify-center text-paragraph-sm font-bold">
                    shadow-sm
                  </div>
                  <div className="w-32 h-20 bg-white rounded-sm border border-warm-gray-2 shadow-lg flex items-center justify-center text-paragraph-sm font-bold">
                    shadow-lg
                  </div>
                </div>
              </div>

              {/* Typography specs */}
              <div className="border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1">
                <h2 className="text-heading-sm font-bold border-b border-warm-gray-2 pb-xs mb-md text-purple">Typography Specimens</h2>
                <div className="flex flex-col gap-sm text-left">
                  <div className="text-heading-xl text-neutral-900">Heading XL (32px)</div>
                  <div className="text-heading-lg text-neutral-900">Heading Large (24px)</div>
                  <div className="text-heading-md text-neutral-900">Heading Medium (20px)</div>
                  <div className="text-heading-sm text-neutral-900">Heading Small (18px)</div>
                  <div className="text-paragraph-lg text-neutral-900">Paragraph Large (16px) - regular body text size</div>
                  <div className="text-paragraph-sm text-neutral-600">Paragraph Small (14px) - small details</div>
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-lg">
            {/* Sidebar list of components */}
            <aside className="w-full md:w-64 border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1 flex flex-col gap-sm">
              <h3 className="text-label-md font-bold text-neutral-900 m-0">Library Components</h3>
              <input 
                type="text"
                placeholder="Search components..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="p-xs text-paragraph-xs border border-neutral-600 rounded-sm bg-white focus:outline-none"
              />
              <div className="flex flex-col gap-1 overflow-y-auto max-h-[500px]">
                {filteredComponents.map(c => (
                  <div 
                    key={c}
                    className="p-xs text-paragraph-xs hover:bg-light-pink-40 rounded-sm cursor-pointer truncate font-semibold"
                  >
                    🧱 {c}
                  </div>
                ))}
              </div>
            </aside>

            {/* Showcase details area */}
            <div className="flex-1 flex flex-col gap-lg">
              {/* Interactive playground for core components */}
              <section className="border border-warm-gray-2 rounded-sm p-md bg-warm-gray-1 text-left">
                <h3 className="text-heading-sm font-bold border-b border-warm-gray-2 pb-xs mb-md text-purple">Interactive Core Components Playground</h3>
                
                <div className="flex flex-col gap-lg">
                  {/* Buttons Playground */}
                  <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col md:flex-row items-center gap-lg">
                    <div className="flex-1 flex flex-col gap-xs text-left">
                      <h4 className="text-label-md font-bold m-0 text-purple">Buttons Component</h4>
                      <div className="flex gap-xs flex-wrap mt-xs">
                        <select value={btnType} onChange={e => setBtnType(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="primary">primary</option>
                          <option value="secondary">secondary</option>
                          <option value="negative">negative</option>
                          <option value="link button">link button</option>
                        </select>
                        <select value={btnSize} onChange={e => setBtnSize(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="medium">medium</option>
                          <option value="small">small</option>
                        </select>
                        <select value={btnState} onChange={e => setBtnState(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="default">default</option>
                          <option value="hover">hover</option>
                          <option value="pressed">pressed</option>
                          <option value="disabled">disabled</option>
                        </select>
                      </div>
                    </div>
                    <div className="w-48 flex justify-center py-md border-l border-warm-gray-2">
                      <Components.Buttons 
                        type={btnType} 
                        size={btnSize} 
                        state={btnState} 
                        label="Playground Button" 
                      />
                    </div>
                  </div>

                  {/* Inputfield Playground */}
                  <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col md:flex-row items-center gap-lg">
                    <div className="flex-1 flex flex-col gap-xs text-left">
                      <h4 className="text-label-md font-bold m-0 text-purple">InputField Component</h4>
                      <div className="flex gap-xs flex-wrap mt-xs">
                        <select value={inpType} onChange={e => setInpType(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="placeholder">placeholder</option>
                          <option value="filled">filled</option>
                          <option value="active">active</option>
                          <option value="hover">hover</option>
                          <option value="error">error</option>
                          <option value="disabled">disabled</option>
                        </select>
                        <select value={inpSize} onChange={e => setInpSize(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="medium">medium</option>
                          <option value="small">small</option>
                          <option value="large">large</option>
                        </select>
                        <label className="flex items-center gap-xs text-paragraph-xs font-semibold">
                          <input type="checkbox" checked={inpOutlined} onChange={e => setInpOutlined(e.target.checked)} />
                          Outlined
                        </label>
                      </div>
                    </div>
                    <div className="w-64 flex justify-center py-xs px-md border-l border-warm-gray-2">
                      <Components.Inputfield 
                        type={inpType} 
                        size={inpSize} 
                        outlined={inpOutlined} 
                        label="Text Input" 
                        supportingText="Enter details here" 
                      />
                    </div>
                  </div>

                  {/* Badge & Toggle & Tooltip Playground */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                    {/* Badge */}
                    <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col gap-xs">
                      <h4 className="text-label-md font-bold m-0 text-purple">Badge</h4>
                      <div className="flex gap-xs flex-wrap mb-xs">
                        <select value={badgeSize} onChange={e => setBadgeSize(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="sm">sm</option>
                          <option value="md">md</option>
                          <option value="static">static</option>
                        </select>
                        <select value={badgeState} onChange={e => setBadgeState(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="default">default</option>
                          <option value="loading">loading</option>
                        </select>
                      </div>
                      <div className="flex justify-center p-sm border-t border-warm-gray-2">
                        <Components.Badge size={badgeSize} state={badgeState} label="New Offer" />
                      </div>
                    </div>

                    {/* Toggle */}
                    <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col gap-xs">
                      <h4 className="text-label-md font-bold m-0 text-purple">Toggle</h4>
                      <div className="flex gap-xs flex-wrap mb-xs">
                        <select value={toggleState} onChange={e => setToggleState(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="false">false</option>
                          <option value="true">true</option>
                          <option value="onhover">onhover</option>
                          <option value="offhover">offhover</option>
                          <option value="disabled">disabled</option>
                        </select>
                      </div>
                      <div className="flex justify-center p-sm border-t border-warm-gray-2">
                        <Components.Toggle stateOnOff={toggleState} label="Show exception" />
                      </div>
                    </div>

                    {/* Tooltip */}
                    <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col gap-xs">
                      <h4 className="text-label-md font-bold m-0 text-purple">Tooltip</h4>
                      <div className="flex gap-xs flex-wrap mb-xs">
                        <select value={tooltipPos} onChange={e => setTooltipPos(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="top">top</option>
                          <option value="bottom">bottom</option>
                          <option value="left">left</option>
                          <option value="right">right</option>
                        </select>
                      </div>
                      <div className="flex justify-center p-sm border-t border-warm-gray-2">
                        <Components.Tooltip position={tooltipPos} text="Tooltip item details here">
                          <span className="underline decoration-dotted text-purple cursor-pointer font-semibold text-paragraph-sm">Hover over me</span>
                        </Components.Tooltip>
                      </div>
                    </div>
                  </div>

                  {/* Dropdown & Checkbox Playground */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                    {/* Dropdown */}
                    <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col gap-xs">
                      <h4 className="text-label-md font-bold m-0 text-purple">Dropdown</h4>
                      <div className="flex gap-xs flex-wrap mb-xs">
                        <select value={dropState} onChange={e => setDropState(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="default">default</option>
                          <option value="hover">hover</option>
                          <option value="error">error</option>
                          <option value="disabled">disabled</option>
                        </select>
                        <select value={dropSize} onChange={e => setDropSize(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="medium">medium</option>
                          <option value="small">small</option>
                          <option value="large">large</option>
                        </select>
                        <select value={dropStyle} onChange={e => setDropStyle(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="outlined">outlined</option>
                          <option value="grey">grey</option>
                          <option value="white">white</option>
                        </select>
                      </div>
                      <div className="flex justify-center p-sm border-t border-warm-gray-2">
                        <Components.Dropdown 
                          state={dropState as any} 
                          size={dropSize as any} 
                          style={dropStyle as any} 
                          label="Select a Spa Category" 
                        />
                      </div>
                    </div>

                    {/* Checkbox */}
                    <div className="border border-warm-gray-2 rounded-sm p-sm bg-white flex flex-col gap-xs">
                      <h4 className="text-label-md font-bold m-0 text-purple">Checkbox</h4>
                      <div className="flex gap-xs flex-wrap mb-xs">
                        <select value={cbState} onChange={e => setCbState(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="inactive">inactive</option>
                          <option value="active">active</option>
                          <option value="hover">hover</option>
                          <option value="disabled">disabled</option>
                        </select>
                        <select value={cbSize} onChange={e => setCbSize(e.target.value as any)} className="p-xs border border-neutral-600 rounded-sm text-paragraph-xs bg-white">
                          <option value="small">small</option>
                          <option value="large">large</option>
                        </select>
                      </div>
                      <div className="flex justify-center p-sm border-t border-warm-gray-2">
                        <Components.Checkbox state={cbState} size={cbSize} label="Toggle option" />
                      </div>
                    </div>
                  </div>

                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
