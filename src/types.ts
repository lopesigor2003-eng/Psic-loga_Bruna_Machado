/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  iconName: 'User' | 'Heart' | 'Sparkles' | 'Calendar';
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface OfficePhoto {
  url: string;
  alt: string;
}

export const SERVICES: Service[] = [
  {
    id: 'mulheres',
    title: 'Psicoterapia Online para Mulheres',
    subtitle: 'Um espaço seguro para cuidar das emoções e transformar relações',
    description: 'Atendimento psicoterapêutico especializado voltado para as dores e desafios do universo feminino. Utilizando bases científicas como a Terapia Cognitivo-Comportamental (TCC) e a Terapia do Esquema, ofereço um acompanhamento estruturado para o desenvolvimento de resiliência e maturidade emocional.',
    iconName: 'User',
    benefits: [
      'Desenvolver autoestima sólida e segurança emocional;',
      'Aprender a lidar melhor com ansiedade e emoções difíceis;',
      'Curar feridas do passado que impactam o presente;',
      'Melhorar seus relacionamentos e sua comunicação;',
      'Tomar decisões com mais clareza e equilíbrio;',
      'Construir uma vida mais leve, consciente e alinhada com quem você é.'
    ]
  },
  {
    id: 'casal',
    title: 'Terapia de Casal',
    subtitle: 'Relacionamentos também precisam de cuidado emocional',
    description: 'Voltada para casais que buscam reconectar-se, resolver conflitos crônicos ou superar momentos de crise. Com um direcionamento imparcial, ético e empático, trabalhamos no fortalecimento do vínculo conjugal e no desenvolvimento de uma comunicação construtiva.',
    iconName: 'Heart',
    benefits: [
      'Sente que a relação esfriou ou perdeu a conexão;',
      'Vive brigas frequentes ou dificuldades de diálogo;',
      'Está passando por crises, desconfiança ou traição;',
      'Deseja reconstruir o vínculo e fortalecer a relação.'
    ]
  }
];

export const DIFFERENTIALS = [
  {
    title: 'Mais de 10 anos de experiência',
    description: 'Atuação sólida em psicologia clínica, oferecendo suporte contínuo para centenas de histórias de transformação.'
  },
  {
    title: 'Abordagem científica comprovada',
    description: 'Tratamentos embasados na Terapia Cognitivo-Comportamental (TCC) e Terapia do Esquema.'
  },
  {
    title: 'Atendimento online focado',
    description: 'Sessões seguras por videoconferência com total sigilo e flexibilidade, de onde você estiver.'
  },
  {
    title: 'Escuta sem julgamentos',
    description: 'Um espaço inteiramente acolhedor, onde suas dores e vulnerabilidades são tratadas com o máximo respeito.'
  },
  {
    title: 'Compromisso ético',
    description: 'Atendimento personalizado com respeito estrito às normas do CFP e profundo acolhimento humano.'
  },
  {
    title: 'Processo estruturado',
    description: 'Foco em resultados práticos, ajudando você a reconhecer padrões e agir ativamente em direção ao bem-estar.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'suelen',
    name: 'Suelen Possamai',
    avatar: 'https://lh3.googleusercontent.com/a-/ALV-UjXcOXc96XIRftC36y9iwy6fo0VnOCjbXPgHZjafZiTR5nRKuI0=w36-h36-p-rp-mo-br100',
    rating: 5,
    quote: 'Minha experiência com a Bruna até aqui foi maravilhosa… e realmente é como ela fala: a sua mudança vai influenciar no comportamento do outro, de fato! Meu relacionamento melhorou muito, aprendi a me posicionar no momento certo, falar quando devo… e tudo isso refletiu também para chegar (próximo) da minha melhor versão! Sei que tem muito aprendizado pela frente, muito desenvolvimento, muitos traumas para serem curados! Mas sou extremamente grata por tudo que vivi até aqui! Quem tiver oportunidade de fazer, faça! Faça por você ♥️'
  },
  {
    id: 'thais',
    name: 'Thais Thomaz Dassi',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocIxng1O7-27TsSQiUiASh4o0E53YMx_e80QzBh6ZusUBkLwow=w96-h96-p-rp-mo-br100',
    rating: 5,
    quote: 'Excelente profissional…. A Bruna ela está me ajudando muito , já fais mais de 1 ano que estamos juntas e a cada consulta um novo recomeço … Só tenho a agradecer por ter ela na minha vida … Obrigada bru por fazer de mim uma pessoa melhor ❤️'
  },
  {
    id: 'marilsa',
    name: 'Marilsa Orlandina da Silva de Matos',
    avatar: 'https://lh3.googleusercontent.com/a/ACg8ocKJoqaJ4oUT-kE90thyOFz0jN7iDbvQROgyQf_M-Rz9hkWHsg=w96-h96-p-rp-mo-br100',
    rating: 5,
    quote: 'Qdo conheci a Bruna Machado eu estava me sentindo muito perdida auto confiança e autoestima muito baixa,pois carregava muitas crenças negativas ,mas com muito carinho paciência ela tem me ajudado Muito. Com a Bruna eu me sinto muito a vontade pois ela é muito atenciosa e muito humana e como cristã me passa muita segurança .Sem contar o acolhimento que ela tem sempre me recebe com um abraço caloroso e isso não tem preço. Eu acredito que vale muito a pena investir na terapia, pois estou investindo em mim e eu mereço estar bem e feliz. Sempre que converso com alguém e vejo que precisa de ajuda falo pra pessoa o qto a terapia tem me ajudado,eu super indico a Bruna Machado espero ter contribuído com essa palavra'
  }
];

