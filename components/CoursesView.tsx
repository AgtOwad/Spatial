
import React, { useState } from 'react';
import { Search, MoreHorizontal, ArrowRight, Star } from 'lucide-react';
import { PageTransition } from './ui/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { IconButton } from './ui/IconButton';

const COURSES = [
  {
    id: 1,
    title: "Spatial Aptitude",
    subtitle: "Visualization & Analysis",
    progress: 75,
    color: "from-[#cbb4e5] to-[#b598d6]",
    students: 124,
    duration: "12h",
    rating: 4.9
  },
  {
    id: 2,
    title: "Structural Engineering",
    subtitle: "Physics & Materials",
    progress: 32,
    color: "from-[#ffd1d1] to-[#ffaeb6]",
    students: 89,
    duration: "18h",
    rating: 4.8
  },
  {
    id: 3,
    title: "History of Architecture",
    subtitle: "Ancient to Modern",
    progress: 10,
    color: "from-[#b4e5e0] to-[#86d6cd]",
    students: 256,
    duration: "24h",
    rating: 4.7
  },
  {
    id: 4,
    title: "Design Ethics",
    subtitle: "Moral Dimensions",
    progress: 100,
    color: "from-[#ffeebb] to-[#ffdf80]",
    students: 64,
    duration: "6h",
    rating: 5.0
  },
  {
    id: 5,
    title: "3D Modeling & CAD",
    subtitle: "Software Mastery",
    progress: 45,
    color: "from-[#c4e5b4] to-[#98d686]",
    students: 180,
    duration: "20h",
    rating: 4.9
  },
  {
    id: 6,
    title: "Color Theory",
    subtitle: "Visual Impact",
    progress: 0,
    color: "from-[#e5b4df] to-[#d686cb]",
    students: 92,
    duration: "8h",
    rating: 4.6
  }
];

export const CoursesView: React.FC = () => {
  const [search, setSearch] = useState('');
  
  const filteredCourses = COURSES.filter(course => 
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <PageTransition className="flex flex-col pt-8 px-8 pb-8 bg-[#f2f1f6] rounded-[3rem] overflow-y-auto h-full">
      {/* Header */}
      <div className="flex justify-between items-end mb-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <p className="text-gray-400 text-sm mb-1 font-medium uppercase tracking-wider">Learning Path</p>
          <h1 className="text-4xl text-gray-900 leading-tight font-normal">
            All <span className="font-semibold">Courses</span>
          </h1>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ delay: 0.2 }}
          className="flex gap-4"
        >
            <div className="relative group">
                <input 
                type="text" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..." 
                className="w-64 bg-white rounded-full py-3 pl-6 pr-12 text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none transition group-hover:shadow-md"
                />
                <button className="absolute right-2 top-2 w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-200 transition">
                <Search size={16} />
                </button>
            </div>
            <IconButton icon={MoreHorizontal} size="lg" className="bg-white" />
        </motion.div>
      </div>

      {/* Grid */}
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-8"
      >
        <AnimatePresence>
            {filteredCourses.map((course) => (
            <motion.div 
                key={course.id} 
                layout
                variants={item}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative bg-gradient-to-br ${course.color} rounded-[2.5rem] p-8 h-[280px] shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between`}
            >
                
                {/* Decorative Blobs */}
                <div className="absolute -right-12 -top-12 w-40 h-40 bg-white/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -left-12 -bottom-12 w-40 h-40 bg-black/5 rounded-full blur-xl"></div>

                {/* Top */}
                <div className="relative z-10 flex justify-between items-start">
                <div>
                    <span className="inline-block py-1 px-3 rounded-full bg-white/30 backdrop-blur-sm text-xs font-semibold text-gray-900 mb-3 border border-white/10 shadow-sm">
                        {course.duration} • {course.students} Students
                    </span>
                    <h2 className="text-2xl font-semibold text-gray-900 leading-tight">{course.title}</h2>
                    <p className="text-gray-800/70 text-sm font-medium mt-1">{course.subtitle}</p>
                </div>
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10">
                    <Star size={18} className="fill-gray-900 text-gray-900" />
                </div>
                </div>

                {/* Bottom */}
                <div className="relative z-10">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-3xl font-bold text-gray-900">{course.progress}%</span>
                        <motion.button 
                        whileHover={{ x: 5 }}
                        className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white shadow-lg"
                        >
                            <ArrowRight size={20} className="-ml-0.5 -mb-0.5" />
                        </motion.button>
                    </div>
                    <div className="w-full bg-white/30 h-2 rounded-full overflow-hidden">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${course.progress}%` }}
                            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                            className="bg-gray-900 h-full rounded-full" 
                        ></motion.div>
                    </div>
                </div>
            </motion.div>
            ))}
        </AnimatePresence>
      </motion.div>
    </PageTransition>
  );
};
