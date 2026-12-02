export interface ServiceItem {
  id: string;
  label: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  caption: string;
  highlights: string[];
  whatsappMessage: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  badge: string;
  date: string;
  rating: number;
  text: string;
  meta?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  legalName: "L.O Ar Condicionado e Elétrica",
  displayName: "L.O Climatização",
  subtitle: "Ar-Condicionado e Elétrica",
  technicianName: "Lucas",
  phoneDisplay: "(11) 99594-4184",
  phoneTel: "tel:+5511995944184",
  phoneE164: "+5511995944184",
  whatsappBase: "https://wa.me/5511995944184",
  addressLine: "R. Salim Daher, 213 - Vila Machado",
  cityState: "Jacareí - SP",
  cep: "12321-240",
  plusCode: "P237+72 Vila Machado, Jacareí - SP",
  hoursLabel: "Atendimento 24 horas",
  hoursDetail: "Segunda a Domingo · 24h",
  rating: "5,0",
  ratingNumeric: 5.0,
  reviewCount: 53,
  ratingBreakdown: [
    { stars: 5, count: 52 },
    { stars: 4, count: 1 },
    { stars: 3, count: 0 },
    { stars: 2, count: 0 },
    { stars: 1, count: 0 },
  ],
  reviewTopics: [
    { label: "preço", count: 10 },
    { label: "educado", count: 9 },
    { label: "organizado", count: 4 },
    { label: "limpeza", count: 4 },
    { label: "padrões", count: 3 },
    { label: "conhecimento", count: 3 },
    { label: "agilidade", count: 2 },
  ],
  attributes: [
    "Empresa de empreendedoras",
    "Ambiente acolhedor à comunidade LGBTQ+",
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=L.O+AR+CONDICIONADO+Jacare%C3%AD&query_place_id=ChIJWVsPXorPpAkRqxv51N7Inx8",
};

export function getWhatsAppLink(message: string) {
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "instalacao",
    label: "Instalação Split",
    title: "Instalação dentro das normas do fabricante",
    summary:
      "Instalação residencial e comercial de aparelhos de 9.000 a 24.000+ BTUs (LG Dual Inverter, Midea e principais marcas) com alinhamento preciso, tubulação de cobre isolada e orientação técnica do melhor ponto para rendimento térmico.",
    image: "/images/hero-ac-interior.jpg",
    imageAlt:
      "Split inverter branco instalado em parede arquitetônica escura sem fiação aparente",
    caption: "Acabamento limpo · 9.000 a 24.000+ BTUs",
    highlights: [
      "Orientação do posicionamento ideal antes de furar a parede",
      "Tubulação de cobre com isolamento térmico contínuo e acabamento limpo",
      "Vácuo obrigatório com bomba e vacuômetro digital antes de liberar o fluido",
      "Limpeza e organização total do ambiente após concluir a instalação",
    ],
    whatsappMessage:
      "Olá, Lucas! Gostaria de um orçamento para instalação de ar-condicionado em Jacareí/região.",
  },
  {
    id: "higienizacao",
    label: "Higienização Protegida",
    title: "Limpeza profunda sem molhar parede, TV ou móveis",
    summary:
      "Higienização preventiva da evaporadora e turbina com bolsa coletora impermeável de serviço e proteção plástica para os móveis abaixo do aparelho. Elimina ácaros, fungos, mau cheiro e recupera a eficiência de refrigeração.",
    image: "/images/clean-electrical-ac.jpg",
    imageAlt:
      "Higienização de split com bolsa coletora azul protegendo parede e móveis abaixo",
    caption: "Bolsa coletora impermeável · Zero respingos",
    highlights: [
      "Proteção completa com bolsa coletora azul acoplada na evaporadora",
      "Cobertura preventiva para TVs, painéis, camas e sofás próximos",
      "Limpeza de filtros, serpentina, bandeja e desobstrução do dreno",
      "Redução de ruído, odores e consumo excessivo de energia",
    ],
    whatsappMessage:
      "Olá, Lucas! Quero agendar uma higienização completa de ar-condicionado.",
  },
  {
    id: "manutencao",
    label: "Manutenção & Vácuo",
    title: "Diagnóstico instrumental e suporte 24 horas",
    summary:
      "Manutenção preventiva e corretiva com manifold digital, vacuômetro, verificação de pressão, vazamentos e desempenho do compressor. Atendimento 24 horas para urgências residenciais, comércios e clínicas.",
    image: "/images/precision-vacuum.jpg",
    imageAlt:
      "Técnico conectando manifold digital na válvula de serviço da condensadora externa",
    caption: "Aferição com manifold digital · Atendimento 24h",
    highlights: [
      "Leitura precisa de pressão e vácuo com instrumentação digital",
      "Identificação de microvazamentos, falhas de placa e sensores",
      "Recarga técnica de fluido refrigerante após correção de estanqueidade",
      "Disponibilidade 24 horas para chamados urgentes em Jacareí e região",
    ],
    whatsappMessage:
      "Olá, Lucas! Preciso de manutenção/diagnóstico no meu ar-condicionado.",
  },
  {
    id: "eletrica",
    label: "Elétrica Dedicada",
    title: "Ligação elétrica segura e padronizada",
    summary:
      "Dimensionamento e adequação de ponto elétrico exclusivo para climatização, com terminais crimpados, identificação de fases (L, N e Terra), disjuntor correto e proteção contra sobrecargas e mau contato.",
    image: "/images/electrical-terminals.jpg",
    imageAlt:
      "Barramento elétrico com terminais crimpados identificados L, N, 1, 2 e Terra junto a disjuntor exclusivo",
    caption: "Terminais crimpados · Circuito exclusivo",
    highlights: [
      "Bornes e terminais crimpados e identificados com segurança",
      "Circuito dedicado dimensionado conforme a potência em BTUs",
      "Aterramento verificado para proteger placas Inverter sensíveis",
      "Organização e conferência completa antes da primeira partida",
    ],
    whatsappMessage:
      "Olá, Lucas! Preciso de adequação elétrica dedicada para ar-condicionado.",
  },
];

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "fillipe-marchi",
    author: "Fillipe Marchi",
    badge: "Local Guide · 21 avaliações · 20 fotos",
    date: "2 meses atrás",
    rating: 5,
    text: "Excelente instalação e preço justo. Lucas foi muito caprichoso e prestativo no atendimento. Serviço nota 10.",
    meta: "Instalação de ar-condicionado · Faixa informada pelo cliente: R$ 600–800",
  },
  {
    id: "antonio-dantas",
    author: "Antonio Dantas",
    badge: "6 avaliações no Google",
    date: "4 meses atrás",
    rating: 5,
    text: "Excelente profissional, muito capacitado tecnicamente, educado, organizado e pontual. Atendimento super rápido para orçamento e cumpriu com tudo o que combinamos previamente. Recomendo a todos, sem a menor dúvida!",
  },
  {
    id: "tiago-faustino",
    author: "Tiago Faustino",
    badge: "3 avaliações no Google",
    date: "6 meses atrás",
    rating: 5,
    text: "O Lucas é super educado, atencioso, cuidadoso e excelente profissional. Preço justo, acabamento excelente. Trabalha com excelentes equipamentos e adequados. Segue todas as orientações do fabricante. Dá sugestões e dicas do melhor lugar para instalar o aparelho. Gostei muito do trabalho.",
  },
  {
    id: "paola-amanda",
    author: "Paola Amanda",
    badge: "4 avaliações · 2 fotos",
    date: "7 meses atrás",
    rating: 5,
    text: "Excelente profissional! Serviço de ar-condicionado muito bem feito, pontual e educado. Recomendo!",
  },
  {
    id: "kennel-da-roca",
    author: "KENNEL DA ROÇA",
    badge: "1 avaliação · 1 foto",
    date: "6 meses atrás",
    rating: 5,
    text: "Ótimo profissional, instalou rapidamente meus 2 ar condicionados de 24mil bitus.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "horario-24h",
    question: "O atendimento realmente funciona 24 horas?",
    answer:
      "Sim. A L.O Ar Condicionado e Elétrica opera com atendimento 24 horas de segunda a domingo, atendendo agendamentos residenciais e chamados emergenciais em Jacareí e região.",
  },
  {
    id: "protecao-moveis",
    question: "A higienização faz sujeira na parede ou nos móveis abaixo do aparelho?",
    answer:
      "Não. Utilizamos bolsa coletora impermeável acoplada diretamente na evaporadora e proteção plástica sobre TVs, painéis ou móveis próximos, deixando o ambiente limpo ao término do serviço.",
  },
  {
    id: "normas-fabricante",
    question: "A instalação segue o padrão exigido para manter a garantia do fabricante?",
    answer:
      "Sim. Trabalhamos conforme as especificações do fabricante: tubulação de cobre dimensionada, isolamento térmico adequado, vácuo com vacuômetro digital e checagem elétrica segura com terminais crimpados.",
  },
  {
    id: "capacidades-marcas",
    question: "Quais capacidades em BTUs e modelos vocês atendem?",
    answer:
      "Atendemos aparelhos Split Hi-Wall e Inverter residenciais e comerciais (9.000, 12.000, 18.000, 24.000 BTUs e superiores) de marcas como LG Dual Inverter, Midea, Samsung, Daikin, Elgin, Gree e Consul.",
  },
  {
    id: "orcamento-whatsapp",
    question: "Como funciona o orçamento pelo WhatsApp?",
    answer:
      "Você informa o bairro, o serviço desejado (instalação, limpeza, manutenção ou elétrica) e a capacidade em BTUs. Passamos uma estimativa transparente e combinamos o horário exato antes da visita.",
  },
];

export const COVERAGE_AREAS = {
  jacarei: [
    "Vila Machado (Base)",
    "Centro",
    "Jardim Paraíba",
    "Villa Branca",
    "Parque Califórnia",
    "Cidade Salvador",
    "Jardim das Indústrias",
    "Parque Meia Lua",
  ],
  region: ["Jacareí", "São José dos Campos", "Guararema", "Caçapava"],
};
