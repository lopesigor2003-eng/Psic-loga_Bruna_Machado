/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageCircle, ShieldCheck, Award } from 'lucide-react';
import { CONTACT_INFO } from '../types';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 md:py-32 flex items-center overflow-hidden bg-gradient-to-br from-warm-cream via-white to-sage-light/30"
    >
      {/* Structural Minimalist Grid Accents */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-stone-800/5 pointer-events-none" />
      <div className="absolute top-0 left-3/4 w-[1px] h-full bg-stone-800/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-sage-light text-stone-600 border border-stone-800/10 px-4 py-2 rounded-none text-xs font-bold uppercase tracking-widest self-center lg:self-start mb-6"
            >
              <ShieldCheck className="w-4 h-4 text-rose-pastel" />
              <span>Espaço Seguro, Acolhedor & Ético</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-semibold text-charcoal-green tracking-tight leading-[1.2]"
            >
              Bruna Machado - Psicóloga de Mulheres:{' '}
              <span className="text-rose-pastel italic font-medium block mt-2 sm:inline sm:mt-0">
                Um espaço seguro
              </span>{' '}
              para cuidar das emoções e transformar relações.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 font-sans text-sm sm:text-base md:text-lg text-stone-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              Psicoterapia Online para Mulheres e Casais | Acolhimento | Técnica com base científica.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <a
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Agendar consulta no WhatsApp com Bruna Machado"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-stone-800 hover:bg-rose-pastel text-white px-8 py-4 rounded-none font-sans text-xs font-bold uppercase tracking-widest shadow-md transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Agendar Sessão via WhatsApp</span>
              </a>

              <a
                href="#servicos"
                className="w-full sm:w-auto inline-flex items-center justify-center text-charcoal-green hover:text-rose-pastel font-sans text-xs font-bold uppercase tracking-widest px-6 py-4 transition-colors duration-200"
              >
                Conhecer Serviços
              </a>
            </motion.div>

            {/* Quick credentials / trusts */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12 pt-8 border-t border-stone-800/10 grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-start gap-2.5">
                <Award className="w-5 h-5 text-rose-pastel mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-green">Terapia Baseada em Evidências</h4>
                  <p className="font-sans text-[11px] text-stone-600">TCC e Terapia do Esquema</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-stone-600 mt-0.5 shrink-0" />
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-green">100% Confidencial</h4>
                  <p className="font-sans text-[11px] text-stone-600">Código de Ética do CFP</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Visual Content (Psychologist Portrait) */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-full"
            >
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-rose-pastel/40 pointer-events-none" />
              <div className="absolute top-4 -right-4 w-full h-full bg-sage-light -z-10 border border-stone-800/5" />
              
              <div className="relative overflow-hidden rounded-none bg-white shadow-xl border border-stone-800/10">
                <img
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAHDd9GjvznXBKww95VRG0KFUsVcAHSqQw9joppC6GG7Qm5cDN2wCF2Q1kXnveOrBfJ3hrYlqzJUYRKQwT4XdMVYhEfpPUjs9EkXXAXECgOJKsWr_07x4v-7x_dLhEL8vJrByFPDmg=w600-h900-k-no"
                  alt="Bruna Machado, Psicóloga Clínica especialista em psicoterapia de mulheres e casal"
                  className="w-full h-auto object-cover object-center max-h-[500px] lg:max-h-[600px] hover:scale-102 transition-transform duration-500"
                  loading="eager"
                  decoding="async"
                />
              </div>

              {/* Float Experience Card */}
              <div className="absolute bottom-6 left-6 bg-white/95 border-l-4 border-rose-pastel p-5 rounded-none shadow-xl max-w-[240px]">
                <p className="font-serif text-2xl font-bold text-charcoal-green">+10 anos</p>
                <p className="font-sans text-[11px] font-bold text-stone-600 uppercase tracking-widest mt-1">
                  de experiência clínica
                </p>
                <p className="font-sans text-xs text-stone-600 mt-2">
                  Ajudando mulheres a reconstruírem sua autoestima e relações.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
