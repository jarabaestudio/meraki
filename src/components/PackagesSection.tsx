import React from 'react';
import { motion } from 'motion/react';
import { Check, Shield, Gift, Crown, ArrowRight, Flower } from 'lucide-react';

interface PackagesSectionProps {
  onOpenBooking: (tab: 'book' | 'explore', treatmentId?: string) => void;
}

const SPA_PACKAGES = [
  {
    title: 'Meraki Premium Spa Day',
    price: '$75',
    tagline: 'Ideal como obsequio o renovación semanal',
    desc: 'Combina el calor relajante de las piedras volcánicas meridionales con una hidratación facial ultrasónica de colágeno.',
    features: [
      'Masaje con Piedras Volcánicas (60 min)',
      'Hidratación Facial con Ultrasonido (30 min)',
      'Infusión floral botánica orgánica de cortesía',
      'Acceso exclusivo a cabina individual VIP'
    ],
    badge: 'Más Solicitado 🌸',
    accentColor: '#c5a880',
    popular: true,
    treatmentId: 'corp-masaje' // open booking and focus on masaje
  },
  {
    title: 'Soprano Titanium Pass',
    price: '$550',
    tagline: 'Garantía de eliminación total',
    desc: 'Pase dorado de 6 sesiones para depilación láser de Cuerpo Completo (Full Body). Cuida tu presupuesto y asegura tu suavidad.',
    features: [
      '6 sesiones de cuerpo completo (60 min c/u)',
      'Soprano Titanium original certificado',
      'Atención preferente en horarios pico',
      'Acompañamiento por especialista exclusivo'
    ],
    badge: 'Sesiones Láser ⚡',
    accentColor: '#dfbd77',
    popular: false,
    treatmentId: 'laser-full'
  },
  {
    title: 'Novias & Eventos VIP',
    price: '$120',
    tagline: 'Luminosidad suprema e instantánea',
    desc: 'El ritual de belleza definitivo para lucir una piel con brillo de porcelana, tensa y rejuvenecida de inmediato.',
    features: [
      'Plasma Rico en Plaquetas PRP (60 min)',
      'Dermapen con Vitaminas y Colágeno (30 min)',
      'Pedicura Spa Rejuvenecedora con Baño de Sales',
      'Kapping de gel semiperfecto para manos'
    ],
    badge: 'Gran Gala 🌸',
    accentColor: '#c5a880',
    popular: false,
    treatmentId: 'facial-plasma'
  }
];

export default function PackagesSection({ onOpenBooking }: PackagesSectionProps) {
  return (
    <section 
      className="relative py-28 md:py-36 px-4 md:px-8 bg-[#020405] overflow-hidden border-t border-neutral-950" 
      id="paquetes"
    >
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_right_bottom,rgba(197,168,128,0.015)_0%,transparent_60%)]" />
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-900/10 to-transparent pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <div className="flex items-center gap-2.5 justify-center">
            <Gift className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-bold">
              Experiencias Fusionadas
            </span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
            Nuestros Paquetes
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light block mt-1">
              & Rituales Combinados
            </span>
          </h2>
          <p className="text-xs text-neutral-450 leading-relaxed font-sans max-w-xs mx-auto font-light">
            Combos de estética y relajación meticulosamente agrupados para brindarte un ahorro stelar y resultados de vitalidad acumulativos.
          </p>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-2">
          {SPA_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className={`group relative p-6 sm:p-8 rounded-2xl border flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.85)] ${
                pkg.popular
                  ? 'border-[#c5a880]/40 bg-[#030607] shadow-xl md:scale-[1.03] z-10'
                  : 'border-neutral-900 bg-neutral-950/20'
              }`}
            >
              {/* Star Badge for popular package */}
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#c5a880] to-[#dfbd77] shadow-md shadow-[#c5a880]/15 flex items-center gap-1.5 z-20">
                  <Crown className="w-3 h-3 text-neutral-950 fill-neutral-950" />
                  <span className="font-mono text-[8px] uppercase tracking-widest font-extrabold text-neutral-950">
                    Recomendado VIP
                  </span>
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-1.5 text-center md:text-left">
                  <span className="font-mono text-[8px] uppercase tracking-widest text-[#c5a880] font-bold">
                    {pkg.badge}
                  </span>
                  
                  <h3 className="font-serif text-lg sm:text-xl text-white font-normal tracking-wide group-hover:text-[#c5a880] transition-colors leading-tight">
                    {pkg.title}
                  </h3>
                  
                  <p className="text-[10px] text-neutral-500 font-sans tracking-wide">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Big Price Badge */}
                <div className="py-4 border-y border-neutral-900/60 text-center flex flex-col items-center justify-center bg-[#020405]/40 rounded-xl relative">
                  <span className="font-serif text-3xl sm:text-4xl text-white font-normal">
                    {pkg.price}
                  </span>
                  <span className="text-[8.5px] font-mono uppercase tracking-widest text-neutral-500 mt-1">
                    Valor de Tratamiento Único
                  </span>
                </div>

                <p className="text-[11px] text-neutral-450 leading-relaxed font-sans font-light">
                  {pkg.desc}
                </p>

                {/* Features Checklist */}
                <div className="space-y-2.5 pt-2">
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#c5a880]/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 text-[#c5a880] stroke-[2.5]" />
                      </div>
                      <span className="text-[11px] text-neutral-300 font-sans font-light">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking trigger CTA */}
              <div className="pt-8">
                <button
                  onClick={() => onOpenBooking('book', pkg.treatmentId)}
                  className={`w-full py-3 px-5 rounded-xl font-mono text-[9px] uppercase tracking-[0.2em] font-extrabold flex items-center justify-center gap-1.5 transition-all duration-300 active:scale-[0.98] ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-[#c5a880] to-[#dfbd77] text-neutral-950 shadow-md shadow-[#c5a880]/10 cursor-pointer'
                      : 'bg-neutral-900 hover:bg-[#c5a880] hover:text-neutral-950 border border-neutral-850 hover:border-[#c5a880] text-neutral-300 cursor-pointer'
                  }`}
                >
                  Agendar Ritual Premium
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
