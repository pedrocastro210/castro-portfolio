export type Testimonial = {
  quote: string
  author: string
  role: string
}

export type Project = {
  slug: string
  title: string
  description: string
  demoPath: string
  thumbnail: string
  tags: string[]
  // Opcional: projetos de cliente real entram sem depoimento simulado.
  testimonial?: Testimonial
}

export const PROJECTS: Project[] = [
  {
    slug: "fisiofit",
    title: "FisioFit",
    description: "Landing page para clínica de fisioterapia, RPG e Pilates clínico.",
    demoPath: "/demos/fisiofit/index.html",
    thumbnail: "/img/fisiofit-preview.jpg",
    tags: ["Landing Page", "Saúde", "Copy persuasiva"],
    testimonial: {
      quote:
        "Antes o site passava insegurança logo na entrada. Depois que o Pedro remontou tudo, viramos a clínica que os pacientes mostram pra família antes de fechar a primeira consulta.",
      author: "Ana Ribeiro",
      role: "Fisioterapeuta responsável",
    },
  },
  {
    slug: "forja",
    title: "FORJA",
    description: "Landing page de alta conversão para personal trainer, treino 1:1.",
    demoPath: "/demos/forja/index.html",
    thumbnail: "/img/forja-preview.jpg",
    tags: ["Landing Page", "Fitness", "Dark UI"],
    testimonial: {
      quote:
        "Eu vivia perdendo aluno explicando meu método por mensagem. Hoje mando o link da página e a pessoa já chega convencida — o trabalho pesado da conversa inicial ficou pro site.",
      author: "Rafael Duarte",
      role: "Personal trainer",
    },
  },
  {
    slug: "chave",
    title: "CHAVE",
    description: "Landing page imersiva para assessoria imobiliária de alto padrão.",
    demoPath: "/demos/chave/index.html",
    thumbnail: "/img/chave-preview.jpg",
    tags: ["Landing Page", "Imobiliário", "Glassmorphism"],
    testimonial: {
      quote:
        "Nosso público não perdoa site amador. O scroll com o imóvel em destaque virou motivo de elogio espontâneo de cliente antes mesmo da primeira visita.",
      author: "Camila Souza",
      role: "Sócia de assessoria imobiliária",
    },
  },
  {
    slug: "themis",
    title: "THEMIS",
    description: "Landing page para escritório de advocacia, com scroll horizontal e parallax.",
    demoPath: "/demos/themis/index.html",
    thumbnail: "/img/themis-preview.jpg",
    tags: ["Landing Page", "Advocacia", "Scroll imersivo"],
    testimonial: {
      quote:
        "Escritório de advocacia geralmente tem site que parece formulário. O nosso agora é a primeira coisa que mandamos pra quem pede referência — passa a seriedade que a gente leva pro caso.",
      author: "Marcos Teixeira",
      role: "Sócio-fundador de escritório de advocacia",
    },
  },
  {
    slug: "auge",
    title: "Auge",
    description: "Landing page editorial para personal trainer de alta performance, com scroll storytelling, cursor customizado e elemento 3D sutil.",
    demoPath: "/demos/auge/index.html",
    thumbnail: "/img/auge-preview.jpg",
    tags: ["Landing Page", "Fitness", "Motion design"],
    testimonial: {
      quote:
        "Meu público sempre valorizou mais estética do que preço baixo. Desde que o site ficou no ar, ninguém mais pergunta quanto custa antes de perguntar como funciona o método.",
      author: "Bruno Salgado",
      role: "Personal trainer de alta performance",
    },
  },
  {
    slug: "dentalcare",
    title: "DENTALCARE",
    description: "Landing page para clínica odontológica, com hero de retrato e revelação em formato de dente no scroll.",
    demoPath: "/demos/dentalcare/index.html",
    thumbnail: "/img/dentalcare-preview.jpg",
    tags: ["Landing Page", "Odontologia", "Scroll imersivo"],
    testimonial: {
      quote:
        "O efeito do dente se revelando no scroll virou assunto na sala de espera — paciente comenta antes de eu perguntar. Nunca imaginei que o site ajudaria a quebrar o gelo do consultório.",
      author: "Beatriz Lima",
      role: "Cirurgiã-dentista",
    },
  },
  {
    slug: "istore",
    title: "iStore",
    description: "Landing page premium para loja de iPhones, com hero animado por modelo/cor, tour de produto em vídeo scroll-scrubbed e comparador.",
    demoPath: "/demos/istore/index.html",
    thumbnail: "/img/istore-preview.jpg",
    tags: ["Landing Page", "E-commerce", "Motion design"],
    testimonial: {
      quote:
        "Cliente entrava, comparava preço e saía pra pesquisar em outro canto. Com o comparador e o vídeo do produto direto na página, boa parte já decide sem precisar de mais nenhuma pergunta.",
      author: "Diego Farias",
      role: "Gerente de loja de iPhones seminovos",
    },
  },
  {
    slug: "irepair",
    title: "iFix",
    description: "Landing page para assistência técnica de iPhone, com hero em parallax 3D, comparador antes/depois e simulador de orçamento direto para o WhatsApp.",
    demoPath: "/demos/irepair/index.html",
    thumbnail: "/img/irepair-preview.jpg",
    tags: ["Landing Page", "Assistência técnica", "Motion design"],
    testimonial: {
      quote:
        "Metade do meu dia era responder quanto custa trocar uma tela. Agora o cliente simula o orçamento no site e já chega no WhatsApp com modelo e problema escritos — é só confirmar o horário.",
      author: "Lucas Andrade",
      role: "Técnico e dono de assistência de iPhone",
    },
  },
  {
    slug: "aesthetic",
    title: "Lys Estética",
    description: "Landing page para clínica de estética avançada, com retrato em vídeo com marcadores de diagnóstico, scroll storytelling em etapas e mural 3D de depoimentos.",
    demoPath: "/demos/aesthetic/index.html",
    thumbnail: "/img/aesthetic-preview.jpg",
    tags: ["Landing Page", "Estética", "Scroll storytelling"],
    testimonial: {
      quote:
        "As pacientes chegavam com medo de ficar artificial. Agora elas entendem o diagnóstico e o plano antes mesmo da avaliação — e já mandam mensagem dizendo qual tratamento querem conhecer.",
      author: "Juliana Martins",
      role: "Biomédica esteta e sócia de clínica",
    },
  },
  {
    slug: "vr-multimarcas",
    title: "VR Multimarcas",
    description: "Landing page cinematográfica para loja de motos zero km, com vídeo controlado pela rolagem, troca de modelos dentro da fumaça, raio-x da moto e showroom que leva direto ao WhatsApp.",
    demoPath: "/demos/vr-multimarcas/index.html",
    thumbnail: "/img/vr-multimarcas-preview.jpg",
    tags: ["Landing Page", "Motos", "Motion design"],
  },
  {
    slug: "notefix",
    title: "TechFix",
    description: "Landing page para assistência técnica de notebook e informática, com notebook em 3D que abre a tampa, raio-x animado das peças, comparador antes/depois e simulador de orçamento direto para o WhatsApp.",
    demoPath: "/demos/notefix/index.html",
    thumbnail: "/img/notefix-preview.jpg",
    tags: ["Landing Page", "Assistência técnica", "Motion design"],
  },
  {
    slug: "acai",
    title: "Casa do Açaí",
    description: "Landing page para açaiteria, com sabores trocando na rolagem em volta da tigela, vídeo do açaí sendo batido conforme a página desce e montador de copo ou tigela com preço na hora e pedido direto para o WhatsApp.",
    demoPath: "/demos/acai/index.html",
    thumbnail: "/img/acai-preview.jpg",
    tags: ["Landing Page", "Alimentação", "Motion design"],
  },
  {
    slug: "moda",
    title: "Maré Boutique",
    description: "Vitrine cinematográfica para loja de moda feminina, com passarela de looks na abertura, mar que muda do amanhecer à noite conforme a página desce, montador de look e sacola que vira pedido no WhatsApp.",
    demoPath: "/demos/moda/index.html",
    thumbnail: "/img/moda-preview.jpg",
    tags: ["Landing Page", "Moda", "Motion design"],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug)
}
