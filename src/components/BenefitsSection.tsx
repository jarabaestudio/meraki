import React from 'react';
import { motion } from 'motion/react';
import { Bot, MessageSquare, Check, Shield, Award, Clock, Calendar, VolumeX } from 'lucide-react';

const BENEFITS = [
  {
    icon: VolumeX,
    title: 'Estética Libre de Dolor',
    desc: 'Equipamiento Soprano Titanium original con enfriamiento ICE Plus continuo de cabezal frío. El láser más efectivo y cómodo de Caracas.'
  },
  {
    icon: Clock,
    title: 'Confirmaciones Automatizadas',
    desc: 'Recibe alertas automáticas vía WhatsApp 24 horas y 2 horas antes de tu cita. El no-show se reduce al mínimo para tu comodidad.'
  },
  {
    icon: Award,
    title: 'Estándar de Excelencia',
    desc: 'Nuestro protocolo dermocosmético garantiza la máxima pulcritud en cabina, toallas esterilizadas y aceites con extractos botánicos puros.'
  },
  {
    icon: Shield,
    title: 'Especialistas Colegiados',
    desc: 'Todos nuestros tratamientos son dirigidos por fisioterapeutas y cosmetólogas debidamente tituladas para cuidar tu salud cutánea.'
  }
];

export default function BenefitsSection() {
  return (
    <section 
      className="relative py-28 md:py-36 px-4 md:px-8 bg-[#030607] overflow-hidden border-t border-neutral-950" 
      id="beneficios"
    >
      {/* Background radial overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_left_top,rgba(197,168,128,0.02)_0%,transparent_60%)]" />
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-900/10 to-transparent pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative space-y-16">
        
        {/* Title */}
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <div className="flex items-center gap-2.5 justify-center">
            <span className="w-1 h-1 rounded-full bg-[#c5a880]" />
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-bold">
              La Experiencia Meraki
            </span>
            <span className="w-1 h-1 rounded-full bg-[#c5a880]" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
            ¿Por Qué Elegir
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light block mt-1">
              Meraki SPA Los Palos Grandes?
            </span>
          </h2>
          <p className="text-xs text-neutral-450 leading-relaxed font-sans max-w-md mx-auto font-light">
            Redefinimos la armonía de tu cuerpo con aparatología alemana premium y el calor de un trato estrictamente confidencial y personalizado.
          </p>
        </div>

        {/* Benefits Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS.map((benefit, idx) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-5% 0px' }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="group p-6 rounded-xl border border-neutral-900/40 bg-[#030607]/80 hover:border-neutral-800/60 hover:bg-neutral-950/40 transition-all duration-300 flex flex-col items-center text-center space-y-4 shadow-sm"
              >
                {/* Elegant icon badge */}
                <div className="w-11 h-11 rounded-full border border-neutral-905 bg-neutral-950 flex items-center justify-center text-[#c5a880] group-hover:text-white group-hover:border-[#c5a880]/30 transition-all duration-300">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-sm text-neutral-200 group-hover:text-[#c5a880] transition-colors font-medium tracking-wide">
                    {benefit.title}
                  </h4>
                  <p className="text-[11px] text-neutral-400 leading-relaxed font-sans font-light">
                    {benefit.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* High-end visual quote banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-6 md:p-8 rounded-2xl border border-neutral-900/70 bg-[#020405]/80 max-w-4xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 relative overflow-hidden"
        >
          {/* Subtle flare behind quote */}
          <div className="absolute right-0 bottom-0 w-24 h-24 bg-[#c5a880]/5 blur-2xl pointer-events-none rounded-full" />
          
          <div className="w-10 h-10 rounded-xl bg-[#c5a880]/10 flex items-center justify-center shrink-0 text-[#c5a880]">
            <Check className="w-5 h-5 stroke-[2]" />
          </div>

          <div className="space-y-2 text-center md:text-left">
            <h5 className="font-serif text-sm text-white font-medium tracking-wide uppercase font-mono text-[10px]">
              Protocolo de Bioseguridad Absoluta
            </h5>
            <p className="text-[11px] text-neutral-400 font-sans leading-relaxed max-w-2xl font-light">
              Todas nuestras camillas son higienizadas minuciosamente entre consultas de depilación Soprano o faciales con desinfectantes de nivel hospitalario. Tu bienestar y paz mental son nuestra máxima prioridad.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
