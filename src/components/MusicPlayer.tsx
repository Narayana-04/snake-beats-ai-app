import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';
import { DUMMY_TRACKS } from '../constants';

const MusicPlayer: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleEnded = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-md bg-black p-6 border-2 border-[#f0f] shadow-[0_0_20px_rgba(240,0,255,0.3)] relative overflow-hidden font-mono">
      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <motion.div 
            key={currentTrack.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative w-24 h-24 border-2 border-[#0ff] overflow-hidden group"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title}
              className="w-full h-full object-cover grayscale contrast-150 group-hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
            />
            {isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#0ff]/20 backdrop-invert">
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [4, 24, 4] }}
                      transition={{ repeat: Infinity, duration: 0.4, delay: i * 0.1 }}
                      className="w-1.5 bg-[#f0f]"
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
          
          <div className="flex-1">
            <h3 className="text-[#0ff] font-bold text-sm truncate glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h3>
            <p className="text-[#f0f] text-[10px] uppercase tracking-tighter mt-1">SOURCE: {currentTrack.artist}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="h-4 w-full bg-[#0ff]/10 border border-[#0ff]/30 relative">
            <motion.div 
              className="h-full bg-[#0ff] shadow-[0_0_10px_#0ff]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-[#0ff] font-mono">
            <span>T-{Math.floor((audioRef.current?.currentTime || 0) / 60)}:{(Math.floor((audioRef.current?.currentTime || 0) % 60)).toString().padStart(2, '0')}</span>
            <span>TOTAL-{Math.floor((audioRef.current?.duration || 0) / 60)}:{(Math.floor((audioRef.current?.duration || 0) % 60)).toString().padStart(2, '0')}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8">
          <button 
            onClick={handlePrev}
            className="text-[#0ff] hover:text-[#f0f] transition-all drop-shadow-[2px_2px_0px_#f0f]"
          >
            <SkipBack size={32} />
          </button>
          
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 flex items-center justify-center bg-[#f0f] text-black shadow-[4px_4px_0px_#0ff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            {isPlaying ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1" />}
          </motion.button>
 
          <button 
            onClick={handleNext}
            className="text-[#0ff] hover:text-[#f0f] transition-all drop-shadow-[2px_2px_0px_#f0f]"
          >
            <SkipForward size={32} />
          </button>
        </div>

        <div className="flex items-center gap-3 text-[#0ff]/40">
          <Volume2 size={16} />
          <div className="h-2 flex-1 bg-[#0ff]/10 border border-[#0ff]/20">
            <div className="h-full w-2/3 bg-[#f0f]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;
