"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import Abas from "./Abas";
import ListaTrilhas from "./ListaTrilhas";
import { dia, useProgresso, XP_POR_LICAO, type Progresso } from "@/lib/progresso";
import { andamento, nomeDaLicao, trilhaAtual } from "@/lib/resumo";
import { supabase, sincronizar } from "@/lib/supabase";
import s from "./Painel.module.css";

export default function Inicio({ selecionarTrilha = false }: { selecionarTrilha?: boolean }) {
  const p = useProgresso();
  const [boasVindas, setBoasVindas] = useState(true);
  const [entrar, setEntrar] = useState(false);
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);
  if (!p) return <main aria-busy="true" />;
  if (selecionarTrilha) {
    return (
      <main className={s.boasVindas}>
        <Image src="/logo/logo-trilhe.png" alt="Trilhe" width={180} height={60} className="trilhe-logo" />
        <h1>O que você quer aprender em 5 minutos por dia?</h1>
        <ListaTrilhas destino="licao" />
        <p className={s.nota}>Sem cadastro para começar.</p>
      </main>
    );
  }
  if (p.licoes_concluidas.length === 0) {
    if (boasVindas) {
      async function autenticar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!supabase) {
          setAviso("O acesso à conta ainda não está configurado.");
          return;
        }
        const dados = new FormData(e.currentTarget);
        setEnviando(true);
        setAviso("");
        try {
          const { error } = await supabase.auth.signInWithPassword({
            email: String(dados.get("email")),
            password: String(dados.get("senha")),
          });
          if (error) setAviso("E-mail ou senha incorretos.");
          else await sincronizar();
        } catch {
          setAviso("Sem conexão com o servidor. Tente de novo.");
        } finally {
          setEnviando(false);
        }
      }
      return (
        <main className={`${s.boasVindas} ${s.apresentacao}`}>
          <div className={s.apresentacaoConteudo}>
            <Image src="/logo/logo-trilhe.png" alt="Trilhe" width={220} height={74} className={`trilhe-logo ${s.marca}`} />
            <h1>Aprender, entender e praticar.</h1>
          </div>
          {entrar ? (
            <form className={s.acesso} onSubmit={autenticar}>
              <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
              <label>Senha<input name="senha" type="password" autoComplete="current-password" required /></label>
              <p role="status">{aviso}</p>
              <button className="botao" disabled={enviando}>{enviando ? "Aguarde…" : "Entrar"}</button>
              <button type="button" className="link" onClick={() => setEntrar(false)}>Voltar</button>
            </form>
          ) : (
            <div className={s.acoes}>
              <button className="botao" onClick={() => setBoasVindas(false)}>Começar</button>
              <button className={`botao ${s.botaoSecundario}`} onClick={() => setEntrar(true)}>Já tenho uma conta</button>
            </div>
          )}
        </main>
      );
    }
    return (
      <main className={s.boasVindas}>
        <Image src="/logo/logo-trilhe.png" alt="Trilhe" width={180} height={60} className="trilhe-logo" />
        <h1>O que você quer aprender em 5 minutos por dia?</h1>
        <ListaTrilhas destino="licao" />
        <p className={s.nota}>Sem cadastro para começar.</p>
      </main>
    );
  }
  return <Painel p={p} />;
}

function Painel({ p }: { p: Progresso }) {
  const [nome, setNome] = useState("Estudante");
  const [tudo, setTudo] = useState(false);

  useEffect(() => {
    const nomeSalvo = localStorage.getItem("trilhe:nome")?.trim();
    if (nomeSalvo) setNome(nomeSalvo);
    supabase?.auth.getSession().then(({ data }) => {
      const email = data.session?.user.email;
      if (email && !localStorage.getItem("trilhe:nome")) setNome(email.split("@")[0]);
    });
  }, []);

  const trilha = trilhaAtual(p.licoes_concluidas);
  const { total, concluidas, proxima } = andamento(trilha, p.licoes_concluidas);
  const destino = proxima ? `/licao/${trilha.slug}/${proxima}` : `/trilha/${trilha.slug}`;

  const semana = Array.from({ length: 7 }, (_, i) => p.xp_por_dia[dia(i - 6)] ?? 0);
  const teto = Math.max(XP_POR_LICAO, ...semana);
  const pontos = semana.map((xp, i) => `${4 + i * 22},${44 - (xp / teto) * 38}`).join(" ");

  const historico = [...p.licoes_concluidas].reverse();
  const visiveis = tudo ? historico : historico.slice(0, 3);

  return (
    <main className={s.painel}>
      <header className={s.cabecalho}>
        <span className={s.avatar} aria-hidden>{nome[0].toUpperCase()}</span>
        <div>
          <small>Bem-vindo de volta</small>
          <strong>{nome}</strong>
        </div>
        <span className={s.pilula} title="Vidas de hoje">❤️ {p.vidas_atuais}</span>
      </header>

      <h2>Olá, {nome}. <br /> Aprenda algo novo hoje</h2>
      <div className={s.dupla}>
        <Link href={destino} prefetch={false} className={s.card}>
          <span className={s.titulo}>
            <strong>{proxima ? "Continue sua trilha" : "Revise a trilha"}</strong>
            <span aria-hidden>›</span>
          </span>
          <small>{trilha.titulo}</small>
          <span className={s.colunas} aria-label={`${concluidas} de ${total} lições`} role="img">
            {Array.from({ length: total }, (_, i) => (
              <i key={i} className={i < concluidas ? s.cheia : ""} />
            ))}
          </span>
        </Link>
        <Link href="/progresso" className={s.card}>
          <span className={s.titulo}>
            <strong>XP</strong>
            <span aria-hidden>›</span>
          </span>
          <span className={s.numeros}>
            <span><b>{p.xp_total}</b><small>total</small></span>
            <span><b>{p.ofensiva_dias}</b><small>{p.ofensiva_dias === 1 ? "dia 🔥" : "dias 🔥"}</small></span>
          </span>
          <svg viewBox="0 0 140 48" role="img" aria-label="XP nos últimos 7 dias">
            <polyline points={pontos} />
          </svg>
        </Link>
      </div>

      <section className={s.destaque}>
        <div>
          <small>Trilha atual</small>
          <strong>{trilha.titulo}</strong>
          <p>{concluidas} de {total} lições concluídas</p>
          <Link href={destino} prefetch={false} className={s.comecar}>
            {proxima ? "Começar agora" : "Ver mapa"}
          </Link>
        </div>
        <div className={s.anel} style={{ "--parte": `${(concluidas / total) * 360}deg` } as React.CSSProperties}>
          <span aria-hidden>{trilha.icone}</span>
        </div>
      </section>

      <h2>Atividades recentes</h2>
      <p className={s.sub}>{historico.length} {historico.length === 1 ? "lição" : "lições"}</p>
      <ul className={s.atividades}>
        {visiveis.map((id) => {
          const l = nomeDaLicao(id);
          return l ? (
            <li key={id}>
              <Link href={`/licao/${l.trilha.slug}/${l.ordem}`} prefetch={false}>
                <span className={s.sigla} aria-hidden>{l.trilha.icone}</span>
                <span>
                  <strong>{l.tema}</strong>
                  <small>{l.trilha.titulo}</small>
                </span>
                <span aria-hidden>›</span>
              </Link>
            </li>
          ) : null;
        })}
      </ul>
      {historico.length > 3 && (
        <button className="link" onClick={() => setTudo(!tudo)}>
          {tudo ? "Mostrar menos" : "Mostrar todas"}
        </button>
      )}
      <Abas />
    </main>
  );
}
