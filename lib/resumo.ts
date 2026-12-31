import { LICOES_PRONTAS, TRILHAS, type Trilha } from "./trilhas";

/** Posição numa trilha, contando só as lições que já dá para fazer. */
export function andamento(trilha: Trilha, feitas: string[]) {
  const total = LICOES_PRONTAS;
  const concluidas = feitas.filter((id) => id.startsWith(`${trilha.slug}:`)).length;
  const proxima = Array.from({ length: total }, (_, i) => i + 1).find(
    (n) => !feitas.includes(`${trilha.slug}:${n}`),
  );
  return { total, concluidas: Math.min(concluidas, total), proxima };
}

/** Trilha da última lição feita; se ela acabou, a primeira que ainda tem lição. */
export function trilhaAtual(feitas: string[]) {
  const ultima = TRILHAS.find((t) => feitas.at(-1)?.startsWith(`${t.slug}:`)) ?? TRILHAS[0];
  return andamento(ultima, feitas).proxima
    ? ultima
    : (TRILHAS.find((t) => andamento(t, feitas).proxima) ?? ultima);
}

export function nomeDaLicao(id: string) {
  const [slug, n] = id.split(":");
  const trilha = TRILHAS.find((t) => t.slug === slug);
  return trilha && { trilha, ordem: Number(n), tema: trilha.temas[Number(n) - 1] };
}
