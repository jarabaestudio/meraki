import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const STEPS = [
  { p: 0, text: "Sincronizando portal de bienestar..." },
  { p: 25, text: "Preparando espectro Soprano Titanium..." },
  { p: 55, text: "Nivelando aceites orgánicos esenciales..." },
  { p: 80, text: "Atemperando cabina de masajes..." },
  { p: 95, text: "Iniciando experiencia Meraki..." },
  { p: 100, text: "Bienvenido" }
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(STEPS[0].text);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Simulate luxury slow load and then faster loading
      const increment = currentProgress > 60 ? Math.floor(Math.random() * 8) + 4 : Math.floor(Math.random() * 5) + 2;
      currentProgress = Math.min(100, currentProgress + increment);
      
      setProgress(currentProgress);

      // Find suitable step text
      const matchedStep = [...STEPS].reverse().find(step => currentProgress >= step.p);
      if (matchedStep) {
        setCurrentStep(matchedStep.text);
      }

      if (currentProgress === 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(() => {
            onComplete();
          }, 850); // delay before completely unmounting for slide/wipe animation
        }, 800);
      }
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: -100,
            scale: 1.08,
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030607] overflow-hidden"
          id="preloader-overlay"
        >
          {/* Subtle starry animated background */}
          <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-color-dodge">
            <div className="absolute top-[20%] left-[30%] w-0.5 h-0.5 bg-white rounded-full animate-ping duration-1000"></div>
            <div className="absolute top-[60%] left-[80%] w-1 h-1 bg-[#c5a880] rounded-full animate-pulse"></div>
            <div className="absolute top-[40%] left-[10%] w-0.5 h-0.5 bg-white rounded-full animate-ping duration-700"></div>
          </div>

          <div className="flex flex-col items-center justify-center w-full max-w-xl px-8 sm:px-12 relative" id="preloader-content">
            
            {/* Centered Logo Wrapper with Spearing Laser overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="w-[320px] sm:w-[420px] md:w-[480px] aspect-[369/142] flex items-center justify-center relative select-none"
              id="preloader-logo-wrap"
            >
              {/* Radial background pulse glow */}
              <div className="absolute w-[180px] h-[180px] rounded-full bg-[#c5a880]/10 filter blur-3xl animate-pulse pointer-events-none"></div>
              
              <Logo mode="dark" className="w-full h-auto text-white" glow={true} />
              
              {/* Animated spearing beam (Lanza) traversing the word Meraki */}
              <div className="absolute left-0 right-0 top-[52.1%] h-0 pointer-events-none">
                <motion.div
                  initial={{ x: "-30%", opacity: 0 }}
                  animate={{ 
                    x: ["-30%", "130%"],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 2.2,
                    ease: "easeInOut",
                  }}
                  className="absolute top-0 -translate-y-1/2 w-48 h-8 pointer-events-none flex items-center justify-end"
                >
                  {/* Trailing beam body (spear shaft) */}
                  <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#c5a880]/50 to-[#c5a880] shadow-[0_0_4px_#c5a880]" />
                  
                  {/* Spear Tip / Heat Flare (Spark) */}
                  <div className="absolute right-0 flex items-center justify-center">
                    {/* Concentric flares */}
                    <div className="absolute w-8 h-8 rounded-full bg-[#c5a880] opacity-80 blur-sm" />
                    <div className="absolute w-16 h-16 rounded-full bg-[#c5a880]/20 blur-md" />
                    
                    {/* Diamond Flare Shape */}
                    <div className="absolute w-[2px] h-12 bg-gradient-to-b from-transparent via-white to-transparent opacity-90" />
                    <div className="absolute w-12 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />
                    
                    {/* White-hot spark core */}
                    <div className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_20px_#c5a880]" />
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Elegant luxury countdown (0-100) */}
            <div className="mt-8 sm:mt-10 flex flex-col items-center">
              <span className="font-mono text-xs sm:text-sm font-thin tracking-[0.6em] pl-[0.6em] text-[#c5a880]/85 select-none">
                {String(progress).padStart(3, '0')}%
              </span>
              <span className="mt-2 text-[9px] uppercase tracking-[0.25em] pl-[0.25em] font-mono text-neutral-600 select-none animate-pulse">
                Cargando Experiencia
              </span>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
