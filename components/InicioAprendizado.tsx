"use client";

import Link from "next/link";
import { useState } from "react";
import type { Trilha } from "@/lib/trilhas";
import SetaVoltar from "./SetaVoltar";
import s from "./InicioAprendizado.module.css";

type Etapa = "nome" | "nivel" | "introducao" | "teste" | "fim";
const niveis = ["Não sei nada", "Intermediário", "Avançado"];

export default function InicioAprendizado({
  trilha,
  iniciarConclusao = false,
}: {
  trilha: Trilha;
  iniciarConclusao?: boolean;
}) {
  const [etapa, setEtapa] = useState<Etapa>(iniciarConclusao ? "fim" : "nome");
  const [nome, setNome] = useState("");
  const [nivel, setNivel] = useState("");
  const [questao, setQuestao] = useState(0);
  const [resposta, setResposta] = useState<number | null>(null);

  const perguntas = [
    {
      pergunta: `Como começar a conhecer ${trilha.titulo}?`,
      opcoes: ["Estudar conceitos básicos e consultar fontes confiáveis.", "Presumir que todos os cursos e profissões são iguais.", "Evitar pesquisar sobre a área."],
    },
    {
      pergunta: "O que ajuda a comparar cursos de uma área?",
      opcoes: ["Pesquisar disciplinas, rotina e formação.", "Escolher apenas pelo nome.", "Ignorar duração e requisitos."],
    },
    {
      pergunta: "Onde conferir informações sobre formação e ingresso?",
      opcoes: ["Nos canais oficiais das instituições.", "Em publicações sem fonte.", "Presumindo que todas as regras são iguais."],
    },
  ];

  function responder(indice: number) {
    setResposta(indice);
    if (questao < perguntas.length - 1) {
      setQuestao(questao + 1);
      setResposta(null);
    } else {
      setEtapa("fim");
    }
  }

  return (
    <main className={s.pagina}>
      {etapa === "nivel" || etapa === "introducao" || etapa === "teste" || etapa === "fim" ? (
        <button
          type="button"
          className={s.voltar}
          aria-label={
            etapa === "nivel"
              ? "Voltar para informar o nome"
              : etapa === "introducao"
                ? "Voltar para o nível de conhecimento"
                : etapa === "fim"
                  ? "Voltar para a pergunta 3"
                  : questao > 0
                    ? `Voltar para a pergunta ${questao}`
                    : "Voltar para a introdução do teste"
          }
          onClick={() => {
            if (etapa === "nivel") setEtapa("nome");
            else if (etapa === "introducao") setEtapa("nivel");
            else if (etapa === "fim") {
              setQuestao(perguntas.length - 1);
              setResposta(null);
              setEtapa("teste");
            }
            else if (questao > 0) {
              setQuestao(questao - 1);
              setResposta(null);
            } else setEtapa("introducao");
          }}
        >
          <SetaVoltar />
        </button>
      ) : (
        <Link href={trilha.pai ? `/aprender/${trilha.pai}` : "/?selecionar=1"} className={s.voltar} aria-label="Voltar à escolha da trilha">
          <SetaVoltar />
        </Link>
      )}
      <p className={s.trilha}>{trilha.icone} {trilha.titulo}</p>
      {etapa === "nome" && <>
        <h1>Qual o seu nome?</h1>
        <label className={s.rotuloNome} htmlFor="nome-estudante">Seu nome</label>
        <input
          id="nome-estudante"
          className={s.campoNome}
          type="text"
          autoComplete="given-name"
          maxLength={60}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
        />
        <div className={s.base}>
          <button
            className="botao"
            disabled={!nome.trim()}
            onClick={() => {
              localStorage.setItem("trilhe:nome", nome.trim());
              setEtapa("nivel");
            }}
          >
            Continuar
          </button>
        </div>
      </>}
      {etapa === "nivel" && <>
        <h1>Antes de iniciarmos, qual é o seu nível de conhecimento?</h1>
        <p className={s.ajuda}>Escolha a opção que mais combina com você. Isso nos ajuda a conhecer seu ponto de partida.</p>
        <div className={s.opcoes}>{niveis.map((opcao) => (
          <button key={opcao} className={nivel === opcao ? s.selecionada : ""} onClick={() => setNivel(opcao)}>{opcao}</button>
        ))}</div>
        <div className={s.base}>
          <button className="botao" disabled={!nivel} onClick={() => setEtapa("introducao")}>Continuar</button>
        </div>
      </>}
      {etapa === "introducao" && <>
        <h1>Agora vamos testar o seu conhecimento</h1>
        <div className={s.ilustracao} aria-hidden="true">
          <svg viewBox="0 0 220 150" role="presentation">
            <path className={s.capa} d="M108 42C86 27 60 27 30 36v77c31-9 56-9 78 7z" />
            <path className={s.capa} d="M112 42c22-15 48-15 78-6v77c-31-9-56-9-78 7z" />
            <path className={s.dobra} d="M110 43v77" />
            <path className={s.linhaPagina} d="M48 53c18-5 34-4 49 2M48 68c18-5 34-4 49 2M48 83c18-5 34-4 49 2" />
            <path className={s.linhaPagina} d="M123 55c15-6 31-7 49-2M123 70c15-6 31-7 49-2M123 85c15-6 31-7 49-2" />
          </svg>
        </div>
        <p className={s.ajuda}>É rapidinho, leva cerca de 3 minutos.</p>
        <div className={s.base}>
          <button className="botao" onClick={() => setEtapa("teste")}>Vamos lá</button>
        </div>
      </>}
      {etapa === "teste" && <>
        <p className={s.progresso}>Pergunta {questao + 1} de {perguntas.length}</p>
        <h1>{perguntas[questao].pergunta}</h1>
        <div className={s.opcoes}>{perguntas[questao].opcoes.map((opcao, i) => (
          <button key={opcao} disabled={resposta !== null} onClick={() => responder(i)}>{opcao}</button>
        ))}</div>
      </>}
      {etapa === "fim" && <>
        <p className={s.progresso}>Diagnóstico concluído</p>
        <h1>Pronto para aprender?</h1>
        <p className={s.ajuda}>Vamos começar com uma lição curta sobre {trilha.titulo}.</p>
        <div className={s.base}>
          <Link className="botao" href={`/licao/${trilha.slug}/1`}>Começar a aprender</Link>
        </div>
      </>}
    </main>
  );
}
