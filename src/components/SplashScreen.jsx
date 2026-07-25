import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function SplashScreen({ onComplete }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Navigate and complete splash after exactly 3 seconds
    const timer = setTimeout(() => {
      onComplete();
      navigate('/');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate, onComplete]);

  return (
    <div 
      id="veloura-splash" 
      className="fixed inset-0 bg-[#050505] flex flex-col items-center justify-between z-50 select-none overflow-hidden"
    >
      {/* Background subtle atmospheric ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative luxury sparkles on background */}
      <div className="absolute top-[10%] left-[15%] opacity-20 animate-pulse pointer-events-none">
        <Sparkles className="w-4 h-4 text-zinc-400" />
      </div>
      <div className="absolute bottom-[20%] right-[15%] opacity-30 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }}>
        <Sparkles className="w-3 h-3 text-zinc-500" />
      </div>

      {/* Empty space to push logo to center */}
      <div className="h-10 w-full" />

      {/* Center Layout: Logo, Brand & Tagline */}
      <div className="flex flex-col items-center justify-center space-y-8 px-4 text-center">
        
        {/* Large Premium "V" Logo with smooth premium bounce */}
        <motion.div
          initial={{ scale: 0.1, opacity: 0, rotate: -5 }}
          animate={{ 
            scale: [0.1, 1.18, 0.96, 1.03, 1],
            opacity: 1,
            rotate: 0
          }}
          transition={{ 
            duration: 1.5, 
            ease: [0.34, 1.56, 0.64, 1], // Luxury custom spring elastic curve
          }}
          className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44"
        >
          {/* Subtle radiating pulse ring */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1.25, opacity: 0 }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeOut" }}
            className="absolute inset-0 border border-white/10 rounded-full"
          />

          {/* Outer thin circular silver frame with soft reflection */}
          <div className="absolute inset-0 border border-zinc-800/80 rounded-full flex items-center justify-center shadow-[inset_0_0_12px_rgba(255,255,255,0.03)] bg-gradient-to-b from-white/[0.02] to-transparent">
            <div className="w-[92%] h-[92%] border border-zinc-700/20 rounded-full" />
          </div>

          {/* Sparkles of light catching the edge of the V */}
          <motion.div
            animate={{ 
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.1, 0.8],
            }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="absolute top-2 right-4 text-white/80"
          >
            <Sparkles className="w-5 h-5 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
          </motion.div>

          {/* Giant, highly stylized modern luxury serif/display 'V' */}
          <span 
            className="text-[96px] sm:text-[116px] font-black font-display leading-none bg-gradient-to-br from-white via-zinc-250 to-zinc-500 bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(255,255,255,0.18)] select-none tracking-normal"
            style={{ fontFamily: 'var(--font-display), "Outfit", serif' }}
          >
            V
          </span>
        </motion.div>

        {/* Brand and Tagline Wrapper */}
        <div className="space-y-3.5">
          {/* VELOURA Brand Name with smooth letter-by-letter look or solid fade */}
          <motion.h1
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.45em" }}
            transition={{ delay: 0.5, duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-[0.45em] pl-[0.45em] uppercase drop-shadow-[0_2px_10px_rgba(255,255,255,0.05)]"
          >
            VELOURA
          </motion.h1>

          {/* "DRESS YOUR CONFIDENCE" Tagline with elegant fade-up */}
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 0.7 }}
            transition={{ delay: 1.1, duration: 1.1, ease: "easeOut" }}
            className="text-[10px] sm:text-xs font-semibold tracking-[0.5em] pl-[0.5em] text-zinc-300 uppercase font-sans"
          >
            Dress Your Confidence
          </motion.p>
        </div>

      </div>

      {/* Bottom Loading Bar */}
      <div className="pb-16 sm:pb-20 w-full max-w-[240px] sm:max-w-[280px] flex flex-col items-center space-y-4">
        {/* Subtle status indicator */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[8px] sm:text-[9px] font-mono tracking-[0.3em] pl-[0.3em] text-zinc-500 uppercase"
        >
          Loading Veloura Hub
        </motion.p>

        {/* Elegant tracking bar frame */}
        <div className="w-full h-[2px] bg-zinc-900/80 rounded-full overflow-hidden relative">
          {/* Loading line fill animating from 0% to 100% */}
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.8, ease: [0.65, 0, 0.35, 1] }}
            className="h-full bg-gradient-to-r from-zinc-600 via-white to-zinc-400 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
