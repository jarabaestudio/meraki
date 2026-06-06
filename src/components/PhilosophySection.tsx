import React from 'react';
import { motion } from 'motion/react';
import { Compass } from 'lucide-react';

export default function PhilosophySection() {
  return (
    <section 
      className="relative py-28 md:py-36 px-4 md:px-8 bg-[#030607] overflow-hidden border-t border-neutral-950" 
      id="filosofia"
    >
      {/* Background radial ambient light styling */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_left_bottom,rgba(197,168,128,0.03)_0%,transparent_60%)]" />
      
      <div className="w-full max-w-5xl mx-auto z-10 relative space-y-12">
        {/* Section subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2.5 justify-center md:justify-start"
        >
          <Compass className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-bold">
            Nuestra Filosofía
          </span>
        </motion.div>

        {/* Display main statement */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="md:col-span-8 space-y-6"
          >
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight font-medium tracking-tight">
              Crear un refugio de calma <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light">
                donde tu piel y espíritu
              </span> <br />
              recuperan su equilibrio absoluto.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="md:col-span-4 text-neutral-450 text-xs sm:text-sm leading-relaxed space-y-5 font-light"
          >
            <p>
              En Meraki SPA, entendemos el cuidado estético como un ritual de veneración individual. Combinamos el rigor de la tecnología de vanguardia alemana con la sofisticación holística que reconforta los sentidos.
            </p>
            <p className="border-l border-[#c5a880]/15 pl-4 py-1 italic text-neutral-300 font-serif">
              "No es solo recuperar la luminosidad de tu piel, es redescubrir el silencio y reconectar con tu esencia."
            </p>
            <p>
              Ubicados en Los Palos Grandes, nuestro espacio exclusivo se diseña para brindar un aislamiento sonoro y sensorial absoluto. Cada segundo de tu tratamiento es esculpido meticulosamente para tu sanación.
            </p>
          </motion.div>
        </div>

        {/* Highlight Stats / Details */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-neutral-900/60"
        >
          <div className="space-y-1">
            <span className="font-serif text-2xl md:text-3xl font-light text-white">Soprano®</span>
            <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">Tecnología Láser Oficial</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-2xl md:text-3xl font-light text-white">100%</span>
            <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">Pieles Atendidas con Éxito</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-2xl md:text-3xl font-light text-[#c5a880]">Premium</span>
            <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">Tratamiento Holístico</p>
          </div>
          <div className="space-y-1">
            <span className="font-serif text-2xl md:text-3xl font-light text-white font-mono">0</span>
            <p className="font-mono text-[9px] uppercase tracking-wider text-neutral-500 font-semibold">Dolor en Depilación</p>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical golden subtle marker */}
      <div className="absolute right-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#c5a880]/5 to-transparent pointer-events-none" />
    </section>
  );
}
