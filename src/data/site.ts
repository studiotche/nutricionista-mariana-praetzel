// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Infantil Mariana Praetzel"): endereço (sala 405, Menino Deus), telefone, horários
//   (segunda a sábado, 9h às 17h), formas de pagamento, nota 5,0 (21 avaliações), depoimentos e as fotos do consultório.
// - Site no Canva (nutricionistamarianapraetzel.my.canva.site): CRN2 17356, formação (PUCRS e pós em Nutrição
//   Materno-Infantil, mais de 4 anos de experiência), públicos atendidos, avaliação da seletividade em duas etapas,
//   o que está incluído no acompanhamento, formas de pagamento e o e-book.
// - Fotos do hero e da seção "Sobre": enviadas pelo estúdio.
// - Instagram @nutrimaripraetzel: "Te ajudo a transformar a relação da criança com a comida", "Online para todo o Brasil",
//   "Presencial em Porto Alegre".
// - Identidade visual: os posts do Instagram (fundos rosados, rosé e vinho) e a parede do consultório (oliva, amarelo,
//   laranja, coral e cinza).

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Infantil+Mariana+Praetzel/@-30.0602411,-51.2294913,17z/data=!4m6!3m5!1s0x9519790060fa115b:0xeb584f384b0abfe2!8m2!3d-30.0602411!4d-51.2294913!16s%2Fg%2F11ydn79ljy";

