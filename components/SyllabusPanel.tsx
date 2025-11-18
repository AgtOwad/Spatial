
import React, { useState } from 'react';
import { Search, SlidersHorizontal, MoreHorizontal, Clock, X, ChevronRight } from 'lucide-react';
import { CourseModule } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const ALL_MODULES: CourseModule[] = [
  { id: '1', title: 'Engineering Graphics', description: 'Application of spatial reasoning to visualize mec...', iconColor: 'text-red-400', iconBg: 'bg-red-100' },
  { id: '2', title: '3D Modeling & CAD', description: 'Computer-Aided Design software develops the...', iconColor: 'text-cyan-600', iconBg: 'bg-cyan-100' },
  { id: '3', title: 'Design Theory', description: 'Application of spatial reasoning to visualize mec...', iconColor: 'text-purple-600', iconBg: 'bg-purple-100' },
  { id: '4', title: 'Design Ethics Discussion', description: 'The moral dimension of architectural decisions', iconColor: 'text-rose-600', iconBg: 'bg-rose-100' },
  { id: '5', title: 'Principles of Design', description: 'Balance, contrast, emphasis, movement, pattern...', iconColor: 'text-blue-600', iconBg: 'bg-blue-100' },
  { id: '6', title: 'Urban Planning', description: 'City layouts and functional zoning principles.', iconColor: 'text-orange-600', iconBg: 'bg-orange-100' },
];

export const SyllabusPanel: React.FC = () => {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(['Architecture', 'Housing Design']);
  const [showFeatured, setShowFeatured] = useState(true);

  const removeFilter = (filter: string) => {
    setFilters(filters.filter(f => f !== filter));
  };

  const filteredModules = ALL_MODULES.filter(m => 
    m.title.toLowerCase().includes(search.toLowerCase()) || 
    m.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col pt-2 px-2 w-full max-w-md">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div className="pl-2">
           <p className="text-gray-400 text-sm mb-1 font-medium">Hello, Anna</p>
           <h1 className="text-4xl text-gray-900 leading-tight font-normal">
             Your Custom<br /><span className="font-medium">Syllabus</span>
           </h1>
        </div>
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition">
          <MoreHorizontal size={24} className="text-gray-800" />
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search topics..." 
          className="w-full bg-white rounded-full py-4 pl-8 pr-16 text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-100 transition"
        />
        <button className="absolute right-2 top-2 w-10 h-10 bg-gray-900 text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition transform hover:scale-105 shadow-md">
          <Search size={18} />
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-3 mb-8 overflow-x-auto scrollbar-hide pb-2 items-center min-h-[3rem]">
        <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 text-gray-600 hover:bg-gray-50 transition">
          <SlidersHorizontal size={20} />
        </button>
        <AnimatePresence>
            {filters.map(filter => (
                <motion.div 
                    key={filter}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0, width: 0 }}
                    className="flex items-center pl-5 pr-2 bg-[#e6e4ea] rounded-full h-12 whitespace-nowrap border border-transparent hover:border-gray-300 cursor-pointer transition group flex-shrink-0"
                >
                    <span className="text-sm text-gray-600 font-medium mr-2">{filter}</span>
                    <button 
                        onClick={() => removeFilter(filter)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-300/50 text-gray-400 transition"
                    >
                        <X size={12} />
                    </button>
                </motion.div>
            ))}
        </AnimatePresence>
      </div>

      {/* Featured Card (Collapsible on Search) */}
      <AnimatePresence>
        {search === '' && showFeatured && (
            <motion.div 
                initial={{ height: 300, opacity: 1 }}
                exit={{ height: 0, opacity: 0, marginBottom: 0 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                className="relative bg-gradient-to-br from-[#cbb4e5] to-[#b598d6] rounded-[2.5rem] p-8 mb-8 shadow-sm overflow-hidden group cursor-pointer h-[300px] flex flex-col justify-between flex-shrink-0"
                onClick={() => console.log("Go to featured course")}
            >
                {/* Abstract Graphics */}
                <div className="absolute right-[-40px] top-[-40px] w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
                <div className="absolute right-[-20px] bottom-[-20px] w-48 h-48 bg-purple-500/20 rounded-full blur-2xl"></div>
                
                <img 
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop" 
                    alt="Abstract 3D" 
                    className="absolute -right-12 top-1/2 -translate-y-1/2 w-64 h-64 object-cover opacity-80 mix-blend-overlay rounded-full rotate-12 transition-transform duration-700 group-hover:rotate-45"
                />
                <div className="absolute right-4 top-20 w-32 h-32 bg-purple-800/10 rounded-full border border-white/20 backdrop-blur-sm z-0"></div>

                {/* Content */}
                <div className="flex justify-between items-start relative z-10">
                <div>
                    <h2 className="text-2xl font-medium text-gray-900 mb-3 tracking-tight">Spatial Aptitude</h2>
                    <p className="text-gray-800/70 text-xs max-w-[150px] leading-relaxed font-medium">
                    Visualization, transformation, and analysis of shapes in space.
                    </p>
                </div>
                <button 
                    onClick={(e) => { e.stopPropagation(); setShowFeatured(false); }}
                    className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center hover:bg-black/10 transition backdrop-blur-sm"
                >
                    <X size={20} className="text-gray-800" />
                </button>
                </div>

                <div className="flex items-end gap-8 relative z-10 mt-auto">
                    <div>
                    <p className="text-gray-700/60 text-[10px] font-semibold uppercase tracking-wider mb-1">Pages</p>
                    <p className="text-4xl font-normal text-gray-900">24</p>
                    </div>
                    <div>
                    <p className="text-gray-700/60 text-[10px] font-semibold uppercase tracking-wider mb-1">Videos</p>
                    <p className="text-4xl font-normal text-gray-900">5</p>
                    </div>
                    <div className="flex items-center gap-1.5 mb-3 ml-auto bg-white/20 px-3 py-1.5 rounded-full backdrop-blur-md group-hover:bg-white/30 transition">
                        <Clock size={14} className="text-gray-800" />
                        <span className="text-xs font-medium text-gray-900">1.5 Hour</span>
                    </div>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Module List */}
      <div className="flex-1 overflow-y-auto scrollbar-hide space-y-4 pb-4 pr-2">
        <AnimatePresence>
            {filteredModules.length > 0 ? (
                filteredModules.map((module, i) => (
                <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    key={module.id} 
                    className={`flex items-center gap-5 p-4 rounded-[2rem] transition cursor-pointer group hover:bg-white hover:shadow-md border border-transparent hover:border-gray-50 
                        ${i === 0 && search === '' ? 'bg-[#ebdce6]/50' : (i === 1 && search === '' ? 'bg-[#dcfce7]/30' : (i === 2 && search === '' ? 'bg-[#ede9fe]/50' : 'bg-[#fff1f2]/50'))}`}
                >
                    <div className={`w-12 h-12 rounded-full ${module.iconBg} flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition`}>
                        <div className={`text-lg ${module.iconColor}`}>✏️</div>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="text-[15px] font-semibold text-gray-900 mb-1 group-hover:text-purple-900 transition">{module.title}</h4>
                        <p className="text-xs text-gray-500 truncate font-medium">{module.description}</p>
                    </div>
                    <ChevronRight size={16} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity -ml-2 mr-2" />
                </motion.div>
                ))
            ) : (
                <div className="text-center text-gray-400 mt-10">No modules found.</div>
            )}
        </AnimatePresence>
      </div>
    </div>
  );
};
