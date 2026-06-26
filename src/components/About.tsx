/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { BookOpen, Compass, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section
      id="sobre"
      className="py-20 md:py-28 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Side (Secondary Image - Consulting Space / Ambience) */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-sm lg:max-w-full"
            >
              {/* Back shadows/decorators */}
              <div className="absolute top-6 -left-6 w-full h-full bg-warm-cream -z-10 border border-stone-800/10 rounded-none" />

              <div className="relative overflow-hidden rounded-none bg-white shadow-lg border border-stone-800/10">
                <img
                  src="https://lh3.googleusercontent.com/gps-cs-s/APNQkAEdOMuQC-4heW-lgmI-GMYb-drXX4SX7fL8Z_sk80uuVnddElV_z-Dp62YKVOvPtHmTNQ75ISSo19nziQs6HJiBhaCW3I6RWKbNfd9t3KvfEuhpPF1S8gwmmMTxPmQXpJwBvt3u1Q=w600-h900-k-no"
                  alt="Consultório da psicóloga Bruna Machado em Criciúma, promovendo um ambiente de bem-estar e tranquilidade"
                  className="w-full h-auto object-cover max-h-[480px] hover:scale-102 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute bottom-4 right-4 bg-stone-800 text-white px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-widest border border-white/10">
                  Consultório Presencial
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content Side */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-rose-pastel">
                Quem Sou Eu
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal-green tracking-tight mt-2">
                Sobre Bruna Machado
              </h2>
              <div className="w-16 h-[2px] bg-rose-pastel mt-4 mb-8" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6 text-charcoal-green/95"
            >
              <p className="font-sans text-base sm:text-lg leading-relaxed font-medium">
                Psicóloga clínica... minha missão é ajudar mulheres a escrever uma nova história para suas vidas!
              </p>
              
              <p className="font-sans text-sm sm:text-base leading-relaxed text-stone-600">
                Sou a <strong>Bruna Machado</strong>, psicóloga clínica há <strong>mais de 10 anos</strong>, com formação especializada em <strong>Terapia Cognitivo-Comportamental (TCC)</strong> e <strong>Terapia do Esquema</strong>. Atendo exclusivamente mulheres e casais, oferecendo um espaço seguro, ético e acolhedor, focado em promover mudanças reais, conscientes e duradouras.
              </p>

              <p className="font-sans text-sm sm:text-base leading-relaxed text-stone-600">
                Minha atuação profissional une rigor técnico científico, escuta ativa empática e um direcionamento prático. Meu objetivo é ajudar você a compreender as raízes de suas emoções, desconstruir padrões limitantes (esquemas) e transformar de forma profunda a sua história e seus relacionamentos.
              </p>
            </motion.div>

            {/* Structured details cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-stone-800/10"
            >
              <div className="flex items-start gap-3">
                <div className="bg-sage-light p-2.5 rounded-none text-rose-pastel mt-1 shrink-0 border border-stone-800/5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-green">Formação Especializada</h4>
                  <p className="font-sans text-xs text-stone-600 mt-1">Terapia Cognitiva e Terapia do Esquema</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-sage-light p-2.5 rounded-none text-rose-pastel mt-1 shrink-0 border border-stone-800/5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-green">Foco no Desenvolvimento</h4>
                  <p className="font-sans text-xs text-stone-600 mt-1">Autoestima, autocompaixão e maturidade</p>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
