"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { perderVida, useProgresso } from "@/lib/progresso";
import { tocar } from "@/lib/som";
import type { Escolha, Licao } from "@/lib/tipos";
import { useRouter } from "next/navigation";
import s from "./Arena.module.css";

function embaralhar<T>(lista: T[]) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function useVerificacao() {
  const [acertou, setAcertou] = useState<boolean | null>(null);
  return {
    acertou,
    verificar(certo: boolean) {
      setAcertou(certo);
      tocar(certo);
      if (!certo) perderVida();
    },
    tentarDeNovo: () => setAcertou(null),
  };
}

function Banner(props: {
  acertou: boolean;
  explicacao: string;
  aoAcertar: () => void;
  aoRepetir: () => void;
}) {
  const vidas = useProgresso()?.vidas_atuais;
  const router = useRouter();
  const acabou = !props.acertou && vidas === 0;
  return (
    <motion.div
      role="status"
      className={`${s.banner} ${props.acertou ? s.certo : s.errado}`}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      transition={{ type: "tween", duration: 0.22 }}
    >
      <strong>{props.acertou ? "Mandou bem!" : "Não foi dessa vez"}</strong>
      <p>{props.explicacao}</p>
      <button
        className="botao"
        autoFocus
        onClick={
          props.acertou ? props.aoAcertar : acabou ? () => router.push("/") : props.aoRepetir
        }
      >
        {props.acertou ? "Continuar" : acabou ? "Acabaram as vidas de hoje" : "Tentar de novo"}
      </button>
    </motion.div>
  );
}

export function Multipla({
  enunciado,
  selo,
  dados,
  aoAcertar,
}: {
  enunciado: string;
  selo?: string;
  dados: Escolha;
  aoAcertar: () => void;
}) {
  // a ordem muda a cada vez, para a resposta não ficar sempre na mesma posição
  const [ordem] = useState(() => embaralhar(dados.opcoes.map((_, i) => i)));
  const [marcada, setMarcada] = useState<number | null>(null);
  const v = useVerificacao();
  const travado = v.acertou !== null;

  return (
    <section className={s.etapa}>
      {selo && <p className={s.selo}>{selo}</p>}
      <h2 className={selo ? s.cenario : s.enunciado}>{enunciado}</h2>
      <div className={s.opcoes}>
        {ordem.map((i) => (
          <button
            key={i}
            className={`${s.opcao} ${marcada === i ? s.marcada : ""}`}
            aria-pressed={marcada === i}
            disabled={travado}
            onClick={() => setMarcada(i)}
          >
            {dados.opcoes[i]}
          </button>
        ))}
      </div>
      {travado ? (
        <>
          <div className={s.espaco} />
          <Banner
            acertou={v.acertou!}
            explicacao={dados.explicacao_feedback}
            aoAcertar={aoAcertar}
            aoRepetir={() => {
              setMarcada(null);
              v.tentarDeNovo();
            }}
          />
        </>
      ) : (
        <div className={s.base}>
          <button
            className="botao"
            disabled={marcada === null}
            onClick={() => v.verificar(marcada === dados.indice_correto)}
          >
            Verificar
          </button>
        </div>
      )}
    </section>
  );
}

export function Blocos({
  dados,
  aoAcertar,
}: {
  dados: Licao["atividade_blocos"];
  aoAcertar: () => void;
}) {
  const [banco] = useState(() => embaralhar(dados.blocos_embaralhados));
  const [escolhidos, setEscolhidos] = useState<number[]>([]); // índices do banco
  const v = useVerificacao();
  const travado = v.acertou !== null;

  const verificar = () =>
    v.verificar(
      JSON.stringify(escolhidos.map((i) => banco[i])) === JSON.stringify(dados.ordem_correta),
    );

  return (
    <section className={s.etapa}>
      <h2 className={s.enunciado}>{dados.enunciado}</h2>
      <div className={s.resposta} aria-label="Sua resposta">
        {escolhidos.map((i) => (
          <motion.button
            layoutId={`bloco-${i}`}
            key={i}
            className={s.bloco}
            disabled={travado}
            onClick={() => setEscolhidos(escolhidos.filter((x) => x !== i))}
          >
            {banco[i]}
          </motion.button>
        ))}
      </div>
      <div className={s.banco} aria-label="Blocos disponíveis">
        {banco.map((bloco, i) =>
          escolhidos.includes(i) ? null : (
            <motion.button
              layoutId={`bloco-${i}`}
              key={i}
              className={s.bloco}
              disabled={travado}
              onClick={() => setEscolhidos([...escolhidos, i])}
            >
              {bloco}
            </motion.button>
          ),
        )}
      </div>
      {travado ? (
        <>
          <div className={s.espaco} />
          <Banner
            acertou={v.acertou!}
            explicacao={
              v.acertou
                ? "Código montado na ordem certa."
                : `A ordem correta é: ${dados.ordem_correta.join(" ")}`
            }
            aoAcertar={aoAcertar}
            aoRepetir={() => {
              setEscolhidos([]);
              v.tentarDeNovo();
            }}
          />
        </>
      ) : (
        <div className={s.base}>
          <button className="botao" disabled={!escolhidos.length} onClick={verificar}>
            Verificar
          </button>
        </div>
      )}
    </section>
  );
}
