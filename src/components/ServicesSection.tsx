import React from 'react';
import { motion } from 'motion/react';
import { Compass, Clock, Calendar, ShieldCheck, Flower } from 'lucide-react';

interface ServicesSectionProps {
  onOpenBooking: (tab: 'book' | 'explore', treatmentId?: string) => void;
}

const FEATURED_CATEGORIES = [
  {
    title: 'Depilación Láser',
    badge: 'Soprano Titanium original',
    intensity: 'Prácticamente Indoloro',
    desc: 'Tecnología alemana líder mundial. Destruye el folículo de forma permanente y fría para máxima comodidad.',
    treatments: [
      { id: 'laser-full', name: 'Cuerpo Completo (Full Body)', price: '$120 / sesión', duration: '60 min' },
      { id: 'laser-axilas', name: 'Axilas & Cavado (Bikini)', price: '$45 / sesión', duration: '30 min' },
    ],
    accent: '#c5a880'
  },
  {
    title: 'Faciales & Luminosidad',
    badge: 'Cuidado Dermocosmético Avanzado',
    intensity: 'Aparatología Premium',
    desc: 'Biotratamientos enfocados en regenerar colágeno, rellenar líneas finas y aportar un brillo de porcelana instantáneo.',
    treatments: [
      { id: 'facial-profundo', name: 'Limpieza Facial Profunda', price: '$40', duration: '90 min' },
      { id: 'facial-plasma', name: 'Plasma Rico en Plaquetas (PRP)', price: '$65', duration: '60 min' },
    ],
    accent: '#dfbd77'
  },
  {
    title: 'Corporales & Bienestar',
    badge: 'Terapéutico & Relajante',
    intensity: 'Terapeutas Colegiados',
    desc: 'Alivia cargas musculares de forma profunda, reactiva tu linfa y moldea tu contorno corporal de forma orgánica.',
    treatments: [
      { id: 'corp-masaje', name: 'Masaje Piedras Volcánicas', price: '$45', duration: '60 min' },
      { id: 'corp-fisioterapia', name: 'Fisioterapia & Rehabilitación', price: '$35', duration: '50 min' },
    ],
    accent: '#c5a880'
  },
  {
    title: 'Spa Nails Care',
    badge: 'Protección Natural Premium',
    intensity: 'Esmaltado de Larga Duración',
    desc: 'Baño de sales marinas, cuidado de cutículas metabólico y fortalecimiento Kapping de goma para unas manos impecables.',
    treatments: [
      { id: 'nail-spa', name: 'Pedicura Spa Rejuvenecedora', price: '$25', duration: '60 min' },
      { id: 'nail-gel', name: 'Gel Semiperfecto (Kapping)', price: '$20', duration: '45 min' },
    ],
    accent: '#dfbd77'
  }
];

export default function ServicesSection({ onOpenBooking }: ServicesSectionProps) {
  return (
    <section 
      className="relative py-28 md:py-36 px-4 md:px-8 bg-[#020405] overflow-hidden border-t border-neutral-950" 
      id="servicios-seccion"
    >
      {/* Background visual graphics */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_right_top,rgba(197,168,128,0.03)_0%,transparent_60%)]" />
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-900/10 to-transparent pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative space-y-16">
        
        {/* Header content section spacing */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <div className="flex items-center gap-2.5 justify-center md:justify-start">
              <Flower className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-bold">
                Tratamientos Especializados
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-normal tracking-tight">
              Menú de Estética <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light">
                & Bienestar de Alta Gama
              </span>
            </h2>
          </div>
          
          <div className="flex justify-center md:justify-end shrink-0">
            <button
              onClick={() => onOpenBooking('explore')}
              className="px-6 py-2.5 rounded-full border border-neutral-850 hover:border-neutral-600 bg-neutral-950/40 hover:bg-neutral-900/40 text-neutral-400 hover:text-white transition-all text-[10px] tracking-widest uppercase font-semibold font-mono"
            >
              Ver Catálogo Completo →
            </button>
          </div>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {FEATURED_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="group relative p-6 sm:p-8 rounded-2xl border border-neutral-900/70 bg-[#030607]/90 hover:border-neutral-800/80 transition-all duration-500 overflow-hidden flex flex-col justify-between"
            >
              {/* Decorative side accent laser line */}
              <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#c5a880]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="space-y-6">
                {/* Category tags */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#c5a880] px-2.2 py-0.8 rounded border border-[#c5a880]/15 bg-[#c5a880]/5 font-bold">
                    {cat.badge}
                  </span>
                  <span className="font-sans text-[9px] text-neutral-500 font-light flex items-center gap-1">
                    • {cat.intensity}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-serif text-xl sm:text-2xl text-white font-normal tracking-wide group-hover:text-[#c5a880] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans font-light">
                    {cat.desc}
                  </p>
                </div>

                {/* Inner treatments lists */}
                <div className="space-y-3 pt-4 border-t border-neutral-950/70">
                  {cat.treatments.map((t) => (
                    <div 
                      key={t.id}
                      className="p-3.5 rounded-xl bg-neutral-950/45 border border-neutral-900/30 flex items-center justify-between group/item hover:border-neutral-800/50 transition-all duration-300"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-neutral-200 group-hover/item:text-white transition-colors">
                          {t.name}
                        </p>
                        <span className="text-[9px] text-neutral-500 font-mono tracking-wide uppercase flex items-center gap-1 shadow-sm">
                          <Clock className="w-3 h-3 text-[#c5a880]/60 stroke-[1.5]" />
                          {t.duration}
                        </span>
                      </div>

                      <div className="text-right flex items-center gap-4">
                        <span className="font-mono text-xs font-bold text-[#c5a880] whitespace-nowrap">
                          {t.price}
                        </span>
                        
                        <button
                          onClick={() => onOpenBooking('book', t.id)}
                          className="px-3.5 py-1.8 rounded-lg bg-[#040708] border border-neutral-800 hover:border-[#c5a880] text-[#c5a880] hover:text-[#030607] hover:bg-[#c5a880] text-[9px] uppercase tracking-wider font-mono font-bold transition-all duration-300 active:scale-95"
                        >
                          Reservar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action helper */}
              <div className="pt-6 mt-6 border-t border-neutral-950/40 flex items-center justify-between text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                <span className="flex items-center gap-1.5 font-light">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 stroke-[1.5]" />
                  Resultados garantizados
                </span>
                <span className="text-[#c5a880] opacity-0 group-hover:opacity-100 transition-opacity duration-500 font-semibold tracking-widest text-[9px]">
                  Ver Catálogo Completo →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
