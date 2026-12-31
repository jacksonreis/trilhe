import type { Licao } from "./tipos";

const texto = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const lista = (v: unknown): v is string[] => Array.isArray(v) && v.every(texto);

/** Confere se um JSON (vindo da IA ou do banco) respeita o contrato. Retorna os problemas. */
export function problemasDaLicao(dado: unknown): string[] {
  const l = dado as Partial<Licao> | null;
  const erros: string[] = [];
  if (!l || !texto(l.titulo)) erros.push("titulo ausente");
  if (!texto(l?.explicacao?.texto) || !texto(l?.explicacao?.resumo)) {
    erros.push("explicacao incompleta");
  } else if (l!.explicacao!.texto.trim().split(/\s+/).length > 40) {
    erros.push("explicacao com mais de 40 palavras");
  }

  const escolhas = [
    ["quiz", l?.atividade_quiz, l?.atividade_quiz?.pergunta],
    ["desafio", l?.atividade_desafio, l?.atividade_desafio?.cenario],
  ] as const;
  for (const [nome, a, enunciado] of escolhas) {
    if (!a || !texto(enunciado) || !texto(a.explicacao_feedback)) erros.push(`${nome} incompleto`);
    else if (!lista(a.opcoes) || a.opcoes.length !== 3 || new Set(a.opcoes).size !== 3)
      erros.push(`${nome} precisa de 3 opções diferentes`);
    else if (![0, 1, 2].includes(a.indice_correto)) erros.push(`${nome} com índice inválido`);
  }

  const b = l?.atividade_blocos;
  if (!b || !texto(b.enunciado) || !lista(b.ordem_correta) || !lista(b.blocos_embaralhados)) {
    erros.push("blocos incompletos");
  } else {
    if (b.blocos_embaralhados.length < 3 || b.blocos_embaralhados.length > 6)
      erros.push("blocos: use de 3 a 6");
    const banco = [...b.blocos_embaralhados];
    const falta = b.ordem_correta.some((bloco) => {
      const i = banco.indexOf(bloco);
      if (i < 0) return true;
      banco.splice(i, 1);
      return false;
    });
    if (falta) erros.push("blocos: a resposta usa peças que não estão no banco");
  }
  return erros;
}
