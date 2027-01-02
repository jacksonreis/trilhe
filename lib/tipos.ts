/** Contrato JSON da lição (seção 4 do PRD). */
export interface Licao {
  titulo: string;
  explicacao: { texto: string; resumo: string };
  atividade_quiz: Escolha & { pergunta: string };
  atividade_blocos: {
    enunciado: string;
    blocos_embaralhados: string[];
    ordem_correta: string[];
  };
  atividade_desafio: Escolha & { cenario: string };
}

export interface Escolha {
  opcoes: string[];
  indice_correto: number;
  explicacao_feedback: string;
}

export type Slug =
  | "autismo"
  | "tdah"
  | "sindrome-de-down"
  | "ensino-superior"
  | "saude"
  | "direito-humanas"
  | "exatas-tecnologia"
  | "negocios"
  | "nutricao"
  | "enfermagem"
  | "psicologia"
  | "direito"
  | "jornalismo"
  | "publicidade-propaganda";
