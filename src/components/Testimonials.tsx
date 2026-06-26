/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../types';

export default function Testimonials() {
  return (
    <section
      id="testemunhos"
      className="py-20 md:py-28 bg-gradient-to-br from-white via-warm-cream to-white relative overflow-hidden"
    >
      {/* Grid Accents */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-stone-800/5 pointer-events-none" />
      <div className="absolute top-0 left-3/4 w-[1px] h-full bg-stone-800/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-rose-pastel">
            Histórias de Transformação
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal-green tracking-tight mt-2">
            O que minhas clientes dizem
          </h2>
          <div className="w-16 h-[2px] bg-rose-pastel mx-auto mt-4 mb-6" />
          <p className="font-sans text-sm sm:text-base text-stone-600">
            A verdadeira comprovação ética e científica está nas conquistas diárias, na maturidade emocional e na leveza de quem decidiu investir na própria jornada de cura.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative bg-white border border-stone-800/10 p-6 sm:p-8 shadow-sm hover:border-rose-pastel/40 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Decorative top quote icon */}
              <div className="absolute top-6 right-6 text-rose-pastel/10">
                <Quote className="w-10 h-10 transform rotate-180" />
              </div>

              <div>
                {/* Stars rating */}
                <div className="flex gap-1 mb-5" aria-label={`Avaliação de ${testimonial.rating} estrelas`}>
                  {Array.from({ length: testimonial.rating }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-4 h-4 fill-rose-pastel text-rose-pastel"
                    />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="font-sans text-sm text-stone-600 leading-relaxed italic mb-8 relative z-10">
                  "{testimonial.quote}"
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-stone-800/10 mt-auto">
                <div className="w-12 h-12 rounded-none overflow-hidden border border-stone-800/10 shadow-sm bg-warm-cream shrink-0">
                  <img
                    src={testimonial.avatar}
                    alt={`Foto de perfil de ${testimonial.name}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div>
                  <cite className="font-serif text-sm font-bold text-charcoal-green not-italic block">
                    {testimonial.name}
                  </cite>
                  <span className="font-sans text-[10px] text-rose-pastel font-bold uppercase tracking-widest block mt-0.5">
                    Paciente de Psicoterapia
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Informative summary of satisfaction */}
        <div className="mt-12 text-center">
          <p className="font-sans text-xs text-stone-600/60 flex items-center justify-center gap-2">
            <span>Todas as avaliações acima são espontâneas e autorizadas em estrita conformidade com o código de conduta profissional.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