export const site = {
  name: "Mariana Praetzel",
  shortName: "Nutri Mari",
  role: "Nutricionista",
  fullRole: "Nutricionista materno-infantil",
  city: "Porto Alegre",
  state: "RS",
  region: "Porto Alegre · Menino Deus",
  neighborhood: "Menino Deus",
  crn: "CRN2 17356",
  credentials: "Nutricionista · CRN2 17356 · Graduada pela PUCRS · Pós-graduada em Nutrição Materno-Infantil",
  phoneDisplay: "(51) 99861-6084",
  phoneLink: "5551998616084",
  telLink: "tel:+5551998616084",
  // TODO: confirmar um e-mail de contato com a profissional (fica de fora do site enquanto vazio).
  email: "",
  instagram: "https://www.instagram.com/nutrimaripraetzel/",
  youtube: "",
  tiktok: "",
  threads: "",
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [{ days: "Segunda a sábado", time: "9h às 17h" }],
  hoursSchema: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 21,
  },
  geo: {
    latitude: -30.0602411,
    longitude: -51.2294913,
  },
  streetAddress: "R. Antenor Lemos, 57 · Sala 405",
  postalCode: "90850-100",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-30.0602411,-51.2294913&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista Infantil em Porto Alegre | Mariana Praetzel · Seletividade e Introdução Alimentar",
    description:
      "Nutricionista infantil em Porto Alegre/RS. Mariana Praetzel (CRN2 17356), pós-graduada em Nutrição Materno-Infantil: introdução alimentar, seletividade alimentar, TEA e TDAH, terapia alimentar e gestantes. Consultório no Menino Deus e atendimento online para todo o Brasil.",
    url: "https://studiotche.github.io/nutricionista-mariana-praetzel/",
    ogImage: "/assets/images/og-mariana-praetzel.webp",
  },
  hero: {
    eyebrow: "Nutrição materno-infantil · Porto Alegre e online",
    title: "Nutricionista infantil em Porto Alegre, Mariana Praetzel",
    titleHighlight: "Mariana Praetzel",
    floatingKicker: "As refeições não devem ser",
    floatingTitle: "um momento de estresse.",
    description:
      "Te ajudo a transformar a relação da criança com a comida: da introdução alimentar à seletividade, com acolhimento, leveza e sem pressão. Consultório no Menino Deus, em Porto Alegre, e atendimento online para todo o Brasil.",
  },
  about: {
    eyebrow: "Prazer, sou a Mariana!",
    title: "Meu olhar vai além do prato",
    titleHighlight: "além do prato",
    paragraphs: [
      "Sou nutricionista graduada pela PUCRS e pós-graduada em Nutrição Materno-Infantil, com mais de 4 anos de experiência.",
      "Acredito que a alimentação infantil deve ser construída com acolhimento, leveza e sem pressão. Por isso, considero os aspectos emocionais, comportamentais e sensoriais e a rotina real de cada família.",
      "Cada criança tem o seu tempo, as suas necessidades e a sua história. Meu trabalho é ajudar a sua família a compreender esse processo e construir, junto, um caminho mais leve e positivo com a comida.",
    ],
    monogram: "MP",
    monogramCaption: "nutrição materno-infantil",
  },
  trust: [
    "Pós-graduada em Nutrição Materno-Infantil",
    "Presencial em Porto Alegre e online",
    "Nota 5,0 em 21 avaliações no Google",
  ],
  alts: {
    hero: "Nutricionista Mariana Praetzel sorrindo, com jaleco rosa estampado de frutinhas e um canudo de melancia na mão, diante de um mural de arcos em tons pastel",
    about: "Nutricionista Mariana Praetzel sorrindo, de braços cruzados e jaleco de frutinhas, no consultório com arcos em tons pastel, estante de livros infantis e janela",
    consultorio:
      "Consultório da nutricionista Mariana Praetzel, com parede verde, quadrinhos de frutas, arcos coloridos na parede e mesa com livros",
    atendimento:
      "Cantinho das crianças no consultório, com mesa branca, cadeirinhas de madeira, estante de jogos e livros infantis e parede pêssego",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-mariana-praetzel.svg",
    logoWhite: "/assets/images/logo-nutricionista-mariana-praetzel-branco.svg",
    hero: "/assets/images/hero-mariana-praetzel.webp",
    heroMobile: "/assets/images/hero-mobile-mariana-praetzel.webp",
    about: "/assets/images/sobre-mariana-praetzel.webp",
    processBg: "/assets/images/fundo-folhas-mariana-praetzel.webp",
    favicon: "/assets/images/favicon-mariana-praetzel.webp",
    consultorio: "/assets/images/consultorio-mariana-praetzel.webp",
    atendimento: "/assets/images/atendimento-mariana-praetzel.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Introdução Alimentar",
    text: "Os primeiros alimentos do bebê com segurança e tranquilidade, respeitando o tempo dele e a rotina da família.",
  },
  {
    number: "02",
    icon: "/assets/images/folha.svg",
    title: "Seletividade Alimentar",
    text: "Avaliação completa do repertório e do comportamento à mesa, com um plano de ação para ampliar o que a criança aceita comer.",
  },
  {
    number: "03",
    icon: "/assets/images/pessoas.svg",
    title: "TEA e TDAH",
    text: "Um olhar atento para os aspectos sensoriais e comportamentais, com estratégias possíveis para o dia a dia da família.",
  },
  {
    number: "04",
    icon: "/assets/images/alvo.svg",
    title: "Terapia Alimentar",
    text: "Sessões graduais, estruturadas e respeitosas para a criança explorar os alimentos e construir uma relação positiva com a comida.",
  },
  {
    number: "05",
    icon: "/assets/images/corrida.svg",
    title: "Manejo de Peso",
    text: "Acompanhamento do crescimento e do estado nutricional, sem cobranças excessivas e com ajustes graduais em casa.",
  },
  {
    number: "06",
    icon: "/assets/images/pagina.svg",
    title: "Gestantes",
    text: "Alimentação na gestação para cuidar da mãe e do bebê desde o começo, com orientações práticas e acolhimento.",
  },
] as const;

