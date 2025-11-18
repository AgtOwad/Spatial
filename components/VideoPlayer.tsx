
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, Minimize2, SkipBack, SkipForward, X, Subtitles } from 'lucide-react';
import { Video } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoPlayerProps {
  video: Video;
  onNext: () => void;
  onPrev: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video, onNext, onPrev }) => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [duration, setDuration] = useState(23.28 * 60); // Mock duration in seconds
  const playerRef = useRef<HTMLDivElement>(null);

  // Reset state when video changes
  useEffect(() => {
    setPlaying(true);
    setProgress(0);
  }, [video.id]);

  // Mock progress timer
  useEffect(() => {
    let interval: number;
    if (playing) {
      interval = window.setInterval(() => {
        setProgress(p => (p >= 100 ? 0 : p + 0.1));
      }, 100);
    }
    return () => clearInterval(interval);
  }, [playing]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const percent = (x / bounds.width) * 100;
    setProgress(percent);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const currentTime = (progress / 100) * duration;

  return (
    <div 
      ref={playerRef}
      className={`relative w-full bg-black rounded-[3rem] overflow-hidden group shadow-2xl mb-6 ring-1 ring-black/5 transition-all duration-500 
      ${isFullscreen ? 'h-screen rounded-none fixed inset-0 z-50' : 'h-[48%]'}`}
    >
      {/* Background Video Image */}
      <motion.img 
        key={video.id}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 0.8 }}
        src={`https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2069&auto=format&fit=crop&seed=${video.id}`} 
        alt="Lecture" 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none"></div>

      {/* Top Info */}
      <div className="absolute top-10 left-10 right-10 flex justify-between items-start text-white z-20">
        <div>
          <motion.h2 
            key={video.title}
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl font-normal mb-2 tracking-tight"
          >
            {video.title}
          </motion.h2>
          <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
             <span>Lecture 1</span>
             <span className="w-1 h-1 bg-white rounded-full"></span>
             <span>{video.duration}</span>
          </div>
        </div>
        {/* Close button for simulation */}
        <button 
          onClick={() => setPlaying(false)} 
          className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/30 transition border border-white/10"
        >
          <X size={22} />
        </button>
      </div>

      {/* Center Play Button (Only when paused) */}
      <AnimatePresence>
        {!playing && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
            className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
          >
            <div 
              className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center pointer-events-auto cursor-pointer hover:scale-105 transition duration-300" 
              onClick={() => setPlaying(true)}
            >
              <Play size={40} className="fill-white ml-2 text-white" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 p-10 text-white z-20 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-8">
             <button onClick={onPrev} className="text-white/70 hover:text-white transition hover:scale-110 active:scale-95"><SkipBack size={24} className="fill-current" /></button>
             <button 
              onClick={() => setPlaying(!playing)}
              className="w-14 h-14 flex items-center justify-center bg-white rounded-full hover:bg-gray-200 transition text-black shadow-lg hover:scale-105 active:scale-95"
             >
                {playing ? <Pause size={26} className="fill-current" /> : <Play size={26} className="fill-current ml-1" />}
             </button>
             <button onClick={onNext} className="text-white/70 hover:text-white transition hover:scale-110 active:scale-95"><SkipForward size={24} className="fill-current" /></button>
             <span className="text-sm font-medium ml-4 tabular-nums tracking-wider">{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>

          <div className="flex items-center gap-6">
             <button 
                onClick={() => setShowSubtitles(!showSubtitles)}
                className={`w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition ${showSubtitles ? 'text-purple-300' : 'text-white'}`}
             >
                <Subtitles size={22} />
             </button>
             <button 
                onClick={() => setMuted(!muted)}
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition"
             >
                {muted ? <VolumeX size={22} /> : <Volume2 size={22} />}
             </button>
             <button 
                onClick={toggleFullscreen}
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition"
             >
                {isFullscreen ? <Minimize2 size={22} /> : <Maximize2 size={22} />}
             </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div 
            onClick={handleSeek}
            className="w-full h-1.5 bg-white/20 rounded-full cursor-pointer relative group/bar py-2 -my-2 bg-clip-content"
        >
          <div className="absolute top-1.5 left-0 h-1.5 bg-white rounded-full" style={{ width: `${progress}%` }}></div>
          <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg scale-0 group-hover/bar:scale-100 transition-transform duration-200" style={{ left: `${progress}%` }}></div>
        </div>
      </div>
      
      {/* Subtitles Overlay */}
      {showSubtitles && (
         <div className="absolute bottom-32 left-0 right-0 text-center pointer-events-none">
             <span className="bg-black/60 text-white px-4 py-2 rounded-lg text-lg font-medium backdrop-blur-sm">
                 {[
                     "Welcome to today's lecture on perspective.",
                     "Notice how the vanishing point anchors the scene?",
                     "Let's adjust the horizon line...",
                     "This technique was popularized during the Renaissance."
                 ][Math.floor((progress / 25) % 4)]}
             </span>
         </div>
      )}
    </div>
  );
};
