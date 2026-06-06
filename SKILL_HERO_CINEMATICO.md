# SKILL: BUTTERY-SMOOTH VIDEO SCROLL SCRUBBING & HERO PINNING
## Premium Cinematic Interaction | v1.1 | 2026-06-06
## Stack: React 18+, Tailwind CSS, Framer Motion (`motion/react`)

This skill serves as the **industry-standard reference** for implementing high-performance, scroll-driven video scrub controls (frame scrubbing) inside React single-page applications. It guarantees buttery-smooth frame rendering, eliminates visual flickering, preserves readability contrast, and prevents the page from sliding away before the user interacts with key CTAs.

---

## 1. THE 3 CORE PILLARS OF BULLETPROOF SCRUBBING

### Pillar I: The Mathematics of Smooth Scrubbing & Lerp (Linear Interpolation)
Updating a HTML5 video's `currentTime` directly on every single raw browser scroll event is extremely expensive and results in stuttering, skipped frames, and jagged movement. 
To achieve cinematic rendering, you **MUST** run a continuous `requestAnimationFrame` math loop that smoothly interpolates (`lerp`) the `actualTime` toward the scroll's `targetTime`:
```math
actualTime = actualTime + (targetTime - actualTime) * interpolationFactor (typically 0.16)
```

### Pillar II: Scroll Lock & Frame Pinning (The 85% Rule)
If the video reaches its final frame exactly when the user finishes scrolling, the text and buttons animate in only for a fraction of a millisecond before disappearing when they scroll slightly back, or the page slides away immediately.
- **The Rule**: Map `0% -> 85%` of the scroll depth to `0% -> 100%` of the video's timeline.
- **The Result**: The video successfully reaches its final frame and freezes securely at **85% scroll progress**. This leaves the remaining **15% of scroll depth** as a "stationary anchor zone" where the video is perfectly static, and the text is fully revealed, allowing the user to naturally read and click CTAs without the page shifting.

### Pillar III: Contrast Transition (Clean Footage vs readable text)
- **Problem**: Layering a permanent semi-transparent dark mask over the video makes the footage look dull and muddy while scrubbing.
- **Solution**: Keep the video fully bright during motion (`opacity-95` with no heavy dimming layer) so the luxury footage is shown clearly. Only when the video reaches its freeze state (`scrollProgress >= 0.85`), smoothly fade back the light opacity to `opacity-35` and transition a heavy, text-safe gradient mask in (`duration-1200ms`) to provide perfect readability and contrast for the aesthetic text.

### Pillar IV: Luxury Preloader, Fine Typography Countdown & Coordinated Gold Sweep
- **Problem**: Traditional loading screens feel heavy, using default system-bold font weights and mismatched, energetic color accents.
- **Solution**: Set the loading percentage digits in a high-contrast sand-gold shade `#c5a880` with a very thin weight (`font-thin`), small sizes (`text-xs sm:text-sm`), and open letter tracking (`tracking-[0.6em]`). This portrays high-end luxury watch dials or fine retail aesthetics.
- **The Gold Sweep**: Animate a continuous, gold-tinted particle flash (`#c5a880` with radial backdrop blurs) traversing the brand's logo. This maintains a relaxing spa mood from the very first frame of user interaction.

### Pillar V: Frictionless Contact Integration & Aesthetic Collision Protection
- **Problem**: Adding contact widgets or closing prompts randomly causes crowded layouts, visual overlaps, and clashing borders on different devices.
- **Solution**:
  - *Floating Luxury WhatsApp CTA*: Position a floating gold-accented contact button absolutely in the safe margins (`bottom-6 right-6`), complete with matching sand-gold micro-notification pulse rings. Use sophisticated text expansions on hover while hiding the label entirely on mobile to keep the viewport clean.
  - *Zero-Collision Modal Layouts*: In rich interactive drawers or details modals, position the close trigger absolutely (`top-5 right-5 sm:top-6 sm:right-6`) completely independent of the scrollable content or header container. Add a premium negative margin or safe spacer on header tabs (such as `mr-12 sm:mr-14`) to guarantee headers, status details and close triggers never collide or overlap on any screen format. Keep line lengths minimal, replacing bulky paragraphs with high-end, spaced, uppercase mono subtitles.

---

## 2. COMPLIANT CODE IMPLEMENTATION (TESTED & COMPILATION-READY)

Below is the verified, standalone structure for integrating scroll scrubbing inside `App.tsx` or specialized hero components:

```tsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Calendar, ArrowRight } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  exit: { opacity: 0, transition: { staggerChildren: 0.08, staggerDirection: -1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.4 } }
};

export default function SmoothScrubHero() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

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

      // 1. Calculate overall track progress
      const progress = Math.min(1, Math.max(0, scrollTop / scrollHeight));
      setScrollProgress(progress);

      if (video.duration) {
        // 2. The 85% Rule: Map entire duration over the first 85% of track scroll
        const videoProgress = Math.min(1, progress / 0.85);
        targetTime = videoProgress * video.duration;
      }
    };

    // 3. High Performance Smooth Interpolation (Lerp) Rendering Loop
    const renderLoop = () => {
      if (video && video.duration) {
        // Safe linear interpolation multiplier (0.16) for buttery responses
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
    
    handleScroll();
    animationFrameId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Text turns visible when video reaches static freeze frame
  const showText = scrollProgress >= 0.85;

  return (
    <div className="relative min-h-screen text-slate-100 bg-[#030607]">
      
      {/* Scroll track wrapper (High scroll depth to allow detailed frame scrubbing) */}
      <div ref={containerRef} className="relative h-[350vh] w-full" id="video-scrub-track">
        
        {/* Sticky viewport frame */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden z-10">
          
          {/* Video backdrop frame block */}
          <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
            <video
              ref={videoRef}
              preload="auto"
              muted
              playsInline
              // Contrast Transition: low opacity with readable bg only when text reveals
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-out ${
                showText ? 'opacity-35' : 'opacity-95'
              }`}
            >
              <source src="https://studiojaraba.com/img/meraki.mp4" type="video/mp4" />
            </video>

            {/* Heavy Luxury Mask, fades in when text reveals */}
            <div 
              className={`absolute inset-0 bg-gradient-to-b from-black/85 via-[#030607]/65 to-[#030607] transition-opacity duration-[1200ms] ease-out ${
                showText ? 'opacity-100' : 'opacity-0'
              }`} 
            />
            
            {/* Subtle glow layers */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,42,95,0.05)_0%,transparent_65%)]" />
          </div>

          {/* Spacer */}
          <div />

          {/* Cinematic Overlay Text Content */}
          <div className="z-20 w-full max-w-7xl mx-auto px-4 md:px-8 flex-1 flex flex-col justify-center items-center relative">
            <AnimatePresence mode="wait">
              {showText && (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-center space-y-7 max-w-3xl"
                >
                  <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-950/80 border border-neutral-850 backdrop-blur-sm">
                    <Sparkles className="w-3.5 h-3.5 text-[#ff2a5f]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c5a880] font-semibold">
                      Experiencia Estética Premium
                    </span>
                  </motion.div>

                  <div className="space-y-4">
                    <motion.h1 variants={itemVariants} className="font-serif text-4xl sm:text-5xl md:text-6xl leading-tight font-medium text-white drop-shadow-md">
                      El Arte del Bienestar
                    </motion.h1>
                    <motion.p variants={itemVariants} className="font-sans text-neutral-300 max-w-2xl mx-auto text-sm leading-relaxed">
                      Tratamientos personalizados en nuestro oasis urbano de Caracas.
                    </motion.p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Animated Scroll Helper Hint */}
          <div className="w-full pb-8 flex flex-col items-center justify-center z-20">
            <AnimatePresence>
              {!showText && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ opacity: Math.max(0, 1 - scrollProgress * 5) }}
                  className="flex flex-col items-center gap-2"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#c5a880] font-semibold animate-pulse">
                    Desliza para reproducir
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

    </div>
  );
}
```

---

## 3. CHECKLIST PARA EVITAR ALUCINACIONES (Anti-Hallucination Guardrails)

- [ ] **¿La página se desplaza verticalmente sin que se vea el video centrado?** 
  - *Causa:* El contenedor track o el sticky viewport no tienen declaradas las propiedades correctas. El track **DEBE** declararse con una altura de scroll artificial (ej: `h-[350vh]`), y el viewport interior **DEBE** ser `sticky top-0 h-screen w-full` para retener la posición visual centrada en pantalla.
- [ ] **¿El texto parpadea o tiembla al cruzar la frontera de scroll?**
  - *Causa:* Estás recalculando condicionales basados en eventos sin amortiguar. Utiliza la amortiguación del interpolation factor (`renderLoop lerp`) y un disparador consolidado boolean (`scrollProgress >= 0.85`).
- [ ] **¿La máscara o el gradiente oscuro oscurece el video durante el deslizado?**
  - *Causa:* Poner gradientes estáticos en el fondo. El gradiente **DEBE** poseer una clase css con transición condicional (`transition-opacity duration-[1200ms]`) y estar a `opacity-0` mientras el usuario desliza, cambiando dinámicamente a `opacity-100` al momento en que `showText` se evalúe verdadero.
- [ ] **¿La reproducción del video supera la velocidad estándar o se desfasa?**
  - *Causa:* No limpiar correctamente el bucle. Asegúrate de que `cancelAnimationFrame(animationFrameId)` se llame al desmontarse y usa `passive: true` al enlazar el escuchador de scroll para garantizar un rendimiento óptimo de refrescado.
