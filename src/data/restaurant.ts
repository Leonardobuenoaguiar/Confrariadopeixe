export const RESTAURANT = {
  name: "Confraria do Peixe",
  tagline: "Peixes, frutos do mar e o melhor buffet de Gravataí",
  description:
    "Tradição em peixes e frutos do mar servidos em um ambiente rústico e acolhedor. Buffet livre todos os dias de funcionamento, com pratos preparados na hora.",
  address: {
    street: "Rua Angelino Loranzi, 249",
    district: "Parcão de Gravataí",
    city: "Gravataí · RS",
  },
  instagram: "https://www.instagram.com/confrariadopeixe",
  instagramHandle: "@confrariadopeixe",
  whatsapp: {
    number: "5551992735049",
    display: "(51) 99273-5049",
    message: "Olá! Gostaria de reservar uma mesa.",
  },
  maps: {
    google:
      "https://www.google.com/maps/search/?api=1&query=Rua+Angelino+Loranzi,+249,+Gravata%C3%AD+-+RS",
    waze: "https://waze.com/ul?ll=-29.937324,-50.998207&navigate=yes",
    embed:
      "https://www.google.com/maps?q=-29.937324,-50.998207&z=16&output=embed",
  },
};

export const whatsappUrl = `https://wa.me/${RESTAURANT.whatsapp.number}?text=${encodeURIComponent(
  RESTAURANT.whatsapp.message
)}`;

export const HOURS = [
  { label: "Terça a Sábado", time: "11h30 às 14h00" },
  { label: "Domingos e Feriados", time: "11h30 às 14h30" },
];

export const IMG = {
  heroLink:
    "https://images.pexels.com/photos/19615775/pexels-photo-19615775.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1400",
  heroSite:
    "https://images.pexels.com/photos/34520964/pexels-photo-34520964.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1800",
  about:
    "https://images.pexels.com/photos/29109683/pexels-photo-29109683.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  aboutSecondary:
    "https://images.pexels.com/photos/15372564/pexels-photo-15372564.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=1000",
  buffetWeek:
    "https://images.pexels.com/photos/34520964/pexels-photo-34520964.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=640&w=960",
  buffetWeekend:
    "https://images.pexels.com/photos/32689479/pexels-photo-32689479.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=640&w=960",
  buffetKilo:
    "https://images.pexels.com/photos/2291347/pexels-photo-2291347.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=640&w=960",
};

export type Buffet = {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceSuffix?: string;
  description: string;
  image: string;
  featured?: boolean;
  items: string[];
};

export const BUFFETS: Buffet[] = [
  {
    id: "semana",
    title: "Buffet Livre",
    subtitle: "Terça a Sexta",
    price: "R$ 39,00",
    priceSuffix: "por pessoa",
    description:
      "Buffet de comida caseira, peixes e grelhados de frango e porco.",
    image: IMG.buffetWeek,
    items: ["Comida caseira", "Peixes do dia", "Grelhados de frango e porco"],
  },
  {
    id: "fimdesemana",
    title: "Buffet Livre",
    subtitle: "Sábados, Domingos e Feriados",
    price: "R$ 79,00",
    priceSuffix: "por pessoa",
    description:
      "Buffet completo com ampla seleção de peixes, frutos do mar, pratos especiais, assados e grelhados.",
    image: IMG.buffetWeekend,
    featured: true,
    items: [
      "Ampla seleção de peixes",
      "Frutos do mar",
      "Pratos especiais",
      "Assados e grelhados",
    ],
  },
  {
    id: "peso",
    title: "Buffet por Peso",
    subtitle: "Todos os dias de funcionamento",
    price: "R$ 89,00",
    priceSuffix: "/kg",
    description:
      "Monte o prato do seu jeito e pague apenas pelo que servir, com toda a variedade do buffet.",
    image: IMG.buffetKilo,
    items: ["Liberdade de escolha", "Variedade completa", "Pague pelo que servir"],
  },
];

export type Dish = {
  name: string;
  description: string;
  price: string;
  image: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  note: string;
  dishes: Dish[];
};

