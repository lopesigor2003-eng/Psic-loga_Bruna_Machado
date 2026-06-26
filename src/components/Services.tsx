/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { User, Heart, Sparkles, Calendar, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { SERVICES, DIFFERENTIALS, CONTACT_INFO } from '../types';

export default function Services() {
  // Map icons to render dynamically
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'User':
        return <User className="w-6 h-6 text-rose-deep" />;
      case 'Heart':
        return <Heart className="w-6 h-6 text-sage-pastel" />;
      default:
        return <Sparkles className="w-6 h-6 text-rose-deep" />;
    }
  };

  return (
    <section
      id="servicos"
      className="py-20 md:py-28 bg-gradient-to-b from-warm-cream to-white"
    >
      {/* Grid Accents */}
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-stone-800/5 pointer-events-none" />
      <div className="absolute top-0 left-2/3 w-[1px] h-full bg-stone-800/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-rose-pastel">
            Como Posso te Apoiar
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal-green tracking-tight mt-2">
            Nossos Serviços e Como Posso Te Ajudar
          </h2>
          <div className="w-16 h-[2px] bg-rose-pastel mx-auto mt-4 mb-6" />
          <p className="font-sans text-sm sm:text-base text-stone-600 leading-relaxed">
            Ofereço abordagens estruturadas com foco na saúde integrativa e no bem-estar psíquico, alinhando técnica refinada e profunda empatia humana.
          </p>
        </div>

        {/* Services Core Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white rounded-none p-6 sm:p-8 md:p-10 border border-stone-800/10 shadow-sm hover:border-rose-pastel/40 transition-colors duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Subtle design element */}
              <div className={`absolute top-0 left-0 w-1.5 h-full ${service.id === 'mulheres' ? 'bg-rose-pastel' : 'bg-stone-800'}`} />

              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-none border ${service.id === 'mulheres' ? 'bg-warm-cream border-rose-pastel/20' : 'bg-sage-light border-stone-800/5'}`}>
                    {getIcon(service.iconName)}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal-green">
                      {service.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-rose-pastel font-bold uppercase tracking-wider mt-1">
                      {service.subtitle}
                    </p>
                  </div>
                </div>

                <p className="font-sans text-sm text-stone-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                <h4 className="font-sans text-xs font-bold text-charcoal-green uppercase tracking-widest mb-4 flex items-center gap-2">
                  <span>Benefícios & Objetivos:</span>
                </h4>

                <ul className="space-y-3.5" role="list">
                  {service.benefits.map((benefit, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-3">
                      <div className={`p-0.5 rounded-none mt-1 shrink-0 border ${service.id === 'mulheres' ? 'bg-warm-cream text-rose-pastel border-rose-pastel/20' : 'bg-sage-light text-stone-600 border-stone-800/5'}`}>
                        <Check className="w-3.5 h-3.5 stroke-[3px]" />
                      </div>
                      <span className="font-sans text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-800/10 flex items-center justify-between">
                <span className="font-sans text-xs text-stone-600/70">Atendimento 100% online por videochamada</span>
                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Saber mais sobre ${service.title} via WhatsApp`}
                  className="inline-flex items-center gap-1.5 font-sans text-xs sm:text-sm font-bold uppercase tracking-widest text-charcoal-green hover:text-rose-pastel transition-colors duration-200 group-hover:translate-x-1 transition-transform"
                >
                  <span>Agendar {service.id === 'mulheres' ? 'Sessão' : 'Consulta'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Section: Why choose Bruna Machado */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-rose-pastel/20 rounded-none p-8 sm:p-10 md:p-12 mb-20 relative overflow-hidden"
        >
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="font-sans text-xs font-bold tracking-widest text-rose-pastel uppercase">
              Credibilidade e Cuidado
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal-green mt-1">
              Por que escolher este acompanhamento?
            </h3>
            <div className="w-12 h-[2px] bg-rose-pastel mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {DIFFERENTIALS.map((diff, index) => (
              <div key={index} className="bg-warm-cream border border-stone-800/10 p-5 rounded-none shadow-sm">
                <h4 className="font-serif text-base sm:text-lg font-semibold text-charcoal-green flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-none bg-rose-pastel shrink-0" />
                  <span>{diff.title}</span>
                </h4>
                <p className="font-sans text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                  {diff.description}
                </p>
              </div>
            ))}
          </div>

          {/* Core Quote Box */}
          <div className="mt-12 text-center pt-8 border-t border-stone-800/10">
            <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl italic text-charcoal-green font-medium">
              "Aqui, você não é apenas ouvida. Você é cuidada."
            </blockquote>
          </div>
        </motion.article>

        {/* Section: How Therapy Works */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-stone-800/10 rounded-none p-8 sm:p-10 md:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5">
              <span className="font-sans text-xs font-bold uppercase tracking-widest text-rose-pastel">
                Praticidade e Segurança
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal-green mt-1">
                Como Funciona a Terapia?
              </h3>
              <div className="w-12 h-[2px] bg-rose-pastel mt-3 mb-6" />
              <p className="font-sans text-sm sm:text-base text-stone-600 leading-relaxed mb-6">
                O processo terapêutico é focado na sua conveniência e conforto, sem abrir mão de um espaço com total segurança da informação e sigilo ético.
              </p>
              
              <div className="hidden lg:block">
                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-800 hover:bg-rose-pastel text-white px-6 py-4 rounded-none font-sans text-xs font-bold uppercase tracking-widest transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-4 sm:gap-6">
                  <div className="bg-sage-light text-stone-800 w-10 h-10 sm:w-12 sm:h-12 rounded-none flex items-center justify-center font-serif text-lg font-bold shrink-0 border border-stone-800/5">
                    1
                  </div>
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-semibold text-charcoal-green">Sessões Online por Videoconferência</h4>
                    <p className="font-sans text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                      Atendimento inteiramente online através de plataformas criptografadas e seguras (Google Meet, Zoom), garantindo privacidade absoluta no conforto da sua casa ou escritório.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 sm:gap-6">
                  <div className="bg-sage-light text-stone-800 w-10 h-10 sm:w-12 sm:h-12 rounded-none flex items-center justify-center font-serif text-lg font-bold shrink-0 border border-stone-800/5">
                    2
                  </div>
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-semibold text-charcoal-green">Atendimento Individual ou de Casal</h4>
                    <p className="font-sans text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                      Roteiros terapêuticos flexíveis e personalizados para tratar queixas individuais focadas no universo feminino ou mediação focada para relacionamentos afetivos.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 sm:gap-6">
                  <div className="bg-sage-light text-stone-800 w-10 h-10 sm:w-12 sm:h-12 rounded-none flex items-center justify-center font-serif text-lg font-bold shrink-0 border border-stone-800/5">
                    3
                  </div>
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-semibold text-charcoal-green">Processo Terapêutico Estruturado</h4>
                    <p className="font-sans text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                      Uso de materiais de apoio cognitivo, acompanhamento ativo inter-consultas e direcionamento prático focado em resolver problemas concretos de forma duradoura.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 sm:gap-6">
                  <div className="bg-sage-light text-stone-800 w-10 h-10 sm:w-12 sm:h-12 rounded-none flex items-center justify-center font-serif text-lg font-bold shrink-0 border border-stone-800/5">
                    4
                  </div>
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-semibold text-charcoal-green">Informações completas via WhatsApp</h4>
                    <p className="font-sans text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                      Tire todas as suas dúvidas sobre dias, horários disponíveis e valores das consultas clicando no botão para conversar comigo diretamente pelo WhatsApp de forma ágil e prática.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 block lg:hidden text-center">
                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-stone-800 hover:bg-rose-pastel text-white px-8 py-4 rounded-none font-sans text-xs font-bold uppercase tracking-widest w-full justify-center shadow-md"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Dúvidas e Agendamento no WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        </motion.article>

      </div>
    </section>
  );
}
