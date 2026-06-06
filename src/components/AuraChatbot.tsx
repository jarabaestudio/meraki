import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, MessageSquare, X, Send, Leaf, Flower, AlertCircle, Calendar, Award, Heart, MapPin } from 'lucide-react';

interface Message {
  role: 'user' | 'model';
  text: string;
}

interface AuraChatbotProps {
  onOpenBooking: (tab: 'book' | 'explore', treatmentId?: string) => void;
}

const QUICK_INQUIRIES = [
  { 
    label: 'Recomiéndame un facial', 
    text: 'Tengo curiosidad por sus tratamientos faciales, ¿cuál me recomendarías según mi tipo de piel y qué beneficios traen?',
    icon: Flower
  },
  { 
    label: '¿Qué es el Soprano Titanium?', 
    text: '¿En qué consiste la depilación Soprano Titanium, duele y cuántas sesiones se recomiendan?',
    icon: Award
  },
  { 
    label: 'Masaje de piedras volcánicas', 
    text: 'Háblame de su masaje relajante con piedras volcánicas de Meraki. ¿Qué se siente?',
    icon: Heart
  },
  { 
    label: 'Sede y formas de pago', 
    text: '¿Dónde están ubicados exactamente en Caracas, cuál es su horario y qué métodos de pago aceptan?',
    icon: MapPin
  }
];

export default function AuraChatbot({ onOpenBooking }: AuraChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: '¡Hola! Soy Aura, tu asesora virtual de estética y armonía en Meraki SPA. 🌿\n\n¿En qué puedo ayudarte hoy? Cuéntame sobre tus inquietudes de bienestar o hazme una consulta y te sugeriré el mejor tratamiento para ti.'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend: string) => {
    const prompt = textToSend.trim();
    if (!prompt) return;

    setInputValue('');
    const newMessages = [...messages, { role: 'user', text: prompt } as Message];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: prompt,
          history: messages.slice(1) // omit introductory message for history context if desired
        }),
      });

      if (!response.ok) {
        throw new Error('Response error');
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'model', text: data.text || 'Disculpa, no logré procesar tu solicitud adecuadamente. ¿Podrías repetirme?' }]);
    } catch (error) {
      console.error('Chatbot error:', error);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: '¡Hola! En estos momentos mi conexión inteligente está experimentando un ajuste. Sin embargo, nuestro equipo de recepción puede atenderte directamente por WhatsApp al +58 424-1601495 para cualquier duda, recomendación o para agendar de inmediato. ✨' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend(inputValue);
    }
  };

  return (
    <>
      {/* Floating Trigger Button (Balanced at bottom-left corner) */}
      <div className="fixed bottom-6 left-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          initial={{ opacity: 0, scale: 0.8, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex items-center justify-center p-3.5 rounded-full border border-neutral-800/80 bg-neutral-950/90 text-[#c5a880] cursor-pointer shadow-[0_4px_24px_rgba(0,0,0,0.85)] hover:border-[#c5a880]/30 transition-all group"
          aria-label="Hablar con Aura AI"
          id="btn-trigger-ai-bot"
        >
          {/* Subtle green active agent dot */}
          <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400/40 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>

          <Bot className="w-5.5 h-5.5 text-[#c5a880] group-hover:text-white transition-colors duration-300 stroke-[1.5]" />
          
          <span className="font-mono text-[9px] uppercase tracking-[0.25em] font-semibold text-white ml-2 hidden sm:inline-block pr-1">
            Consultora AI
          </span>
        </motion.button>
      </div>

      {/* Chat Window Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-24 left-4 sm:left-6 z-50 w-[92vw] sm:w-[410px] h-[550px] max-h-[75vh] flex flex-col bg-[#040708] border border-neutral-900/80 rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.95)] overflow-hidden"
            id="ai-chatbot-window"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-neutral-950 bg-neutral-950 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-8.5 h-8.5 rounded-full bg-gradient-to-r from-[#c5a880] to-[#dfbd77] flex items-center justify-center shadow-lg shadow-[#c5a880]/10">
                  <Bot className="w-4.5 h-4.5 text-neutral-950 stroke-[1.5]" />
                  <Leaf className="absolute -top-1 -right-1 w-3 h-3 text-[#dfbd77] animate-pulse" />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-white font-medium tracking-wide flex items-center gap-1.5">
                    Aura AI
                  </h4>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Asesora de Estética</span>
                  </div>
                </div>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-neutral-900 border border-neutral-800/65 text-neutral-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Warning / Instruction bar */}
            <div className="px-5 py-2 bg-neutral-950/40 border-b border-neutral-900/30 flex items-center gap-2">
              <AlertCircle className="w-3.5 h-3.5 text-[#c5a880]/80 shrink-0 stroke-[1.5]" />
              <p className="text-[10px] text-neutral-500 font-sans leading-none">
                Sugerencias inteligentes personalizadas para Caracas.
              </p>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar bg-[#020405]">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#c5a880] text-[#030607] font-medium rounded-tr-sm shadow-md'
                        : 'bg-neutral-900/60 border border-neutral-900 text-neutral-350 rounded-tl-sm whitespace-pre-wrap'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-neutral-900/60 border border-neutral-900 px-4 py-3 rounded-xl rounded-tl-sm flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c5a880] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick inquiries list - shown when messages are brief or to give ideas */}
            {messages.length < 5 && (
              <div className="px-4 py-2 border-t border-neutral-950/40 bg-[#020405]/50 flex flex-col gap-1.5 pb-3">
                <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest pl-1 mb-1">Preguntas Rápidas:</span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_INQUIRIES.map((inquiry, idx) => {
                    const Icon = inquiry.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSend(inquiry.text)}
                        className="px-3 py-2 rounded-xl bg-neutral-905 text-[10.5px] text-neutral-400 hover:text-white border border-neutral-900 hover:border-[#c5a880]/30 hover:bg-neutral-900 transition-all text-left cursor-pointer active:scale-98 flex items-center gap-2"
                      >
                        <Icon className="w-3.5 h-3.5 text-[#c5a880]/90 shrink-0 stroke-[1.5]" />
                        <span className="font-sans font-light leading-none">{inquiry.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Input Form */}
            <div className="p-4 border-t border-neutral-950 bg-neutral-950 flex items-center gap-2">
              <input
                type="text"
                placeholder="Escribe tu consulta facial, corporal o láser..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 bg-neutral-900 border border-neutral-850 focus:border-[#c5a880] rounded-xl px-4 py-3 text-xs text-white focus:outline-none transition-all placeholder:text-neutral-700 font-sans"
              />
              <button
                onClick={() => handleSend(inputValue)}
                disabled={!inputValue.trim() || isLoading}
                className="p-3 bg-[#c5a880] disabled:bg-neutral-900 text-neutral-950 disabled:text-neutral-700 rounded-xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            
            {/* Quick Direct Book Footer Bar inside drawer */}
            <div className="py-2.5 px-4 bg-[#c5a880]/5 border-t border-neutral-950 text-center flex items-center justify-center gap-1.5">
              <span className="text-[10px] font-sans text-neutral-400">¿Listo para programar?</span>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking('book');
                }}
                className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#c5a880] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
              >
                <Calendar className="w-3 h-3 stroke-[1.5]" />
                Reservar Cita
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
