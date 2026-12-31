import type { Slug } from "./tipos";

export interface Trilha {
  slug: Slug;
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
];

export const buscarTrilha = (slug: string) => TRILHAS.find((t) => t.slug === slug);
