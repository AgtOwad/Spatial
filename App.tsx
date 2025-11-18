import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { CalendarView } from './components/CalendarView';
import { MessagesView } from './components/MessagesView';
import { HistoryView } from './components/HistoryView';
import { CoursesView } from './components/CoursesView';
import { Page } from './types';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardView key="dashboard" />;
      case 'calendar':
        return <CalendarView key="calendar" />;
      case 'messages':
        return <MessagesView key="messages" />;
      case 'history':
        return <HistoryView key="history" />;
      case 'courses':
        return <CoursesView key="courses" />;
      default:
        return <DashboardView key="default" />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#f2f1f6] p-4 gap-0 overflow-hidden font-sans text-gray-900 selection:bg-purple-200">
      {/* Sidebar - Far Left */}
      <div className="flex-shrink-0 h-full z-20 mr-4">
        <Sidebar activePage={currentPage} onNavigate={setCurrentPage} />
      </div>

      {/* Main Page Container */}
      <div className="flex-1 h-full relative">
        <AnimatePresence mode='wait'>
          {renderPage()}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;