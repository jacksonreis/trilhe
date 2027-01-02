import type { Slug } from "./tipos";

export interface Trilha {
  slug: Slug;
  pai?: Slug;
  titulo: string;
  descricao: string;
  icone: string;
  imagem: string;
  cor: string;
  /** Temas em ordem. Os 3 primeiros já vêm prontos; os demais são gerados pelo Gemini. */
  temas: string[];
}

export const LICOES_PRONTAS = 3;

export const TRILHAS: Trilha[] = [
  {
    slug: "autismo",
    titulo: "Autismo",
    descricao: "Compreensão, respeito e inclusão",
    icone: "∞",
    imagem: "/icons-3d/laco-autismo.png",
    cor: "#4361ee",
    temas: [
      "O que é o autismo",
      "Comunicação e experiências sensoriais",
      "Apoios e inclusão",
    ],
  },
  {
    slug: "tdah",
    titulo: "TDAH",
    descricao: "Características, apoio e estratégias",
    icone: "✳",
    imagem: "/icons-3d/laco-tdah.png",
    cor: "#e5a126",
    temas: [
      "O que é o TDAH",
      "Atenção, impulsividade e funções executivas",
      "Estratégias e apoios",
    ],
  },
  {
    slug: "sindrome-de-down",
    titulo: "Síndrome de Down",
    descricao: "Desenvolvimento, autonomia e inclusão",
    icone: "♡",
    imagem: "/icons-3d/laco-down.png",
    cor: "#ed7a5c",
    temas: [
      "O que é a síndrome de Down",
      "Desenvolvimento e aprendizagem",
      "Autonomia e inclusão",
    ],
  },
  {
    slug: "ensino-superior",
    titulo: "Ensino superior",
    descricao: "Cursos, escolhas e vida universitária",
    icone: "🎓",
    imagem: "/icons-3d/ensino-superior.svg",
    cor: "#4361ee",
    temas: [
      "O que é o ensino superior",
      "Como escolher um curso",
      "Formas de ingresso e permanência",
    ],
  },
  {
    slug: "saude",
    pai: "ensino-superior",
    titulo: "Saúde",
    descricao: "Cuidado, prevenção e bem-estar",
    icone: "✚",
    imagem: "/icons-3d/saude.svg",
    cor: "#ed7a5c",
    temas: ["Conhecendo a área da Saúde", "Profissões e campos de atuação", "Formação e cuidado responsável"],
  },
  {
    slug: "direito-humanas",
    pai: "ensino-superior",
    titulo: "Direito e Humanas",
    descricao: "Sociedade, leis e comportamento",
    icone: "§",
    imagem: "/icons-3d/direito-humanas.svg",
    cor: "#4361ee",
    temas: ["Conhecendo Direito e Humanas", "Cursos e possibilidades de atuação", "Leitura crítica e pesquisa"],
  },
  {
    slug: "exatas-tecnologia",
    pai: "ensino-superior",
    titulo: "Exatas e Tecnologia",
    descricao: "Ciência, matemática e inovação",
    icone: "∑",
    imagem: "/icons-3d/exatas-tecnologia.svg",
    cor: "#e5a126",
    temas: ["Conhecendo Exatas e Tecnologia", "Raciocínio e resolução de problemas", "Cursos e áreas de atuação"],
  },
  {
    slug: "negocios",
    pai: "ensino-superior",
    titulo: "Negócios",
    descricao: "Gestão, empreendedorismo e mercado",
    icone: "◈",
    imagem: "/icons-3d/negocios.svg",
    cor: "#36a675",
    temas: ["Conhecendo a área de Negócios", "Gestão e criação de valor", "Carreiras e decisões profissionais"],
  },
  {
    slug: "nutricao",
    pai: "saude",
    titulo: "Nutrição",
    descricao: "Alimentação, saúde e cuidado",
    icone: "●",
    imagem: "/icons-3d/nutricao.svg",
    cor: "#36a675",
    temas: ["Conhecendo Nutrição", "Alimentação e saúde", "Formação e atuação profissional"],
  },
  {
    slug: "enfermagem",
    pai: "saude",
    titulo: "Enfermagem",
    descricao: "Cuidado, ciência e trabalho em equipe",
    icone: "✚",
    imagem: "/icons-3d/enfermagem.svg",
    cor: "#4361ee",
    temas: ["Conhecendo Enfermagem", "Cuidado e trabalho em equipe", "Formação e atuação profissional"],
  },
  {
    slug: "psicologia",
    pai: "saude",
    titulo: "Psicologia",
    descricao: "Comportamento, mente e relações",
    icone: "◉",
    imagem: "/icons-3d/psicologia.svg",
    cor: "#e5a126",
    temas: ["Conhecendo Psicologia", "Comportamento e contexto", "Formação e atuação profissional"],
  },
  {
    slug: "direito",
    pai: "direito-humanas",
    titulo: "Direito",
    descricao: "Leis, direitos e vida em sociedade",
    icone: "§",
    imagem: "/icons-3d/direito.svg",
    cor: "#4361ee",
    temas: ["Conhecendo o Direito", "Leis, direitos e instituições", "Formação e atuação profissional"],
  },
  {
    slug: "jornalismo",
    pai: "direito-humanas",
    titulo: "Jornalismo",
    descricao: "Informação, apuração e sociedade",
    icone: "✎",
    imagem: "/icons-3d/jornalismo.svg",
    cor: "#e5a126",
    temas: ["Conhecendo Jornalismo", "Apuração e fontes de informação", "Formação e atuação profissional"],
  },
  {
    slug: "publicidade-propaganda",
    pai: "direito-humanas",
    titulo: "Publicidade e Propaganda",
    descricao: "Comunicação, criatividade e estratégia",
    icone: "✦",
    imagem: "/icons-3d/publicidade-propaganda.svg",
    cor: "#ed7a5c",
    temas: ["Conhecendo Publicidade e Propaganda", "Públicos, mensagens e criação", "Formação e atuação profissional"],
  },
];

export const buscarTrilha = (slug: string) => TRILHAS.find((t) => t.slug === slug);
export const TRILHAS_PRINCIPAIS = TRILHAS.filter((t) => !t.pai);
export const subtrilhasDe = (slug: Slug) => TRILHAS.filter((t) => t.pai === slug);
