
import React, { useState } from 'react';
import { SyllabusPanel } from './SyllabusPanel';
import { VideoPlayer } from './VideoPlayer';
import { ChatWidget } from './ChatWidget';
import { PlaylistPanel } from './PlaylistPanel';
import { PageTransition } from './ui/PageTransition';
import { Video } from '../types';

const INITIAL_VIDEOS: Video[] = [
  { id: '1', title: 'Mental Exercises', duration: '15:48', type: 'video' },
  { id: '2', title: 'Perspective Basics', duration: '23:28', type: 'video', active: true },
  { id: '3', title: 'Spatial Logic in Design', duration: '12:16', type: 'video' },
  { id: '4', title: 'Design Theory', duration: '15:12', type: 'video' },
  { id: '5', title: 'Geometric Shapes', duration: '10:05', type: 'video' },
];

export const DashboardView: React.FC = () => {
  const [currentVideo, setCurrentVideo] = useState<Video>(INITIAL_VIDEOS[1]);
  const [videos, setVideos] = useState<Video[]>(INITIAL_VIDEOS);

  const handleVideoSelect = (video: Video) => {
    setCurrentVideo(video);
    setVideos(prev => prev.map(v => ({ ...v, active: v.id === video.id })));
  };

  const handleNext = () => {
    const currentIndex = videos.findIndex(v => v.id === currentVideo.id);
    if (currentIndex < videos.length - 1) {
      handleVideoSelect(videos[currentIndex + 1]);
    }
  };

  const handlePrev = () => {
    const currentIndex = videos.findIndex(v => v.id === currentVideo.id);
    if (currentIndex > 0) {
      handleVideoSelect(videos[currentIndex - 1]);
    }
  };

  return (
    <PageTransition className="flex gap-8">
      {/* Left Column: Syllabus */}
      <div className="w-[28%] min-w-[340px] h-full hidden xl:block pt-4">
         <SyllabusPanel />
      </div>

      {/* Right Column: Video & Content */}
      <div className="flex-1 flex flex-col h-full gap-6 pt-4 pr-4">
         {/* Top: Video Player */}
         <VideoPlayer 
            video={currentVideo} 
            onNext={handleNext}
            onPrev={handlePrev}
         />

         {/* Bottom: Split Layout */}
         <div className="flex-1 flex gap-6 min-h-0 pb-4">
            {/* Chat Widget */}
            <div className="flex-[1.3] min-w-[400px]">
               <ChatWidget />
            </div>

            {/* Playlist / Lecture Info */}
            <div className="flex-1 min-w-[320px]">
               <PlaylistPanel 
                  videos={videos}
                  currentVideoId={currentVideo.id}
                  onVideoSelect={handleVideoSelect}
               />
            </div>
         </div>
      </div>
    </PageTransition>
  );
};
