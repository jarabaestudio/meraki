import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Instagram, MapPin, Calendar, Menu, X, MessageSquare } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  onOpenBooking: (tab: 'book' | 'explore') => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Servicios', action: () => onOpenBooking('explore') },
    { label: 'Ubicación', action: () => {
      const el = document.getElementById('footer-location');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }},
    { label: 'Reserva', action: () => onOpenBooking('book') }
  ];

  return (
    <header className="absolute top-6 sm:top-8 md:top-10 left-0 w-full z-40 px-4 md:px-8 flex justify-center">
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-6xl glass-panel border border-neutral-800/40 rounded-full py-1 pl-4 pr-3 flex items-center justify-between shadow-lg shadow-black/30"
        id="navbar-pill"
      >
        {/* Logo and Brand Title */}
        <div className="flex items-center gap-3 select-none">
          <div className="w-24 h-10 sm:w-32 sm:h-12 md:w-36 md:h-14 flex items-center justify-center transform -translate-y-0.5 cursor-pointer hover:scale-105 transition-transform" onClick={() => onOpenBooking('explore')}>
            <Logo mode="dark" className="w-full h-auto text-white" glow={false} />
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={link.action}
              className="text-xs uppercase tracking-widest font-semibold text-neutral-300 hover:text-white transition-all hover:translate-y-[-1px] cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Secondary CTAs & Socials - Focused clean action */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => onOpenBooking('book')}
            className="bg-[#c5a880] hover:bg-[#b0946d] text-neutral-900 font-bold text-[10px] uppercase tracking-widest px-5 py-2.5 rounded-full shadow-md shadow-[#c5a880]/15 transition-all cursor-pointer"
          >
            Agendar Ahora
          </button>
        </div>

        {/* Mobile Hamburger Burger Trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => onOpenBooking('book')}
            className="xs:flex hidden bg-[#c5a880] hover:bg-[#b0946d] text-neutral-900 font-bold text-[9px] uppercase tracking-widest px-4 py-2.5 rounded-full transition-all"
          >
            Reservar
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-2.5 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-850 transition-all cursor-pointer"
            id="mobile-burger-btn"
          >
            <Menu className="w-4.5 h-4.5" />
          </button>
        </div>
      </motion.div>

      {/* Mobile Menu Overlay Curtain */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col p-6"
            id="mobile-menu-curtain"
          >
            <div className="flex items-center justify-between py-4 border-b border-neutral-900/40">
              <div className="w-24 h-10">
                <Logo mode="dark" className="w-full h-auto text-white" glow={false} />
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center items-center pt-16 pb-12">
              <div className="flex flex-col items-center gap-9">
                {navLinks.map((link, idx) => (
                  <motion.button
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ scale: 1.06, color: "#c5a880" }}
                    whileTap={{ scale: 0.96 }}
                    key={link.label}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      link.action();
                    }}
                    className="font-serif text-3xl text-neutral-300 hover:text-[#c5a880] focus:text-[#c5a880] transition-colors duration-300 cursor-pointer tracking-wider outline-none"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>

              {/* Centralized Instagram Icon below */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.15 }}
                className="mt-14 flex flex-col items-center gap-3"
              >
                <a
                  href="https://instagram.com/merakispa_vy"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-[#c5a880] hover:border-[#c5a880]/40 transition-all duration-300 flex items-center justify-center hover:scale-110 active:scale-95 cursor-pointer shadow-lg shadow-black/50"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-500">@merakispa_vy</span>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
