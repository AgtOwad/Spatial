import React from 'react';
import { LayoutGrid, Calendar, MessageSquare, Clock, Grid, Bell, Settings, LogOut } from 'lucide-react';
import { Page } from '../types';
import { motion } from 'framer-motion';

interface SidebarProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
  const navItems: { page: Page; icon: React.ElementType }[] = [
    { page: 'dashboard', icon: LayoutGrid },
    { page: 'calendar', icon: Calendar },
    { page: 'messages', icon: MessageSquare },
    { page: 'history', icon: Clock },
    { page: 'courses', icon: Grid },
  ];

  return (
    <div className="w-24 flex flex-col items-center py-8 h-full bg-transparent z-50">
      {/* Logo */}
      <motion.div 
        whileHover={{ rotate: 90 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="mb-12 cursor-pointer" 
        onClick={() => onNavigate('dashboard')}
      >
        <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center text-white shadow-xl">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full mt-2"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-6 w-full items-center">
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          return (
            <div key={item.page} className="relative">
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-black rounded-full shadow-lg"
                  initial={false}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
              <button
                onClick={() => onNavigate(item.page)}
                className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200 z-10
                  ${isActive ? 'text-white' : 'text-gray-400 hover:bg-white/50 hover:text-black'}`}
              >
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              </button>
            </div>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="flex flex-col gap-6 items-center mb-2">
        <motion.button 
          whileHover={{ scale: 1.1 }} 
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition"
        >
          <Bell size={20} />
        </motion.button>
        
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm cursor-pointer relative group"
        >
          <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop" alt="User" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
             <Settings size={16} className="text-white" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};