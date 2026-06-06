import React from 'react';
import { motion } from 'motion/react';
import { Leaf, Quote, MessageCircle } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Valeria Mendoza',
    location: 'Chacao, Caracas',
    text: 'La depilación Soprano Titanium acá es simplemente de otro mundo. En mi tercera sesión ya vi resultados increíbles, y de verdad no duele absolutamente nada por el frío continuo del cabezal. La cabina es impecable, huele riquísimo y te relajas por completo.',
    treatment: 'Láser Cuerpo Completo',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'
  },
  {
    name: 'Carolina Perez',
    location: 'Altamira, Caracas',
    text: 'He probado limpiezas faciales en varios lugares de Caracas, pero el protocolo de Meraki con peeling ultrasónico y diamantes es espectacular. Te dejan la piel con una luminosidad hermosa, rellenita y sin marcas rojas de dolor. El trato es sumamente respetuoso.',
    treatment: 'Limpieza Facial Profunda',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
  },
  {
    name: 'Eduardo Blanco',
    location: 'La Castellana, Caracas',
    text: 'Asisto mensualmente para sesiones de fisioterapia por dolores en hombros y espalda. El especialista es un fisioterapeuta colegiado súper profesional que analiza mis posturas y bloqueos nerviosos. Salgo como nuevo. Recomiendo agendar con anticipación porque se llena rápido.',
    treatment: 'Fisioterapia & Masaje',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  }
];

export default function TestimonialsSection() {
  return (
    <section 
      className="relative py-28 md:py-36 px-4 md:px-8 bg-[#030607] overflow-hidden border-t border-neutral-950" 
      id="testimonios"
    >
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_left_bottom,rgba(197,168,128,0.024)_0%,transparent_60%)]" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-900/10 to-transparent pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative space-y-16">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <div className="flex items-center gap-2.5 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-bold">
              Testimonios de Clientes
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
            Opinión de Quienes
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light block mt-1">
              Confían en Nuestra Cabina
            </span>
          </h2>
          <p className="text-xs text-neutral-450 leading-relaxed font-sans max-w-xs mx-auto font-light">
            Nuestros clientes nos califican como la experiencia de bienestar más pulcra, impecable e indolora del este de Caracas.
          </p>
        </div>

        {/* Testimonial Cards Layout CSS Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="group p-6 rounded-2xl border border-neutral-900 bg-neutral-950/25 hover:border-neutral-800/85 hover:bg-neutral-950/60 transition-all duration-300 relative flex flex-col justify-between"
            >
              <Quote className="absolute top-5 right-5 w-6 h-6 text-[#c5a880]/10 group-hover:text-[#c5a880]/15 transition-colors" />

              <div className="space-y-4">
                {/* Estándar de Excelencia Certificado */}
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#c5a880] font-bold">
                    Experiencia Verificada
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[#c5a880]/30 shrink-0" />
                  <Leaf className="w-3 h-3 text-[#c5a880]/95 stroke-[1.5]" />
                </div>

                {/* Main feedback text */}
                <p className="text-[11.5px] sm:text-xs text-neutral-350 leading-relaxed font-sans font-light italic">
                  "{review.text}"
                </p>
              </div>

              {/* Patient bio */}
              <div className="flex items-center gap-3 pt-6 mt-6 border-t border-neutral-905">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#c5a880]/20"
                />
                
                <div className="space-y-0.5">
                  <h5 className="text-[11px] font-medium text-white tracking-wide font-sans">
                    {review.name}
                  </h5>
                  <div className="flex flex-wrap items-center gap-1 text-[8.5px] font-mono text-neutral-500 uppercase">
                    <span>{review.location}</span>
                    <span>•</span>
                    <span className="text-[#c5a880] font-semibold">{review.treatment}</span>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
