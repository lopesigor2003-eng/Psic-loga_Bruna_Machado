/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import {
  Phone,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  Clock,
  Accessibility,
  CheckCircle
} from 'lucide-react';
import { CONTACT_INFO } from '../types';

export default function ContactAndLocation() {
  const socialLinks = [
    {
      name: 'WhatsApp',
      value: CONTACT_INFO.phone,
      icon: <Phone className="w-5 h-5 text-rose-pastel" />,
      href: CONTACT_INFO.whatsappLink,
      ariaLabel: 'Abrir conversa no WhatsApp com Bruna Machado'
    },
    {
      name: 'Instagram',
      value: '@brunamachadopsicologa',
      icon: <Instagram className="w-5 h-5 text-rose-pastel" />,
      href: CONTACT_INFO.instagram,
      ariaLabel: 'Visitar perfil do Instagram de Bruna Machado'
    },
    {
      name: 'Facebook',
      value: 'Bruna Machado Psicóloga',
      icon: <Facebook className="w-5 h-5 text-rose-pastel" />,
      href: CONTACT_INFO.facebook,
      ariaLabel: 'Visitar página do Facebook de Bruna Machado'
    },
    {
      name: 'E-mail',
      value: CONTACT_INFO.email,
      icon: <Mail className="w-5 h-5 text-rose-pastel" />,
      href: `mailto:${CONTACT_INFO.email}`,
      ariaLabel: 'Enviar e-mail para Bruna Machado'
    }
  ];

  return (
    <section
      id="contato"
      className="py-20 md:py-28 bg-white relative"
    >
      {/* Grid Lines */}
      <div className="absolute top-0 left-1/3 w-[1px] h-full bg-stone-800/5 pointer-events-none" />
      <div className="absolute top-0 left-2/3 w-[1px] h-full bg-stone-800/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs font-bold uppercase tracking-widest text-rose-pastel">
            Canais de Comunicação
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold text-charcoal-green tracking-tight mt-2">
            Contato e Localização
          </h2>
          <div className="w-16 h-[2px] bg-rose-pastel mx-auto mt-4 mb-6" />
          <p className="font-sans text-sm sm:text-base text-stone-600">
            Fique à vontade para entrar em contato, tirar suas dúvidas e agendar o seu atendimento. O espaço físico está pronto para te receber.
          </p>
        </div>

        {/* Contact and Map Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Informações de Contato */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-warm-cream border border-stone-800/10 rounded-none p-6 sm:p-8">
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal-green mb-6">
                Informações de Contato
              </h3>
              
              <ul className="space-y-6" role="list">
                {socialLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.ariaLabel}
                      className="flex items-center gap-4 p-3 rounded-none bg-white border border-stone-800/10 hover:border-rose-pastel transition-colors duration-300 group"
                    >
                      <div className="p-3 rounded-none bg-warm-cream border border-rose-pastel/15 group-hover:bg-rose-pastel/10 transition-colors shrink-0">
                        {link.icon}
                      </div>
                      <div className="overflow-hidden">
                        <span className="font-sans text-[9px] font-bold text-stone-600/60 uppercase tracking-widest block">
                          {link.name}
                        </span>
                        <span className="font-sans text-xs sm:text-sm font-bold uppercase text-charcoal-green group-hover:text-rose-pastel transition-colors duration-200 block truncate">
                          {link.value}
                        </span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-stone-800/10 space-y-4">
                <div className="flex items-start gap-3 text-charcoal-green/80">
                  <Clock className="w-5 h-5 text-rose-pastel shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-green">Horário de Atendimento</h4>
                    <p className="font-sans text-xs sm:text-sm text-stone-600 mt-0.5">{CONTACT_INFO.hours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-charcoal-green/80">
                  <MapPin className="w-5 h-5 text-rose-pastel shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-charcoal-green">Endereço Presencial</h4>
                    <p className="font-sans text-xs sm:text-sm text-stone-600 mt-0.5 leading-relaxed">{CONTACT_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Acessibilidade e Comodidades */}
            <div className="mt-8 pt-6 border-t border-stone-800/10 bg-sage-light border border-stone-800/5 rounded-none p-4">
              <h3 className="font-serif text-sm sm:text-base font-bold text-charcoal-green flex items-center gap-2 mb-3">
                <Accessibility className="w-5 h-5 text-rose-pastel" />
                <span>Acessibilidade e Comodidades</span>
              </h3>
              <ul className="space-y-2.5" role="list">
                {CONTACT_INFO.amenities.map((amenity, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-stone-600">
                    <CheckCircle className="w-4 h-4 text-rose-pastel mt-0.5 shrink-0" />
                    <span className="font-sans text-xs leading-relaxed">{amenity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Mapa Interativo Google Maps */}
          <div className="lg:col-span-7 h-[400px] lg:h-auto min-h-[350px] relative overflow-hidden rounded-none shadow-sm border border-stone-800/10">
            <iframe
              title="Mapa de localização do consultório Bruna Machado - Psicóloga de Mulheres, Prime Tower, Criciúma - SC"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.1118161559863!2d-49.36899269999999!3d-28.6786505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x952183f9d46da8fd%3A0xa62737b0886d3445!2sBruna%20Machado%20-%20Psic%C3%B3loga%20de%20Mulheres!5e0!3m2!1spt-BR!2sbr!4v1719419109000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>

      </div>
    </section>
  );
}
