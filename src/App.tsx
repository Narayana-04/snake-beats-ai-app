import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#000] text-[#0ff] font-sans selection:bg-[#f0f]/30 overflow-hidden relative">
      {/* Glitch Overlays */}
      <div className="static-overlay" />
      <div className="scanline" />
      
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 gap-12">
        <header className="text-center space-y-4">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter font-mono relative"
          >
            <span className="glitch-text" data-text="NEON_VOID">NEON_VOID</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-[#f0f] font-mono text-sm uppercase tracking-[0.5em] animate-pulse"
          >
            [STATUS: CORRUPTED // SIGNAL: WEAK]
          </motion.p>
        </header>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-6xl">
          {/* Left Side - System Logs */}
          <div className="hidden xl:flex flex-col gap-4 w-64 font-mono text-[10px] border border-[#0ff]/20 p-4 bg-[#0ff]/5">
            <p className="text-[#f0f] mb-2 underline">SYSTEM_LOGS</p>
            <p className="animate-pulse">{">"} INITIALIZING_KERNEL...</p>
            <p className="opacity-50">{">"} LOADING_SNAKE_PROTOCOL_v4.2</p>
            <p className="opacity-50">{">"} AUDIO_BUFFER_OVERFLOW</p>
            <p className="text-[#f0f]">{">"} WARNING: SCREEN_TEAR_DETECTED</p>
            <p className="animate-bounce">{">"} CONNECTION_STABLE_0x00F</p>
          </div>

          {/* Center - Snake Game */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-[#f0f]/20 blur-sm animate-pulse" />
            <SnakeGame />
          </motion.div>

          {/* Right Side - Music Player */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <div className="absolute -inset-1 bg-[#0ff]/20 blur-sm animate-pulse" />
            <MusicPlayer />
          </motion.div>
        </div>

        <footer className="mt-8 text-[#0ff]/30 font-mono text-[10px] uppercase tracking-widest">
          TERMINAL_ID: 0x7F_00_01 // (C) 2026 VOID_OS
        </footer>
      </main>
    </div>
  );
}
