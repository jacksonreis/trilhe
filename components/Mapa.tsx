"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Abas from "./Abas";
import BarraStatus from "./BarraStatus";
import { useProgresso } from "@/lib/progresso";
import { LICOES_PRONTAS, type Trilha } from "@/lib/trilhas";
import s from "./Mapa.module.css";
import SetaVoltar from "./SetaVoltar";

const DESVIO = [0, 56, 0, -56];

export default function Mapa({ trilha, iaAtiva }: { trilha: Trilha; iaAtiva: boolean }) {
  const feitas = useProgresso()?.licoes_concluidas ?? [];
  const atual = trilha.temas.findIndex((_, i) => !feitas.includes(`${trilha.slug}:${i + 1}`));

  return (
    <main style={{ paddingBottom: 110 }}>
      <BarraStatus />
      <header className={s.topo}>
        <Link href="/trilhas" className={s.voltar} aria-label="Voltar para trilhas">
          <SetaVoltar /> Trilhas
        </Link>
        <h1>{trilha.titulo}</h1>
      </header>
      <ol className={s.caminho}>
        {trilha.temas.map((tema, i) => {
          const feita = feitas.includes(`${trilha.slug}:${i + 1}`);
          const disponivel = i < LICOES_PRONTAS || iaAtiva;
          const liberada = feita || (i === atual && disponivel);
          const estado = feita ? "concluída" : liberada ? "atual" : disponivel ? "bloqueada" : "em breve";
          const bolinha = (
            <motion.span
              className={`${s.no} ${feita ? s.feita : liberada ? s.atual : s.fechada}`}
              animate={liberada && !feita ? { scale: [1, 1.1, 1] } : { scale: 1 }}
              transition={{ duration: 1.4, repeat: liberada && !feita ? Infinity : 0 }}
              aria-hidden
            >
              {feita ? "✓" : liberada ? "★" : "🔒"}
            </motion.span>
          );
          return (
            <li key={tema} style={{ transform: `translateX(${DESVIO[i % 4]}px)` }}>
              {liberada ? (
                <Link href={`/licao/${trilha.slug}/${i + 1}`} prefetch={false} aria-label={`${tema} (${estado})`}>
                  {bolinha}
                </Link>
              ) : (
                bolinha
              )}
              <span className={s.nome}>
                {tema}
                <small>{estado}</small>
              </span>
            </li>
          );
        })}
      </ol>
      <Abas />
    </main>
  );
}
