
import React, { useState } from 'react';
import { MoreHorizontal, Play, Pause, FileText, Image, Mic } from 'lucide-react';
import { Video } from '../types';
import { motion } from 'framer-motion';

interface PlaylistPanelProps {
    videos: Video[];
    currentVideoId: string;
    onVideoSelect: (video: Video) => void;
}

type Tab = 'Files' | 'Videos' | 'Audio';

export const PlaylistPanel: React.FC<PlaylistPanelProps> = ({ videos, currentVideoId, onVideoSelect }) => {
  const [activeTab, setActiveTab] = useState<Tab>('Videos');

  return (
    <div className="bg-[#bba4d6] rounded-[3rem] p-8 h-full text-white relative overflow-hidden flex flex-col shadow-sm">
      {/* Abstract Background Shapes */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex justify-between items-start mb-8 relative z-10">
        <div>
          <h3 className="text-2xl font-medium text-gray-900 mb-1">Spatial Aptitude</h3>
          <p className="text-gray-700 text-sm font-medium">Lecture 1</p>
        </div>
        <button className="w-12 h-12 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/50 transition text-gray-900">
          <MoreHorizontal size={24} />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-[#dcd1ea]/50 p-1.5 rounded-[2rem] mb-8 relative z-10">
        {(['Files', 'Videos', 'Audio'] as Tab[]).map((tab) => (
            <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-3 rounded-[1.5rem] text-sm font-medium transition-all duration-300 relative
                    ${activeTab === tab ? 'bg-black text-white shadow-lg transform scale-105' : 'text-gray-800 hover:bg-white/20'}`}
            >
                {tab}
            </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-hide relative z-10 -mr-2 pr-2">
        {activeTab === 'Videos' && videos.map((video) => {
            const isActive = video.id === currentVideoId;
            return (
                <motion.div 
                    key={video.id} 
                    layout
                    onClick={() => onVideoSelect(video)}
                    className={`group flex items-center justify-between p-5 rounded-[2rem] transition-all cursor-pointer
                    ${isActive 
                        ? 'bg-white text-gray-900 shadow-xl translate-x-2' 
                        : 'hover:bg-white/10 text-gray-800'
                    }`}
                >
                    <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300
                        ${isActive ? 'bg-[#e8e6ed] border-transparent' : 'border-gray-600/30 group-hover:border-gray-600/60'}`}>
                        {isActive 
                        ? <Pause size={18} className="fill-current text-gray-900" />
                        : <Play size={18} className="fill-current ml-1 text-gray-700 opacity-70 group-hover:opacity-100" />
                        }
                    </div>
                    <div className="min-w-0">
                        <h4 className={`font-semibold text-[15px] mb-0.5 ${isActive ? 'text-gray-900' : 'text-gray-800'}`}>{video.title}</h4>
                        {isActive 
                        ? <p className="text-xs text-gray-500 truncate max-w-[140px]">Now Playing...</p>
                        : <p className="text-xs text-gray-600/60 truncate max-w-[140px]">Connect geometry...</p>
                        }
                    </div>
                    </div>
                    <span className={`text-xs font-semibold whitespace-nowrap ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
                    {video.duration}
                    </span>
                </motion.div>
            );
        })}

        {activeTab === 'Files' && (
             <div className="flex flex-col items-center justify-center h-40 text-gray-700 gap-2">
                 <FileText size={32} className="opacity-50" />
                 <p className="text-sm font-medium">No files attached</p>
             </div>
        )}

        {activeTab === 'Audio' && (
             <div className="flex flex-col items-center justify-center h-40 text-gray-700 gap-2">
                 <Mic size={32} className="opacity-50" />
                 <p className="text-sm font-medium">No audio recordings</p>
             </div>
        )}
      </div>
    </div>
  );
};
