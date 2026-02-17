
import React from 'react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  t: any;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, t }) => {
  const navItems = [
    { id: 'home', icon: 'home', label: t.home },
    { id: 'leaderboard', icon: 'leaderboard', label: t.leaderboard },
    { id: 'lessons', icon: 'lightbulb', label: t.lessons },
    { id: 'profile', icon: 'person', label: t.profile },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto pb-8 pt-4 px-10 glass-card border-t-0 rounded-t-3xl flex justify-between items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`flex flex-col items-center gap-1 transition-colors duration-200 ${
            activeTab === item.id ? 'text-primary' : 'text-slate-500 hover:text-slate-300'
          }`}
        >
          <span className="material-icons">{item.icon}</span>
          <span className="text-[10px]">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
