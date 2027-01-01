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
        <span className={s.vidas}><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 1249 1024" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M1180.688845 170.07767c-30.141281-39.57555-60.379324-79.10272-60.379324-79.10272s-332.860376 56.750759-445.05561 198.168037C566.832385 93.055327 365.374448 31.563243 198.412071 170.07767c-59.508468 49.348486-179.976831 180.073593-160.479341 266.675347 48.864677 70.103879 3.822089 98.60021 44.02659 155.350969 25.06129 36.721079 57.37971 71.84559 87.037183 112.48552 126.709495 173.78408 375.145255 299.380815 417.962323 319.410494 47.655156-20.02968 326.232197-145.626414 494.742762-319.410494 210.02135-216.601149 199.184036-430.686492 99.035638-534.511836z" fill="#ab3636"></path><path d="M1105.843641 74.912501c-125.88702-130.434822-325.022675-83.505379-477.712696 86.263089-13.836928 15.385116-38.462791 13.449881-50.025818-3.725327C465.909893-9.221829 279.643549-54.554703 123.566867 74.912501-1.546059 178.786226-63.812237 392.823189 94.151299 609.424337c126.709495 173.78408 375.145255 299.380815 417.962324 319.410495 47.655156-20.02968 326.232197-145.626414 494.742761-319.410495 210.02135-216.601149 199.184036-430.686492 99.035638-534.511836z" fill="#ff4747"></path><path d="M1105.975943 385.266196m-52.049257-7.17614l-0.047928-0.006608q-52.049257-7.176141-44.873116-59.225398l8.154105-59.142526q7.176141-52.049257 59.225398-44.873117l0.047927 0.006608q52.049257 7.176141 44.873117 59.225398l-8.154105 59.142526q-7.176141 52.049257-59.225398 44.873117Z" fill="#ffffff"></path></g></svg> {progresso?.vidas_atuais ?? "–"}</span>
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