export const MENU: MenuCategory[] = [
  {
    id: "peixes",
    label: "Peixes",
    note: "Preparados na hora, no ponto certo",
    dishes: [
      {
        name: "Tilápia Grelhada",
        description:
          "Filé de tilápia grelhado na chapa, finalizado com manteiga de ervas e limão.",
        price: "Buffet Ter–Sex · R$ 39,00",
        image:
          "https://images.pexels.com/photos/27588082/pexels-photo-27588082.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Peixe Crocante da Casa",
        description:
          "Posta de peixe empanada e frita, dourada por fora e suculenta por dentro.",
        price: "Buffet Ter–Sex · R$ 39,00",
        image:
          "https://images.pexels.com/photos/18303027/pexels-photo-18303027.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Salmão ao Molho de Maracujá",
        description:
          "Posta de salmão grelhada com molho agridoce de maracujá e legumes salteados.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/36701472/pexels-photo-36701472.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Peixe ao Molho de Camarão",
        description:
          "Filé de peixe assado coberto com cremoso molho de camarões frescos.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/15059689/pexels-photo-15059689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
    ],
  },
  {
    id: "frutosdomar",
    label: "Frutos do Mar",
    note: "Destaques dos sábados, domingos e feriados",
    dishes: [
      {
        name: "Camarão Empanado",
        description:
          "Camarões crocantes empanados na farinha panko, servidos com molho tártaro.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/25672049/pexels-photo-25672049.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Moqueca da Confraria",
        description:
          "Peixe e camarões cozidos lentamente no leite de coco, dendê e pimentões.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/24246337/pexels-photo-24246337.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Risoto de Frutos do Mar",
        description:
          "Arroz cremoso com camarões, lula e mexilhões, finalizado com parmesão.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/26587330/pexels-photo-26587330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Bobó de Camarão",
        description:
          "Creme de mandioca com camarões refogados no azeite de dendê e coentro.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/7245480/pexels-photo-7245480.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
    ],
  },
  {
    id: "grelhados",
    label: "Grelhados & Assados",
    note: "Para quem prefere carnes",
    dishes: [
      {
        name: "Frango Grelhado",
        description:
          "Cortes de frango temperados com ervas frescas e grelhados na chapa.",
        price: "Buffet Ter–Sex · R$ 39,00",
        image:
          "https://images.pexels.com/photos/32689476/pexels-photo-32689476.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Lombo Suíno Assado",
        description:
          "Lombo de porco assado lentamente, macio e dourado, com molho da casa.",
        price: "Buffet Ter–Sex · R$ 39,00",
        image:
          "https://images.pexels.com/photos/2995146/pexels-photo-2995146.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Assados Especiais",
        description:
          "Seleção de carnes assadas do fim de semana, servidas no ponto ideal.",
        price: "Buffet Fim de Semana · R$ 79,00",
        image:
          "https://images.pexels.com/photos/32689479/pexels-photo-32689479.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
      {
        name: "Guarnições Caseiras",
        description:
          "Arroz, saladas frescas e acompanhamentos preparados diariamente.",
        price: "Incluso em todos os buffets",
        image:
          "https://images.pexels.com/photos/2291347/pexels-photo-2291347.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=520&w=780",
      },
    ],
  },
];

export type GalleryItem = { src: string; full: string; alt: string };

const gp = (id: number, w = 800, h = 600): string =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}`;

export const GALLERY: GalleryItem[] = [
  { src: gp(19615775), full: gp(19615775, 1600, 1100), alt: "Peixe grelhado com legumes" },
  { src: gp(29109683), full: gp(29109683, 1600, 1100), alt: "Ambiente rústico do salão" },
  { src: gp(25672049, 800, 1000), full: gp(25672049, 1200, 1600), alt: "Camarão empanado crocante" },
  { src: gp(34520964), full: gp(34520964, 1600, 1100), alt: "Prato tradicional com peixe e arroz" },
  { src: gp(15372564), full: gp(15372564, 1600, 1100), alt: "Mesa posta no restaurante" },
  { src: gp(24246337, 800, 1000), full: gp(24246337, 1200, 1600), alt: "Moqueca servida na tigela" },
  { src: gp(32689479), full: gp(32689479, 1600, 1100), alt: "Buffet de assados e grelhados" },
  { src: gp(38262298), full: gp(38262298, 1600, 1100), alt: "Peixe grelhado com salada" },
  { src: gp(33454120), full: gp(33454120, 1600, 1100), alt: "Ambiente acolhedor em madeira" },
];
