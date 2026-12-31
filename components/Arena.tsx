"use client";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Conclusao from "./Conclusao";
import Lembrete from "./Lembrete";
import { Blocos, Multipla } from "./Atividades";
import { concluirLicao, useProgresso } from "@/lib/progresso";
import { sincronizar } from "@/lib/supabase";
import type { Licao, Slug } from "@/lib/tipos";
import SetaVoltar from "./SetaVoltar";
import s from "./Arena.module.css";

type Etapa = 1 | 2 | 3 | 4 | 5;
const AVANCO: Record<Etapa, number> = { 1: 0, 2: 0, 3: 33, 4: 66, 5: 100 };

function explicacaoFormatada(texto: string) {
  return texto
    .split(/\n\s*\n/)
    .slice(0, 2)
    .map((paragrafo, indice) => (
      <p key={indice}>
        {paragrafo.split(/(\*\*[^*]+\*\*)/g).map((trecho, i) =>
          trecho.startsWith("**") && trecho.endsWith("**")
            ? <strong key={i}>{trecho.slice(2, -2)}</strong>
            : trecho
        )}
      </p>
    ));
}

export default function Arena({ slug, ordem, licao }: { slug: Slug; ordem: number; licao: Licao }) {
  const [etapa, setEtapa] = useState<Etapa>(1);
  const [resultado, setResultado] = useState<{ ganho: number; ofensiva: number } | null>(null);
  const progresso = useProgresso();
  const mapa = `/trilha/${slug}`;

  function terminar() {
    setResultado(concluirLicao(`${slug}:${ordem}`));
    sincronizar().catch((e) => console.error("Sincronização falhou", e));
  }

  if (resultado) return <Conclusao licao={licao} mapa={mapa} {...resultado} />;

  // só bloqueia quando a pessoa chega sem vidas ou zera antes de uma atividade
  if (progresso && progresso.vidas_atuais === 0 && etapa <= 2) return <SemVidas mapa={mapa} />;

  return (
    <main className={s.arena}>
      <div className={s.topo}>
        {!(ordem === 1 && (etapa === 1 || etapa === 3)) && (
          <Link href="/?selecionar=1" className={s.fechar} aria-label="Voltar à escolha da trilha">
            <SetaVoltar />
          </Link>
        )}
        {etapa === 1 && ordem === 1 && (
          <Link
            href={`/aprender/${slug}?etapa=fim`}
            className={s.voltar}
            aria-label="Voltar para Pronto para aprender"
          >
            <SetaVoltar />
          </Link>
        )}
        {etapa === 3 && ordem === 1 && (
          <button
            type="button"
            className={s.voltar}
            aria-label="Voltar para Autismo: entendendo o espectro"
            onClick={() => setEtapa(1)}
          >
            <SetaVoltar />
          </button>
        )}
        <div
          className={s.trilho}
          role="progressbar"
          aria-label="Progresso da lição"
          aria-valuenow={AVANCO[etapa]}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <motion.div className={s.barra} initial={false} animate={{ width: `${AVANCO[etapa]}%` }} />
        </div>
        <span className={s.vidas}>❤️ {progresso?.vidas_atuais ?? "–"}</span>
      </div>

      {etapa === 1 && (
        <section className={s.etapa}>
          <h1>{licao.titulo}</h1>
          {explicacaoFormatada(licao.explicacao.texto)}
          <p className={s.resumo}>{licao.explicacao.resumo}</p>
          <div className={s.base}>
            <button className="botao" onClick={() => setEtapa(2)}>Entendi, vamos praticar</button>
          </div>
        </section>
      )}
      {etapa === 2 && <Lembrete aoTerminar={() => setEtapa(3)} />}
      {etapa === 3 && (
        <Multipla
          key="quiz"
          enunciado={licao.atividade_quiz.pergunta}
          dados={licao.atividade_quiz}
          aoAcertar={() => setEtapa(4)}
        />
      )}
      {etapa === 4 && <Blocos dados={licao.atividade_blocos} aoAcertar={() => setEtapa(5)} />}
      {etapa === 5 && (
        <Multipla
          key="desafio"
          selo="Desafio real de trabalho"
          enunciado={licao.atividade_desafio.cenario}
          dados={licao.atividade_desafio}
          aoAcertar={terminar}
        />
      )}
    </main>
  );
}

export function SemVidas({ mapa }: { mapa: string }) {
  return (
    <main>
      <h1>Suas vidas de hoje acabaram</h1>
      <p style={{ margin: "12px 0 24px" }}>Elas voltam amanhã. Aproveite para revisar suas anotações.</p>
      <Link className="botao" href={mapa}>Voltar ao mapa</Link>
    </main>
  );
}
