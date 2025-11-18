
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin, Video, Plus, MoreHorizontal } from 'lucide-react';
import { PageTransition } from './ui/PageTransition';
import { IconButton } from './ui/IconButton';
import { motion, AnimatePresence } from 'framer-motion';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const CalendarView: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  // Generate calendar grid array
  const calendarDays = Array.from({ length: 42 }, (_, i) => {
    const day = i - firstDay + 1;
    return (day > 0 && day <= daysInMonth) ? day : null;
  });

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(1);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(1);
  };

  return (
    <PageTransition className="flex flex-col xl:flex-row h-full bg-[#f2f1f6] rounded-[3rem] p-6 gap-6 overflow-hidden">
      
      {/* Main Calendar */}
      <div className="flex-[2] bg-white rounded-[2.5rem] p-8 shadow-sm flex flex-col h-full overflow-hidden">
         <div className="flex justify-between items-center mb-8">
             <motion.div 
                key={currentDate.toString()}
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }}
             >
                 <h2 className="text-3xl font-medium text-gray-900">{MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
                 <p className="text-gray-500 font-medium">4 Events upcoming</p>
             </motion.div>
             <div className="flex gap-2">
                 <IconButton icon={ChevronLeft} onClick={prevMonth} />
                 <IconButton icon={ChevronRight} onClick={nextMonth} />
                 <motion.button 
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   className="ml-2 px-5 h-10 bg-black text-white rounded-full flex items-center gap-2 text-sm font-medium shadow-md"
                   onClick={() => alert("Add Event Mock")}
                 >
                   <Plus size={16} /> New Event
                 </motion.button>
             </div>
         </div>

         {/* Grid Header */}
         <div className="grid grid-cols-7 mb-4">
             {DAYS.map(day => (
                 <div key={day} className="text-center text-gray-400 text-sm font-semibold uppercase tracking-wider py-2">
                     {day}
                 </div>
             ))}
         </div>

         {/* Calendar Grid */}
         <div className="flex-1 grid grid-cols-7 grid-rows-6 gap-2">
             <AnimatePresence mode="popLayout">
                {calendarDays.map((date, i) => {
                    const active = date === selectedDay;
                    const hasEvent = date && [8, 15, 24, 27].includes(date);
                    
                    if (!date) return <div key={`empty-${i}`} />;

                    return (
                        <motion.div 
                            key={`${currentDate.getMonth()}-${date}`}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.01 }}
                            whileHover={{ scale: 1.05, backgroundColor: active ? '#000' : '#f9fafb' }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setSelectedDay(date)}
                            className={`relative rounded-3xl border border-transparent transition-colors flex flex-col items-center justify-start pt-3 cursor-pointer
                                ${active ? 'bg-black text-white shadow-lg' : 'text-gray-700'}
                            `}
                        >
                            <span className={`text-lg font-medium ${active ? 'text-white' : ''}`}>{date}</span>
                            {hasEvent && (
                                <motion.div 
                                    layoutId={`event-${date}`}
                                    className={`mt-1 w-1.5 h-1.5 rounded-full ${active ? 'bg-white' : 'bg-purple-500'}`}
                                ></motion.div>
                            )}
                            {/* Mock event pill for specific day */}
                            {date === 15 && (
                                <div className="absolute bottom-1 w-[90%] bg-purple-100 text-purple-800 text-[9px] font-bold py-0.5 px-2 rounded-full truncate text-center">
                                    Critique
                                </div>
                            )}
                        </motion.div>
                    );
                })}
             </AnimatePresence>
         </div>
      </div>

      {/* Right Sidebar: Agenda */}
      <div className="flex-1 flex flex-col gap-6 min-w-[300px]">
          {/* Today's Schedule */}
          <div className="bg-[#e6dcf0] rounded-[2.5rem] p-8 flex-1 flex flex-col shadow-sm relative overflow-hidden">
              <div className="flex justify-between items-center mb-6 relative z-10">
                <h3 className="text-xl font-medium text-gray-900">Selected Agenda</h3>
                <IconButton icon={MoreHorizontal} size="sm" className="bg-white/50 hover:bg-white" />
              </div>
              
              <div className="space-y-4 overflow-y-auto pr-2 scrollbar-hide flex-1 relative z-10">
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white p-5 rounded-[2rem] shadow-sm cursor-pointer hover:shadow-md transition-shadow"
                  >
                      <div className="flex justify-between items-start mb-2">
                          <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-lg">10:00 AM</span>
                          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center"><Video size={16} /></div>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-1">Spatial Logic Live</h4>
                      <p className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12}/> 45 mins</p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/60 p-5 rounded-[2rem] border border-white hover:bg-white transition cursor-pointer"
                  >
                      <div className="flex justify-between items-start mb-2">
                          <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-lg">02:00 PM</span>
                          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center"><MapPin size={16} /></div>
                      </div>
                      <h4 className="font-semibold text-gray-900 mb-1">Studio Workshop</h4>
                      <p className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12}/> 2 hours</p>
                  </motion.div>
              </div>
              
              {/* Background blob */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
          </div>

          {/* Deadlines */}
          <div className="bg-white rounded-[2.5rem] p-8 h-1/3 shadow-sm">
               <h3 className="text-xl font-medium text-gray-900 mb-4">Upcoming Due</h3>
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="flex items-center gap-4 mb-4 p-3 rounded-2xl hover:bg-gray-50 transition cursor-pointer"
               >
                   <div className="w-12 h-12 bg-red-100 text-red-500 rounded-full flex items-center justify-center font-bold text-lg shadow-sm">
                       24
                   </div>
                   <div>
                       <h4 className="font-semibold text-gray-900">Final Portfolio</h4>
                       <p className="text-xs text-gray-500">Housing Design Module</p>
                   </div>
               </motion.div>
          </div>
      </div>
    </PageTransition>
  );
};
