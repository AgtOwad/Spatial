import React from 'react';
import { Award, CheckCircle, PlayCircle, BarChart2, Filter } from 'lucide-react';
import { PageTransition } from './ui/PageTransition';
import { motion } from 'framer-motion';

const ACTIVITIES = [
  { id: 1, type: 'video', title: "Completed 'Perspective Basics'", time: "2 hours ago", points: "+50 XP" },
  { id: 2, type: 'quiz', title: "Scored 90% on Design Theory Quiz", time: "Yesterday", points: "+120 XP" },
  { id: 3, type: 'badge', title: "Earned 'Early Bird' Badge", time: "2 days ago", points: "Badge" },
  { id: 4, type: 'video', title: "Watched 'Intro to CAD'", time: "3 days ago", points: "+30 XP" },
];

export const HistoryView: React.FC = () => {
  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0 }
  };

  return (
    <PageTransition className="flex flex-col xl:flex-row h-full bg-[#f2f1f6] rounded-[3rem] p-8 gap-8 overflow-hidden">
       
       {/* Timeline Section */}
       <div className="flex-[2] flex flex-col overflow-hidden">
           <div className="flex justify-between items-end mb-8">
               <div>
                   <h2 className="text-3xl font-medium text-gray-900">Activity History</h2>
                   <p className="text-gray-500">Your recent learning milestones</p>
               </div>
               <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-600 hover:bg-gray-50 transition shadow-sm">
                   <Filter size={16} /> Filter
               </button>
           </div>

           <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide">
               <motion.div 
                 variants={listVariants}
                 initial="hidden"
                 animate="show"
                 className="relative border-l-2 border-gray-200 ml-4 space-y-8 pl-8 py-2"
               >
                   {ACTIVITIES.map((item, index) => (
                       <motion.div key={item.id} variants={itemVariants} className="relative group">
                           {/* Dot */}
                           <div className={`absolute -left-[39px] top-1 w-5 h-5 rounded-full border-4 border-[#f2f1f6] z-10 ${item.type === 'badge' ? 'bg-yellow-400' : (item.type === 'quiz' ? 'bg-green-400' : 'bg-purple-400')}`}></div>
                           
                           {/* Card */}
                           <motion.div 
                             whileHover={{ scale: 1.01, x: 5 }}
                             className="bg-white rounded-[2rem] p-6 shadow-sm flex items-center justify-between transition-shadow hover:shadow-md cursor-default"
                           >
                               <div className="flex items-center gap-5">
                                   <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.type === 'badge' ? 'bg-yellow-100 text-yellow-600' : (item.type === 'quiz' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600')}`}>
                                       {item.type === 'badge' ? <Award size={24} /> : (item.type === 'quiz' ? <CheckCircle size={24} /> : <PlayCircle size={24} />)}
                                   </div>
                                   <div>
                                       <h4 className="text-lg font-medium text-gray-900 mb-1">{item.title}</h4>
                                       <p className="text-sm text-gray-400">{item.time}</p>
                                   </div>
                               </div>
                               <div className="px-4 py-2 bg-gray-50 rounded-full text-sm font-bold text-gray-700">
                                   {item.points}
                               </div>
                           </motion.div>
                       </motion.div>
                   ))}
               </motion.div>
           </div>
       </div>

       {/* Stats Panel */}
       <motion.div 
         initial={{ opacity: 0, x: 50 }}
         animate={{ opacity: 1, x: 0 }}
         transition={{ delay: 0.3, type: "spring" }}
         className="flex-1 bg-[#d1bee6] rounded-[2.5rem] p-8 flex flex-col relative overflow-hidden text-gray-900 min-h-[400px]"
       >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
            
            <h3 className="text-2xl font-medium mb-8 relative z-10">Weekly Stats</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                <div className="bg-white/40 backdrop-blur-sm p-5 rounded-[2rem]">
                    <p className="text-sm font-medium opacity-60 mb-1">Hours Spent</p>
                    <p className="text-3xl font-semibold">12.5h</p>
                </div>
                <div className="bg-white/40 backdrop-blur-sm p-5 rounded-[2rem]">
                    <p className="text-sm font-medium opacity-60 mb-1">Lessons</p>
                    <p className="text-3xl font-semibold">8</p>
                </div>
            </div>

            <div className="flex-1 bg-white/30 backdrop-blur-sm rounded-[2rem] p-6 flex flex-col items-center justify-center relative z-10">
                <BarChart2 size={48} className="opacity-50 mb-4" />
                <p className="text-center font-medium">You're in the top 10% of learners this week!</p>
            </div>
       </motion.div>
    </PageTransition>
  );
};