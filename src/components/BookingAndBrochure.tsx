import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, FileText, Check, AlertCircle, X, Compass, ChevronRight, MessageSquare, MapPin } from 'lucide-react';

interface BookingAndBrochureProps {
  onClose: () => void;
  initialTab?: 'book' | 'explore';
  preselectedTreatmentId?: string;
}

const TREATMENTS = [
  {
    category: 'Depilación Láser',
    badge: 'Soprano Titanium',
    items: [
      { id: 'laser-full', name: 'Cuerpo Completo (Full Body)', duration: '60 min', price: '$120 / sesión', desc: 'Depilación láser de diodo número 1 del mundo. Prácticamente indolora, rápida y efectiva en todo tipo de pieles.' },
      { id: 'laser-bozo', name: 'Zonas Rostro (Bozo/Frente)', duration: '15 min', price: '$20 / sesión', desc: 'Tratamiento delicado y preciso para mantener un cutis impecable sin irritación.' },
      { id: 'laser-axilas', name: 'Axilas & Cavado (Bikini)', duration: '30 min', price: '$45 / sesión', desc: 'Zonas de alta sensibilidad tratadas con tecnología alemana de frío extremo.' }
    ]
  },
  {
    category: 'Faciales y Estética',
    badge: 'Luminosidad & Antiedad',
    items: [
      { id: 'facial-profundo', name: 'Limpieza Facial Profunda con Hidratación', duration: '90 min', price: '$40', desc: 'Extracción ultrasónica profunda de impurezas, peeling suave de diamantes y mascarilla hidratante de colágeno.' },
      { id: 'facial-plasma', name: 'Plasma Rico en Plaquetas (PRP)', duration: '60 min', price: '$65', desc: 'Bioestimulación celular autóloga para rejuvenecer, tensar e iluminar la piel del rostro y cuello.' },
      { id: 'facial-micro', name: 'Microneedling con Dermapen + Vitaminas', duration: '50 min', price: '$55', desc: 'Inducción de colágeno que minimiza poros, marcas de acné y líneas de expresión finas.' }
    ]
  },
  {
    category: 'Corporales & Bienestar',
    badge: 'Moldeado & Detox',
    items: [
      { id: 'corp-masaje', name: 'Masaje Relajante con Piedras Volcánicas de Meraki', duration: '60 min', price: '$45', desc: 'Terapia holística reconfortante con aceites esenciales templados y piedras de basalto calientes.' },
      { id: 'corp-fisioterapia', name: 'Sesión de Fisioterapia & Rehabilitación', duration: '50 min', price: '$35', desc: 'Dirigido por especialistas colegiados para dolor muscular, corrección postural y recuperación de movilidad.' },
      { id: 'corp-madero', name: 'Maderoterapia + Drenaje Linfático', duration: '45 min', price: '$30', desc: 'Masaje manual energético con rodillos de madera noble para reducir celulitis y tonificar contornos.' }
    ]
  },
  {
    category: 'Manos y Pies',
    badge: 'Spa Nails Care',
    items: [
      { id: 'nail-spa', name: 'Pedicura Spa Rejuvenecedora con Mascarilla', duration: '60 min', price: '$25', desc: 'Baño de sales marinas, exfoliación orgánica, cuidado premium de cutículas, esmaltado y masaje reflexológico.' },
      { id: 'nail-gel', name: 'Manicura de Gel Semiperfecto (Kapping)', duration: '45 min', price: '$20', desc: 'Fortalecimiento de uña natural con base de goma protectora y esmalte de alta durabilidad.' }
    ]
  }
];