export const OFFICE_PHOTOS: OfficePhoto[] = [
  {
    url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAEdOMuQC-4heW-lgmI-GMYb-drXX4SX7fL8Z_sk80uuVnddElV_z-Dp62YKVOvPtHmTNQ75ISSo19nziQs6HJiBhaCW3I6RWKbNfd9t3KvfEuhpPF1S8gwmmMTxPmQXpJwBvt3u1Q=w600-h900-k-no',
    alt: 'Sala de atendimento da psicóloga Bruna Machado, ambiente acolhedor com poltrona e decoração sutil'
  },
  {
    url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAEUi_rJCMOxK3GrYiNPp6GnzeeaBfRp_6B4ag1kXv06m-KfNL-bhkt146kktnZ9yXxCNZpqsZTSqFr_dG7aW9ICfMXY-RSszXqhdjwQSiszPK052reASk6eM_nPhB1IbwaMM4uK=w600-h900-k-no',
    alt: 'Detalhe decorativo do consultório que inspira paz, tranquilidade e profissionalismo'
  },
  {
    url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAFXivRGnLEE61kaizqng_PiiBX59QltK7IGQt1flZ-t2EUas7RraXVMMs-purnp3BxS5mlWpbZQ_N3ALoVIzUXJuN1WIhueA5CeizvfjWmYR_LasFHnwWBC1ls83Xm3SOvhJnSHZg=w600-h900-k-no',
    alt: 'Retrato profissional da psicóloga Bruna Machado em seu ambiente de atendimento'
  },
  {
    url: 'https://lh3.googleusercontent.com/gps-cs-s/APNQkAGrMGrmFOOqczVLO-PHn7eOzDzeXtvCwdzoHM4HWNbb0JKT1BKMX-RB5BgWRpmADNeHIageKcvB3FkvtUnJSptFSjDyeGPA-rV34JXMrauvcne4AAfJiHZknPd0rF7Gdx1NUBS8=w600-h900-k-no',
    alt: 'Espaço de acolhimento focado em privacidade, conforto e ética profissional'
  }
];

export const CONTACT_INFO = {
  phone: '+55 48 99666-7316',
  whatsappLink: 'https://wa.me/5548996667316?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es%20sobre%20as%20consultas%20com%20a%20Psic%C3%B3loga%20Bruna%20Machado.',
  instagram: 'https://www.instagram.com/brunamachadopsicologa/',
  facebook: 'https://www.facebook.com/brunamachadopsicologa/?ref=PROFILE_EDIT_xav_ig_profile_page_web#',
  email: 'contato@brunamachadopsicologa.com.br',
  address: 'Executive Center, Prime Tower - R. Princesa Isabel, 40 - Sala 901 - Centro, Criciúma - SC, 88801-130',
  hours: '08:00 - 22:00 segunda a sexta',
  amenities: [
    'Entrada com acessibilidade para pessoas em cadeira de rodas',
    'Estacionamento com acessibilidade para pessoas em cadeira de rodas',
    'Banheiro privativo e higienizado',
    'É recomendado marcar hora previamente'
  ]
};
