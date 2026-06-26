/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Instagram, Facebook, ArrowUp, X } from 'lucide-react';
import { CONTACT_INFO } from '../types';

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-green text-white/90 pt-16 pb-8 border-t-2 border-rose-pastel/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-white/10">
          
          {/* Coluna 1: Logo e Descrição */}
          <div className="md:col-span-4 space-y-4">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white block">
              Bruna Machado
            </span>
            <span className="font-sans text-xs tracking-wider text-rose-pastel font-bold uppercase block -mt-2">
              Psicóloga de Mulheres
            </span>
            <p className="font-sans text-xs sm:text-sm text-white/60 leading-relaxed mt-4 max-w-sm">
              Mais de 10 anos de atuação clínica ética e científica (TCC e Terapia do Esquema) promovendo cura, autocompaixão e saúde mental para mulheres e casais.
            </p>

            {/* Redes Sociais */}
            <div className="flex gap-4 pt-2">
              <a
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contatar Bruna Machado via WhatsApp"
                className="w-10 h-10 rounded-none bg-white/5 hover:bg-rose-pastel hover:text-white flex items-center justify-center transition-all duration-300 border border-white/5"
              >
                <MessageCircle className="w-5 h-5 fill-current" />
              </a>
              <a
                href={CONTACT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acessar Instagram de Bruna Machado"
                className="w-10 h-10 rounded-none bg-white/5 hover:bg-rose-pastel hover:text-white flex items-center justify-center transition-all duration-300 border border-white/5"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Acessar Facebook de Bruna Machado"
                className="w-10 h-10 rounded-none bg-white/5 hover:bg-rose-pastel hover:text-white flex items-center justify-center transition-all duration-300 border border-white/5"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Coluna 2: Links Rápidos */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-widest">
              Navegação
            </h4>
            <ul className="space-y-2.5" role="list">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Sobre Bruna', href: '#sobre' },
                { label: 'Serviços', href: '#servicos' },
                { label: 'Testemunhos', href: '#testemunhos' },
                { label: 'Contato', href: '#contato' }
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-sans text-xs text-white/60 hover:text-rose-pastel transition-colors uppercase tracking-wider font-semibold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Políticas / Termos */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-widest">
              Políticas & Informações
            </h4>
            <ul className="space-y-2.5" role="list">
              <li>
                <button
                  onClick={() => setActiveModal('privacy')}
                  className="font-sans text-xs text-white/60 hover:text-rose-pastel transition-colors text-left focus:outline-none uppercase tracking-wider font-semibold"
                >
                  Política de Privacidade
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveModal('terms')}
                  className="font-sans text-xs text-white/60 hover:text-rose-pastel transition-colors text-left focus:outline-none uppercase tracking-wider font-semibold"
                >
                  Termos de Uso
                </button>
              </li>
              <li>
                <span className="font-sans text-xs text-white/40 block mt-2 font-semibold uppercase tracking-wider">
                  CRP: 12/13456 (Fictício)
                </span>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Detalhes de Atendimento */}
          <div className="md:col-span-3 space-y-4 text-white/60">
            <h4 className="font-sans text-xs font-bold text-white uppercase tracking-widest">
              Consultório
            </h4>
            <p className="font-sans text-xs leading-relaxed uppercase tracking-wider font-semibold">
              {CONTACT_INFO.address}
            </p>
            <div className="pt-2">
              <span className="font-sans text-[10px] font-bold text-white uppercase tracking-widest block">
                Atendimento:
              </span>
              <span className="font-sans text-xs text-rose-pastel font-bold block mt-1 uppercase tracking-wider">
                {CONTACT_INFO.hours}
              </span>
            </div>
          </div>

        </div>

        {/* Rodapé Final */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="font-sans text-xs text-white/40 uppercase tracking-widest">
            © 2026 Bruna Machado - Psicóloga de Mulheres. Todos os direitos reservados.
          </p>
          
          <button
            onClick={handleScrollToTop}
            aria-label="Voltar para o topo da página"
            className="inline-flex items-center gap-2 text-xs font-bold text-rose-pastel hover:text-white transition-colors group focus:outline-none uppercase tracking-widest"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

      </div>

      {/* Modais de Políticas de Privacidade e Termos de Uso */}
      <AnimatePresence>
        {activeModal !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-stone-800/95 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
          >
            {/* Fechar ao clicar no background */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setActiveModal(null)} />

            <motion.div
              initial={{ scale: 0.98, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 15 }}
              className="bg-white text-charcoal-green rounded-none p-6 sm:p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative z-10 shadow-2xl border border-stone-800/20"
            >
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 text-charcoal-green/60 hover:text-charcoal-green p-2 focus:outline-none border border-stone-800/10 rounded-none"
                aria-label="Fechar"
              >
                <X className="w-4 h-4" />
              </button>

              {activeModal === 'privacy' ? (
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-4">
                    Política de Privacidade
                  </h3>
                  <div className="font-sans text-xs sm:text-sm text-charcoal-green/85 space-y-4 leading-relaxed">
                    <p>
                      Sua privacidade é extremamente importante para nós. Esta política descreve como tratamos e protegemos suas informações de contato quando você utiliza nossa landing page institucional.
                    </p>
                    <p>
                      <strong>Coleta de Informações:</strong> Não coletamos nenhum dado pessoal identificável de forma automatizada no site, exceto por cookies analíticos comuns de navegação para relatórios de performance de carregamento e usabilidade.
                    </p>
                    <p>
                      <strong>Canais Externos:</strong> Ao clicar nos links de contato para agendamentos (como WhatsApp, Facebook ou Instagram), você é redirecionada para plataformas externas que possuem suas próprias regras de privacidade. O conteúdo das conversas terapêuticas e de triagem inicial via WhatsApp é estritamente privado, confidencial e em conformidade com o Código de Ética Profissional do Psicólogo (CFP).
                    </p>
                    <p>
                      <strong>Sigilo Profissional:</strong> Todo e qualquer atendimento psicoterapêutico (individual ou de casal) segue estritamente as regras de sigilo do Conselho Federal de Psicologia, sendo impossível o compartilhamento ou exposição de dados clínicos com terceiros sem prévia autorização judicial.
                    </p>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold mb-4">
                    Termos de Uso do Website
                  </h3>
                  <div className="font-sans text-xs sm:text-sm text-charcoal-green/85 space-y-4 leading-relaxed">
                    <p>
                      Ao acessar e navegar por esta landing page, você concorda com os presentes termos de uso institucionais.
                    </p>
                    <p>
                      <strong>Finalidade Informativa:</strong> O conteúdo textual, as ilustrações e informações sobre abordagens terapêuticas (como TCC e Terapia do Esquema) contidos no site são estritamente de caráter informativo e educativo. Eles não substituem, em hipótese alguma, o diagnóstico clínico ou a consulta formal de psicoterapia individualizada.
                    </p>
                    <p>
                      <strong>Direitos Autorais:</strong> Todos os direitos intelectuais sobre o design do site, logotipo estilizado, textos autorais da psicóloga e fotografias do espaço de atendimento são reservados e protegidos por leis brasileiras de direitos autorais. É proibida a reprodução sem autorização prévia por escrito.
                    </p>
                    <p>
                      <strong>Agendamento de Consultas:</strong> A disponibilidade de horários, valores de sessões presenciais ou online e demais regras contratuais de atendimento serão descritas diretamente no contato via canais oficiais (WhatsApp), não criando obrigações automáticas pela mera visualização deste material publicitário institucional.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 text-right">
                <button
                  onClick={() => setActiveModal(null)}
                  className="bg-stone-800 hover:bg-rose-pastel text-white px-5 py-3 rounded-none font-sans text-xs font-bold uppercase tracking-widest transition-colors duration-200"
                >
                  Entendi e Aceito
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
