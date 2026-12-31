"use client";
import Abas from "@/components/Abas";
import BarraStatus from "@/components/BarraStatus";
import { useProgresso } from "@/lib/progresso";
import { andamento } from "@/lib/resumo";
import { TRILHAS } from "@/lib/trilhas";
import s from "./progresso.module.css";

export default function Progresso() {
  const feitas = useProgresso()?.licoes_concluidas ?? [];
  return (
    <main className={s.tela}>
      <h1>Progresso</h1>
      <BarraStatus />
      {TRILHAS.map((t) => {
        const { concluidas, total } = andamento(t, feitas);
        return (
          <section key={t.slug} className={s.card}>
            <h2>{t.titulo}</h2>
            <progress value={concluidas} max={total} aria-label={t.titulo} />
            <p>{concluidas} de {total} lições</p>
          </section>
        );
      })}
      <Abas />
    </main>
  );
}
