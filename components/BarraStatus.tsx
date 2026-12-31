"use client";
import { useProgresso } from "@/lib/progresso";
import s from "./BarraStatus.module.css";

export default function BarraStatus() {
  const p = useProgresso();
  return (
    <div className={s.barra}>
      <span title="Ofensiva: dias seguidos">
        <span aria-hidden>🔥</span> {p?.ofensiva_dias ?? "–"}
        <span className={s.oculto}> dias de ofensiva</span>
      </span>
      <span title="Pontos de XP">
        <span aria-hidden>⚡</span> {p?.xp_total ?? "–"} XP
      </span>
      <span title="Vidas de hoje">
        <span aria-hidden>❤️</span> {p?.vidas_atuais ?? "–"}
        <span className={s.oculto}> vidas</span>
      </span>
    </div>
  );
}
