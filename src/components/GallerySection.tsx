import React from 'react';
import { motion } from 'motion/react';
import { Compass, Image, Eye } from 'lucide-react';

const IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop',
    title: 'Cabinas de Masaje',
    desc: 'Espacio insonorizado con iluminación crepuscular y aromas relajantes.'
  },
  {
    src: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=600&auto=format&fit=crop',
    title: 'Piedras Volcánicas Meraki',
    desc: 'Piedras de basalto puro calentadas a temperatura exacta para termoterapia corporal.'
  },
  {
    src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop',
    title: 'Estética Cutánea',
    desc: 'Tratamientos faciales con sueros e hidratación de colágeno molecular.'
  },
  {
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop',
    title: 'Zona Zen & Consultas',
    desc: 'Área de bienvenida donde nuestras cosmetólogas analizan tu tipo de piel.'
  }
];

export default function GallerySection() {
  return (
    <section 
      className="relative py-28 md:py-36 px-4 md:px-8 bg-[#020405] overflow-hidden border-t border-neutral-950" 
      id="galeria"
    >
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_right_bottom,rgba(197,168,128,0.015)_0%,transparent_60%)]" />
      <div className="absolute left-[8%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-neutral-900/10 to-transparent pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative space-y-12">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2 text-center md:text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 justify-center md:justify-start">
              <Image className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-bold">
                Santuario de Calma
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal tracking-tight">
              Nuestras Instalaciones <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c5a880] via-[#dfbd77] to-[#c5a880] font-serif italic font-light">
                en Los Palos Grandes
              </span>
            </h2>
          </div>
          <p className="text-neutral-500 text-xs font-sans max-w-xs md:text-right font-light leading-relaxed">
            Un dechado de confort con aislación acústica máxima, camillas ergonómicas y aparatología Soprano Titanium instalada.
          </p>
        </div>

        {/* Bento/Grid Gallery Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
          {IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative h-80 rounded-2xl overflow-hidden border border-neutral-950/80 cursor-pointer shadow-lg bg-neutral-950/20"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              
              {/* Luxury gold gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-opacity duration-300" />

              <div className="absolute inset-x-0 bottom-0 p-5 space-y-2 flex flex-col justify-end">
                <span className="font-mono text-[8px] uppercase tracking-widest text-[#c5a880] bg-[#c5a880]/10 px-2 py-0.5 rounded w-max">
                  Meraki Sede
                </span>
                
                <h4 className="font-serif text-base text-white font-normal group-hover:text-[#c5a880] transition-colors leading-tight">
                  {img.title}
                </h4>
                
                <p className="text-[10px] text-neutral-450 leading-relaxed font-sans line-clamp-2 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 font-light">
                  {img.desc}
                </p>
              </div>

              {/* View eye element */}
              <div className="absolute top-4 right-4 p-2 rounded-full bg-black/60 border border-neutral-900 text-neutral-400 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300">
                <Eye className="w-3.5 h-3.5" />
              </div>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