export default function BookingAndBrochure({ onClose, initialTab = 'explore', preselectedTreatmentId }: BookingAndBrochureProps) {
  const [activeTab, setActiveTab] = useState<'book' | 'explore'>(initialTab);
  const [selectedCategory, setSelectedCategory] = useState(0);
  
  // Booking Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatmentId: preselectedTreatmentId || 'laser-full',
    date: '',
    time: '10:00 AM',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const flatTreatments = TREATMENTS.flatMap(cat => cat.items);
  const currentSelectedTreatment = flatTreatments.find(item => item.id === formData.treatmentId) || flatTreatments[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const selectTreatmentDirectly = (treatmentId: string) => {
    setFormData(prev => ({ ...prev, treatmentId }));
    setActiveTab('book');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.date) {
      alert('Por favor completa los campos requeridos (Nombre y Fecha)');
      return;
    }

    setIsSubmitting(true);

    // Formulate WhatsApp message URL
    const WHATSAPP_PHONE = '584241601495'; // real number
    const bookingMessage = `✨ *NUEVA RESERVA - MERAKI SPA* ✨\n\n` +
      `👤 *Cliente:* ${formData.name}\n` +
      `📞 *Contacto:* ${formData.phone || 'No especificado'}\n` +
      `💆‍♀️ *Tratamiento:* ${currentSelectedTreatment.name}\n` +
      `📅 *Fecha:* ${formData.date}\n` +
      `⏰ *Hora:* ${formData.time}\n` +
      (formData.notes ? `📝 *Detalles:* ${formData.notes}\n` : '') +
      `📍 *Sede:* CC El Parque, Los Palos Grandes, Caracas\n\n` +
      `-- _Enviado desde el portal web Meraki. Por favor confirme disponibilidad._`;

    const encodedMessage = encodeURIComponent(bookingMessage);
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      // Wait briefly, then open WhatsApp in a safe manner
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/95 backdrop-blur-lg"
      id="modal-overlay"
    >
      <motion.div
        initial={{ scale: 0.97, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.97, y: 20, opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 180 }}
        className="w-full max-w-4xl max-h-[88vh] overflow-hidden rounded-2xl border border-neutral-900/60 bg-[#040708] shadow-[0_30px_70px_rgba(0,0,0,0.95)] flex flex-col relative"
        id="modal-card"
      >
        {/* Modal Header */}
        <div className="relative px-6 py-6 md:px-8 border-b border-neutral-900 bg-[#040708]/95 backdrop-blur-md sticky top-0 z-30 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-pulse"></span>
            <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#c5a880] font-semibold">
              Sede Los Palos Grandes
            </span>
          </div>
          
          {/* Tabs */}
          <div className="flex border border-neutral-900 rounded-full p-1 bg-neutral-950/60 mr-12 sm:mr-14">
            <button
              onClick={() => setActiveTab('explore')}
              className={`px-5 py-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === 'explore'
                  ? 'bg-neutral-900 text-white shadow-[0_2px_12px_rgba(0,0,0,0.6)] border border-neutral-800/40'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              Catálogo
            </button>
            <button
              onClick={() => setActiveTab('book')}
              className={`px-5 py-1.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === 'book'
                  ? 'bg-[#c5a880] text-neutral-950 shadow-[0_3px_12px_rgba(197,168,128,0.25)] font-extrabold'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              Agendar Cita
            </button>
          </div>

          {/* Close button absolutely positioned - zero collision guarantee */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 sm:top-6 sm:right-6 p-2 rounded-full bg-neutral-950 border border-neutral-900 hover:border-[#c5a880] text-neutral-400 hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-xl"
            id="close-modal-btn"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
 
        {/* Modal Content - Scrollable with elegant scroll bar */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
          <AnimatePresence mode="wait">
            {activeTab === 'explore' ? (
              <motion.div
                key="catalog"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="space-y-8"
              >
                <div className="text-center max-w-lg mx-auto space-y-2 pb-2">
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-normal tracking-wide">Servicios & Tratamientos</h3>
                  <div className="w-12 h-[1px] bg-[#c5a880]/40 mx-auto my-3"></div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans max-w-md mx-auto">
                    Aparatología alemana premium y el cuidado meticuloso de especialistas certificados para potenciar tu vitalidad y belleza natural.
                  </p>
                </div>
 
                {/* Categories Tabs */}
                <div className="flex flex-wrap justify-center gap-1.5 pb-2">
                  {TREATMENTS.map((category, idx) => (
                    <button
                      key={category.category}
                      onClick={() => setSelectedCategory(idx)}
                      className={`px-4 py-2 rounded-lg text-[9px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 border cursor-pointer ${
                        selectedCategory === idx
                          ? 'border-[#c5a880]/30 bg-[#c5a880]/5 text-[#c5a880]'
                          : 'border-transparent bg-transparent text-neutral-500 hover:text-neutral-300'
                      }`}
                    >
                      {category.category}
                    </button>
                  ))}
                </div>
 
                {/* Service Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                  {TREATMENTS[selectedCategory].items.map((item) => (
                    <div
                      key={item.id}
                      className="group p-6 rounded-xl border border-neutral-900/60 bg-neutral-950/35 hover:border-neutral-800/80 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <h4 className="font-serif text-base text-neutral-200 group-hover:text-[#c5a880] transition-colors leading-snug">
                            {item.name}
                          </h4>
                          <span className="shrink-0 font-mono text-[10px] font-bold text-[#c5a880] px-2.5 py-1 rounded bg-[#c5a880]/5 border border-[#c5a880]/10 tracking-widest whitespace-nowrap">
                            {item.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-neutral-400 font-sans leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between pt-5 mt-5 border-t border-neutral-900/40">
                        <span className="font-mono text-[9px] text-neutral-500 flex items-center gap-2 uppercase tracking-wider">
                          <Clock className="w-3.5 h-3.5 text-[#c5a880]/60 stroke-[1.5]" />
                          {item.duration}
                        </span>
                        
                        <button
                          onClick={() => selectTreatmentDirectly(item.id)}
                          className="text-[9px] uppercase tracking-widest font-extrabold bg-neutral-900 hover:bg-[#c5a880] hover:text-neutral-950 border border-neutral-800 hover:border-[#c5a880] text-[#c5a880] px-3.5 py-2.5 rounded-lg flex items-center gap-1.5 transition-all duration-300 cursor-pointer"
                        >
                          Reservar
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
 
                <div className="pt-8 border-t border-neutral-900/40 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-neutral-500 font-mono uppercase tracking-wider">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                    CC El Parque, Los Palos Grandes, Caracas, Venezuela
                  </span>
                  <a
                    href="https://instagram.com/merakispa_vy"
                    target="_blank"
                    rel="noreferrer"
                    className="text-neutral-500 hover:text-[#c5a880] transition-all duration-300 decoration-dotted underline"
                  >
                    @merakispa_vy
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="booking-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="max-w-xl mx-auto space-y-8"
              >
                <div className="text-center space-y-2 pb-2">
                  <h3 className="font-serif text-2xl md:text-3xl text-white font-normal tracking-wide">Agenda Tu Cita</h3>
                  <div className="w-12 h-[1px] bg-[#c5a880]/40 mx-auto my-3"></div>
                  <p className="text-xs text-neutral-400 font-sans max-w-sm mx-auto leading-relaxed">
                    Selecciona el tratamiento. Al enviar, abrirás una conversación instantánea en nuestro canal corporativo de WhatsApp.
                  </p>
                </div>
 
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                      Nombre Completo <span className="text-[#c5a880]">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Ej. Valentina Mendoza"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-[#030607]/60 border border-neutral-900 hover:border-neutral-800 focus:border-[#c5a880] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all duration-300 placeholder:text-neutral-700"
                    />
                  </div>
 
                  {/* Phone & Treatment Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <MessageSquare className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                        Teléfono de Contacto
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Ej. +58 424 1234567"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full bg-[#030607]/60 border border-neutral-900 hover:border-neutral-800 focus:border-[#c5a880] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all duration-300 placeholder:text-neutral-700"
                      />
                    </div>
 
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Compass className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                        Tratamiento <span className="text-[#c5a880]">*</span>
                      </label>
                      <select
                        name="treatmentId"
                        value={formData.treatmentId}
                        onChange={handleInputChange}
                        className="w-full bg-[#030607]/60 border border-neutral-900 hover:border-neutral-800 focus:border-[#c5a880] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all duration-300 cursor-pointer"
                      >
                        {TREATMENTS.map(cat => (
                          <optgroup key={cat.category} label={cat.category} className="bg-neutral-950 text-neutral-500">
                            {cat.items.map(item => (
                              <option key={item.id} value={item.id} className="text-white">
                                {item.name} ({item.price})
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>
 
                  {/* Date and Time selectors */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                        Fecha de Preferencia <span className="text-[#c5a880]">*</span>
                      </label>
                      <input
                        type="date"
                        name="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full bg-[#030607]/60 border border-neutral-900 hover:border-neutral-800 focus:border-[#c5a880] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all duration-300 cursor-pointer text-neutral-300"
                      />
                    </div>
 
                    <div className="space-y-2">
                      <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                        Horario de Preferencia
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        className="w-full bg-[#030607]/60 border border-neutral-900 hover:border-neutral-800 focus:border-[#c5a880] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all duration-300 cursor-pointer"
                      >
                        <option value="09:00 AM">09:00 AM (Mañana)</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM (Mediodía)</option>
                        <option value="01:00 PM">01:00 PM (Tarde)</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="05:00 PM">05:00 PM (Cierre)</option>
                      </select>
                    </div>
                  </div>
 
                  {/* Comments */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em] flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#c5a880] stroke-[1.5]" />
                      Detalles Adicionales
                    </label>
                    <textarea
                      name="notes"
                      rows={2}
                      placeholder="Ej. Patología, piel sensible, especificaciones..."
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="w-full bg-[#030607]/60 border border-neutral-900 hover:border-neutral-800 focus:border-[#c5a880] rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none transition-all duration-300 resize-none placeholder:text-neutral-700 h-16"
                    />
                  </div>
 
                  {/* Summary Box */}
                  <div className="p-4 rounded-xl border border-neutral-900/60 bg-[#020405]/80 space-y-1.5 flex items-start gap-3">
                    <AlertCircle className="w-4.5 h-4.5 text-[#c5a880] shrink-0 mt-0.5 stroke-[1.5]" />
                    <div className="space-y-0.5">
                      <h5 className="text-[9px] font-bold text-neutral-300 uppercase tracking-widest font-mono">Resumen de Preferencia:</h5>
                      <p className="text-neutral-400 text-[11px] font-sans leading-relaxed">
                        Has elegido <strong className="text-white font-medium">{currentSelectedTreatment.name}</strong> para el día <strong className="text-white font-medium">{formData.date || '---'}</strong> a las <strong className="text-white font-medium">{formData.time}</strong>.
                      </p>
                    </div>
                  </div>
 
                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl font-bold uppercase tracking-[0.25em] text-[10px] text-neutral-950 bg-gradient-to-r from-[#c5a880] to-[#dfbd77] hover:from-[#dfbd77] hover:to-[#c5a880] shadow-xl shadow-[#c5a880]/10 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-neutral-950 border-t-transparent animate-spin"></span>
                        Procesando...
                      </>
                    ) : (
                      <>
                        <Check className="w-4 h-4 text-neutral-950" />
                        Agendar vía WhatsApp
                      </>
                    )}
                  </button>
 
                  {showSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 text-center rounded-xl bg-emerald-950/20 border border-emerald-900/30 text-emerald-400 font-mono text-[9px] uppercase tracking-widest"
                    >
                      Redireccionando al chat de atención...
                    </motion.div>
                  )}
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
