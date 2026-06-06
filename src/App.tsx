import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, ArrowRight, MapPin, Instagram, Phone, Clock, Compass, ShieldCheck, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import BookingAndBrochure from './components/BookingAndBrochure';
import Logo from './components/Logo';
import PhilosophySection from './components/PhilosophySection';
import ServicesSection from './components/ServicesSection';
import BenefitsSection from './components/BenefitsSection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import PackagesSection from './components/PackagesSection';
import AuraChatbot from './components/AuraChatbot';

// Framer motion variants for minimalist sequential reveal
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.15,
    }
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.08,
      staggerDirection: -1 as any, // fade out from bottom to top
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] // Apple-like cubic-bezier ease out
    }
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.4,
      ease: 'easeIn'
    }
  }
};

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [modalState, setModalState] = useState<{ open: boolean; tab: 'book' | 'explore'; selectedTreatmentId?: string }>({
    open: false,
    tab: 'explore'
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const openModal = (tab: 'book' | 'explore', selectedTreatmentId?: string) => {
    setModalState({ open: true, tab, selectedTreatmentId });
  };

  const closeModal = () => {
    setModalState(prev => ({ ...prev, open: false }));
  };

  // Safe handler to make sure video starts at frame 0 and reads frame dimensions correctly
  const handleVideoMetadata = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  useEffect(() => {
    if (isLoading) return;

    const video = videoRef.current;
    if (!video) return;

    // Reset video status for scroll-to-play control
    video.pause();
    video.currentTime = 0;

    let animationFrameId: number;
    let targetTime = 0;
    let actualTime = 0;

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollTop = -rect.top;
      const scrollHeight = rect.height - window.innerHeight;

      if (scrollHeight <= 0) return;

      const progress = Math.min(1, Math.max(0, scrollTop / scrollHeight));
      setScrollProgress(progress);

      if (video.duration) {
        // Map 0% -> 85% of scroll to 0% -> 100% of video duration.
        // This ensures the video reaches and freezes on its last frame at 85% scroll,
        // allowing the final 15% of scroll depth to keep the page completely pinned
        // and motionless so the user can easily read and interact with the CTAs.
        const videoProgress = Math.min(1, progress / 0.85);
        targetTime = videoProgress * video.duration;
      }
    };

    // Responsive buttery smooth rendering loop for frame scrubbing with linear interpolation
    const renderLoop = () => {
      if (video && video.duration) {
        // Linear interpolation logic for smooth scrubbing experience across devices
        actualTime += (targetTime - actualTime) * 0.16;
        if (Math.abs(actualTime - targetTime) > 0.005) {
          video.currentTime = Math.min(video.duration, Math.max(0, actualTime));
        } else {
          video.currentTime = targetTime;
        }
      }
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    
    // Evaluate initial position
    handleScroll();
    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoading]);

  // Trigger text visibility as soon as the video reaches its final stable frame (at 85% of total scroll)
  const showText = scrollProgress >= 0.85;

  return (
    <div className="relative min-h-screen text-slate-100 font-sans flex flex-col justify-between select-none bg-[#030607]">
      
      {/* 1. Cinematic Luxury Loading Screen */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {/* Main Content (Triggers when loader completes) */}
      <AnimatePresence>
        {!isLoading && (
          <>
            {/* Scroll-track wrapper for video scrubbing */}
            <div ref={containerRef} className="relative h-[350vh] w-full" id="video-scrub-track">
              {/* Sticky Frame viewport section */}
              <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden z-10">
                
                {/* 2. Hero Video Background & Overlays */}
                <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
                  <video
                    ref={videoRef}
                    preload="auto"
                    muted
                    playsInline
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-out ${
                      showText ? 'opacity-35' : 'opacity-95'
                    }`}
                    onLoadedMetadata={handleVideoMetadata}
                  >
                    <source src="https://studiojaraba.com/img/meraki.mp4" type="video/mp4" />
                    Tu navegador no soporta videos HTML5.
                  </video>

                  {/* Luxury twilight gradients (Fades in dynamically at last frame to ensure outstanding text readability & contrast) */}
                  <div 
                    className={`absolute inset-0 bg-gradient-to-b from-black/85 via-[#030607]/65 to-[#030607] transition-opacity duration-[1200ms] ease-out ${
                      showText ? 'opacity-100' : 'opacity-0'
                    }`} 
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,42,95,0.05)_0%,transparent_65%)]" />
                  
                  {/* Glowing vertical lines modeling medical light beams */}
                  <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-800/10 to-transparent" />
                  <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-800/10 to-transparent" />
                </div>

                {/* 3. Floating Glass Navbar inside sticky */}
                <Navbar onOpenBooking={openModal} />

                {/* Empty spacer to align container flex-1 perfectly */}
                <div />

                {/* 4. Animated Content Revealed on the "Last Frame" */}
                <div className="z-20 w-full max-w-7xl mx-auto px-4 md:px-8 flex-1 flex flex-col justify-end pb-28 md:pb-36 items-center relative">
                  <motion.div
                    key="hero-text-minimalist"
                    variants={containerVariants}
                    initial="hidden"
                    animate={showText ? "visible" : "hidden"}
                    className={`text-center space-y-6 max-w-2xl transition-all duration-300 ${
                      showText ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                    id="minimalist-hero-text"
                  >
                    {/* Main Heading Pairings */}
                    <div className="space-y-4">
                      <motion.h1
                        variants={itemVariants}
                        className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight font-medium tracking-tight text-white ambient-text-glow"
                      >
                        El Arte del Bienestar <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light sm:tracking-normal">
                          Estética & Bienestar
                        </span>
                      </motion.h1>
                      
                      <motion.p
                        variants={itemVariants}
                        className="font-sans text-neutral-450 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed font-light tracking-wide"
                      >
                        La armonía perfecta entre medicina estética de vanguardia y bienestar sublime en Los Palos Grandes.
                      </motion.p>
                    </div>

                    {/* Minimal Staggered Call To Actions */}
                    <motion.div
                      variants={itemVariants}
                      className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-2"
                    >
                      {/* Primary CTA: Booking WhatsApp */}
                      <button
                        onClick={() => openModal('book')}
                        className="group px-6 py-2.5 rounded-full border border-[#c5a880] bg-[#c5a880] text-[#030607] hover:bg-transparent hover:text-[#c5a880] transition-all duration-300 font-medium tracking-[0.2em] uppercase text-[10px] flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] shadow-md shadow-[#c5a880]/5"
                        id="cta-booking-btn"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Agendar Tratamiento
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>

                      {/* Secondary CTA: Catalog download */}
                      <button
                        onClick={() => openModal('explore')}
                        className="px-6 py-2.5 rounded-full border border-neutral-800 hover:border-neutral-600 bg-neutral-950/20 hover:bg-neutral-900/40 text-neutral-450 hover:text-white transition-all duration-300 font-medium tracking-[0.2em] uppercase text-[10px] flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
                        id="cta-brochure-btn"
                      >
                        <Compass className="w-3.5 h-3.5 text-[#c5a880]" />
                        Catálogo Digital
                      </button>
                    </motion.div>
                  </motion.div>
                </div>

                {/* Scroll Guide Indicator fading out dynamically */}
                <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center justify-center z-25 pointer-events-none">
                  <AnimatePresence>
                    {!showText && (
                      <motion.div
                        key="scroll-indicator"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.3 }}
                        style={{ opacity: Math.max(0, 1 - scrollProgress * 5) }}
                        className="flex flex-col items-center gap-2 select-none pointer-events-auto"
                        id="scroll-helper-hint"
                      >
                        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold animate-pulse">
                          Desliza para reproducir
                        </span>
                        <div className="w-5 h-8 rounded-full border border-neutral-800 flex justify-center p-1.5 bg-black/25 backdrop-blur-sm">
                          <motion.div 
                            animate={{ y: [0, 6, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="w-1 h-1.5 rounded-full bg-[#c5a880]" 
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </div>

            {/* Eco-System Scrolling Modules */}
            <PhilosophySection />
            <ServicesSection onOpenBooking={openModal} />
            <BenefitsSection />
            <GallerySection />
            <TestimonialsSection />
            <PackagesSection onOpenBooking={openModal} />

            {/* 5. Elegant Footer Information */}
            <footer className="z-10 px-4 py-8 md:px-12 md:py-10 border-t border-neutral-900 bg-[#030607]/80 backdrop-blur-sm" id="footer-location">
              <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                
                {/* Brand Foot */}
                <div className="space-y-1.5">
                  <h5 className="font-serif text-lg text-white font-medium tracking-wide">Meraki SPA</h5>
                  <p className="text-neutral-500 text-xs font-sans max-w-xs leading-relaxed">
                    Un espacio sublime diseñado para la renovación corporal, facial y terapéutica de tu piel.
                  </p>
                </div>

                {/* Spatial Coordination / Location */}
                <div className="space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a880] font-bold">
                    Dirección Exclusiva
                  </span>
                  <p className="text-xs text-neutral-300 flex items-center justify-center md:justify-start gap-1.5">
                    <MapPin className="w-4 h-4 text-[#c5a880]" />
                    CC El Parque, Los Palos Grandes
                  </p>
                  <p className="text-neutral-500 text-xs font-light">Caracas, Miranda, Venezuela</p>
                </div>

                {/* Timing Clock */}
                <div className="space-y-1">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#c5a880] font-bold">
                    Horario de Atención
                  </span>
                  <p className="text-xs text-neutral-300 flex items-center justify-center md:justify-start gap-1.5">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    Lunes a Sábado: 8:00 AM - 6:00 PM
                  </p>
                  <p className="text-neutral-500 text-xs font-light">Previa cita programada</p>
                </div>

                {/* Contact channels */}
                <div className="flex items-center gap-3">
                  <a
                    href="https://wa.me/584241601495"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-lg border border-neutral-800 hover:border-emerald-500 bg-neutral-950/60 hover:bg-emerald-950/10 text-xs font-semibold text-neutral-300 hover:text-emerald-400 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    +58 424-1601495
                  </a>
                  <a
                    href="https://instagram.com/merakispa_vy"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-lg border border-neutral-800 hover:border-rose-500 text-neutral-450 hover:text-rose-500 transition-all cursor-pointer bg-neutral-950/60"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </footer>

            {/* 6. Treatment Catalog Drawer and Booking Modal */}
            <AnimatePresence>
              {modalState.open && (
                <BookingAndBrochure
                  initialTab={modalState.tab}
                  preselectedTreatmentId={modalState.selectedTreatmentId}
                  onClose={closeModal}
                />
              )}
            </AnimatePresence>

            {/* AI Advisor Chatbot (Floating Left Bot) */}
            <AuraChatbot onOpenBooking={openModal} />

            {/* Floating Premium Corporate WhatsApp Access */}
            <div className="fixed bottom-6 right-6 z-40">
              <motion.a
                href="https://wa.me/584241601495"
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                whileHover="hover"
                className="flex items-center gap-2 p-3.5 sm:px-4 sm:py-3.5 rounded-full border border-[#c5a880]/30 bg-[#030607]/85 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.8)] text-[#c5a880] cursor-pointer group"
                aria-label="WhatsApp Contact"
                id="floating-whatsapp-action"
              >
                {/* Elegant notification pulse dot */}
                <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c5a880]/40 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#c5a880]"></span>
                </span>

                <motion.span 
                  variants={{
                    initial: { width: 0, opacity: 0, marginRight: 0 },
                    hover: { width: 'auto', opacity: 1, marginRight: 4 }
                  }}
                  initial="initial"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="font-mono text-[9px] uppercase tracking-[0.25em] font-semibold text-white overflow-hidden whitespace-nowrap hidden sm:inline-block"
                >
                  WhatsApp
                </motion.span>

                <MessageCircle className="w-5.5 h-5.5 text-[#c5a880] group-hover:text-white transition-colors duration-300 stroke-[1.5]" />
              </motion.a>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
