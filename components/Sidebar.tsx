
import React from 'react';
import { LayoutDashboard, Database, Terminal, Settings, Hexagon, Network, BookOpen, ScrollText, Users } from 'lucide-react';
import { ViewMode } from '../types';

interface SidebarProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const navItems: { id: ViewMode; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'tables', label: 'Data Manager', icon: <Database size={18} /> },
    { id: 'query', label: 'Query Console', icon: <Terminal size={18} /> },
    { id: 'schema', label: 'Schema Design', icon: <Network size={18} /> },
    { id: 'logs', label: 'System Logs', icon: <ScrollText size={18} /> },
    { id: 'team', label: 'Team Access', icon: <Users size={18} /> },
    { id: 'docs', label: 'Documentation', icon: <BookOpen size={18} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={18} /> },
  ];

  return (
    <div className="w-64 bg-black h-screen border-r border-neutral-800 flex flex-col shrink-0 font-mono">
      <div className="p-6 flex items-center space-x-3 border-b border-neutral-800">
        <div className="bg-white text-black p-1.5 rounded-sm">
           <Hexagon size={20} strokeWidth={2.5} />
        </div>
        <div>
            <h1 className="text-lg font-bold text-white tracking-tighter">NEXUS<span className="font-normal text-neutral-400">DB</span></h1>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-sm transition-all duration-150 text-sm ${
              currentView === item.id
                ? 'bg-white text-black font-bold'
                : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-neutral-800">
        <div className="bg-neutral-900 rounded-sm p-3 border border-neutral-800">
            <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Status</span>
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse"></span>
            </div>
            <div className="text-[10px] text-neutral-500 font-mono">
                Engine: <span className="text-neutral-300">ONLINE</span><br/>
                Ver: <span className="text-neutral-300">1.0.4</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