export const pillars = [
  {
    title: "Avaliação individualizada",
    text: "Crescimento, estado nutricional, exames, rotina e dinâmica familiar: um atendimento pensado para conhecer a criança por inteiro.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Materiais de apoio",
    text: "Estratégias práticas, guias de rotina e materiais exclusivos para levar o plano para o dia a dia de casa.",
    icon: "/assets/images/pagina.svg",
  },
  {
    title: "Suporte próximo",
    text: "Acompanhamento pelo WhatsApp para tirar dúvidas e ajustar o caminho, no tempo da família e sem pressão.",
    icon: "/assets/images/alvo.svg",
  },
] as const;

// Avaliações reais do perfil da Mariana no Google (nota 5,0 · 21 avaliações).
// Textos das famílias, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Gabi Ineu",
    text: "Desde o início, ela demonstrou um cuidado, uma atenção e uma sensibilidade incríveis, principalmente em um momento tão importante que é a introdução alimentar. Minha filha tem um carinho enorme pela Nutri Mari. Recomendo de olhos fechados!",
    profile: site.googleProfile,
  },
  {
    name: "Chris Thibes",
    text: "Super atenciosa e paciente. Está atendendo meu filho de 12 anos, que tem TEA nível 1, seletividade alimentar e que está com sobrepeso. Está sendo bem legal o processo. Recomendo.",
    profile: site.googleProfile,
  },
  {
    name: "Carin Vieira",
    text: "Mariana, nossa nutricionista por excelência, dedicada ao máximo com as crianças, com um olhar atento e acolhedor, respeitando suas individualidades e contribuindo para uma alimentação saudável e cheia de afeto.",
    profile: site.googleProfile,
  },
  {
    name: "Juliana Souza",
    text: "Excelente profissional, atenciosa, que cuida com muito carinho da alimentação da minha baby, com conhecimento para introdução alimentar e auxilia com dicas práticas para o dia a dia. Recomendo muito!",
    profile: site.googleProfile,
  },
  {
    name: "Iuri Muller",
    text: "Excelente profissional, ajudou minha filha com problemas na introdução alimentar e deu dicas que ajudaram muito na alimentação dela. Indico muito!",
    profile: site.googleProfile,
  },
  {
    name: "Ana Ruiz",
    text: "A Mariana é incrível, competente e acolhedora. Indico demais, foi uma mudança gigante aqui em casa depois de iniciar o acompanhamento com ela.",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Porto Alegre",
    address: "R. Antenor Lemos, 57 · Sala 405",
    district: "Menino Deus · Porto Alegre/RS · CEP 90850-100",
    note: "Também atende online, para famílias de todo o Brasil",
    type: "Presencial · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da R. Antenor Lemos, 57, sala 405, no Menino Deus, em Porto Alegre/RS. Também há atendimento online para famílias de todo o Brasil.",
  ],
  [
    "Quais são os dias e horários?",
    "De segunda a sábado, das 9h às 17h, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário para a consulta.`,
  ],
  [
    "Como funciona a avaliação da seletividade alimentar?",
    "Em duas etapas: primeiro uma entrevista com os responsáveis, sobre a história e o repertório alimentar da criança; depois o encontro com a criança e a devolutiva, com um plano de ação personalizado e, se necessário, o encaminhamento para a terapia alimentar.",
  ],
  [
    "A Mariana atende gestantes e bebês?",
    "Sim. O atendimento vai da gestação à infância, passando pela introdução alimentar. Os exames laboratoriais são avaliados a partir dos 12 meses, ou antes, se houver indicação.",
  ],
  [
    "Existe algum material para começar em casa?",
    "Sim: o e-book “Chega de Guerra à Mesa”, um guia prático de seletividade alimentar com um plano de ação de 7 dias. O link está no Instagram @nutrimaripraetzel.",
  ],
  [
    "Quais são as formas de pagamento?",
    "Pix, cartão de crédito e de débito (com parcelamento mediante as taxas da transação) e pagamento por aproximação. Os valores são informados pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Mariana! Gostaria de mais informações para agendar uma consulta.")}`;
