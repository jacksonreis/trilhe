"use client";
import { useEffect, useSyncExternalStore } from "react";

export const VIDAS_MAX = 5;
export const XP_POR_LICAO = 15;
const CHAVE = "trilhe:progresso";

export interface Progresso {
  xp_total: number;
  ofensiva_dias: number;
  vidas_atuais: number;
  ultima_atividade: string | null; // último dia com lição concluída (AAAA-MM-DD)
  dia_das_vidas: string | null;
  licoes_concluidas: string[]; // "python:1"
  xp_por_dia: Record<string, number>;
}

export const VAZIO: Progresso = {
  xp_total: 0,
  ofensiva_dias: 0,
  vidas_atuais: VIDAS_MAX,
  ultima_atividade: null,
  dia_das_vidas: null,
  licoes_concluidas: [],
  xp_por_dia: {},
};

/** Data no fuso do aparelho (toISOString viraria o dia às 21h no Brasil). */
export function dia(deslocamento = 0) {
  const d = new Date();
  d.setDate(d.getDate() + deslocamento);
  const dois = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${dois(d.getMonth() + 1)}-${dois(d.getDate())}`;
}

/** Vidas voltam a cada dia e a ofensiva zera se um dia for pulado. */
function atualizado(p: Progresso): Progresso {
  const viva = p.ultima_atividade === dia() || p.ultima_atividade === dia(-1);
  return {
    ...p,
    ofensiva_dias: viva ? p.ofensiva_dias : 0,
    vidas_atuais: p.dia_das_vidas === dia() ? p.vidas_atuais : VIDAS_MAX,
  };
}

let atual: Progresso | null = null;
const ouvintes = new Set<() => void>();

function ler(): Progresso {
  if (!atual) {
    try {
      atual = atualizado({ ...VAZIO, ...JSON.parse(localStorage.getItem(CHAVE) ?? "{}") });
    } catch {
      atual = VAZIO;
    }
  }
  return atual;
}

export function salvar(novo: Progresso) {
  atual = atualizado(novo);
  try {
    localStorage.setItem(CHAVE, JSON.stringify(atual));
  } catch {
    // navegação privada: segue só em memória
  }
  ouvintes.forEach((avisar) => avisar());
}

/** Reinicia o progresso local para permitir começar uma nova jornada neste aparelho. */
export function reiniciarProgresso() {
  salvar({ ...VAZIO, xp_por_dia: {}, licoes_concluidas: [] });
}

const assinar = (avisar: () => void) => {
  ouvintes.add(avisar);
  return () => void ouvintes.delete(avisar);
};

/** `null` enquanto a página ainda está no servidor. */
export function useProgresso() {
  const p = useSyncExternalStore(assinar, ler, () => null);
  useEffect(() => {
    const revisar = () => salvar(ler()); // aba que ficou aberta de um dia para o outro
    revisar();
    window.addEventListener("focus", revisar);
    return () => window.removeEventListener("focus", revisar);
  }, []);
  return p;
}

export function perderVida() {
  const p = atualizado(ler());
  salvar({ ...p, vidas_atuais: Math.max(0, p.vidas_atuais - 1), dia_das_vidas: dia() });
}

export function concluirLicao(id: string) {
  const p = atualizado(ler());
  const inedita = !p.licoes_concluidas.includes(id);
  const ofensiva =
    p.ultima_atividade === dia()
      ? p.ofensiva_dias
      : p.ultima_atividade === dia(-1)
        ? p.ofensiva_dias + 1
        : 1;
  const ganho = inedita ? XP_POR_LICAO : 0;
  salvar({
    ...p,
    xp_total: p.xp_total + ganho,
    ofensiva_dias: ofensiva,
    ultima_atividade: dia(),
    xp_por_dia: { ...p.xp_por_dia, [dia()]: (p.xp_por_dia[dia()] ?? 0) + ganho },
    licoes_concluidas: inedita ? [...p.licoes_concluidas, id] : p.licoes_concluidas,
  });
  return { ganho, ofensiva };
}

export function juntar(local: Progresso, remoto: Progresso): Progresso {
  const recente = (remoto.ultima_atividade ?? "") > (local.ultima_atividade ?? "") ? remoto : local;
  const xp_por_dia = { ...local.xp_por_dia };
  for (const [d, xp] of Object.entries(remoto.xp_por_dia ?? {})) {
    xp_por_dia[d] = Math.max(xp_por_dia[d] ?? 0, xp);
  }
  return {
    ...local,
    xp_por_dia,
    xp_total: Math.max(local.xp_total, remoto.xp_total),
    ofensiva_dias: recente.ofensiva_dias,
    ultima_atividade: recente.ultima_atividade,
    licoes_concluidas: [...new Set([...local.licoes_concluidas, ...remoto.licoes_concluidas])],
  };
}

export const lerProgresso = ler;
