"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import Abas from "./Abas";
import ListaTrilhas from "./ListaTrilhas";
import { useProgresso, type Progresso } from "@/lib/progresso";
import { andamento, nomeDaLicao, trilhaAtual } from "@/lib/resumo";
import { supabase, sincronizar } from "@/lib/supabase";
import s from "./Painel.module.css";

export default function Inicio({
  selecionarTrilha = false,
  mostrarPainel = false,
}: {
  selecionarTrilha?: boolean;
  mostrarPainel?: boolean;
}) {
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
  if (p.licoes_concluidas.length === 0 && !mostrarPainel) {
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
      async function entrarComGoogle() {
        if (!supabase) {
          setAviso("O acesso à conta ainda não está configurado.");
          return;
        }
        setEnviando(true);
        setAviso("");
        try {
          const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
              redirectTo: `${window.location.origin}/?inicio=1`,
            },
          });
          if (error) throw error;
        } catch {
          setAviso("Não foi possível iniciar o acesso com Google. Tente novamente.");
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
              <button type="button" className={`botao ${s.google}`} onClick={entrarComGoogle} disabled={enviando}>
                <span className={s.googleMarca} aria-hidden>G</span>
                Continuar com Google
              </button>
              <button type="button" className="link" onClick={() => setEntrar(false)}>Voltar</button>
            </form>
          ) : (
            <div className={s.acoes}>
              <button className="botao" onClick={() => setBoasVindas(false)}>Começar</button>
              <button className={`botao ${s.google}`} onClick={entrarComGoogle} disabled={enviando}>
                <span className={s.googleMarca} aria-hidden>G</span>
                Cadastrar ou entrar com Google
              </button>
              {aviso && <p role="status">{aviso}</p>}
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
        <span className={s.pilula} title="Vidas de hoje"><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 1249 1024" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M1180.688845 170.07767c-30.141281-39.57555-60.379324-79.10272-60.379324-79.10272s-332.860376 56.750759-445.05561 198.168037C566.832385 93.055327 365.374448 31.563243 198.412071 170.07767c-59.508468 49.348486-179.976831 180.073593-160.479341 266.675347 48.864677 70.103879 3.822089 98.60021 44.02659 155.350969 25.06129 36.721079 57.37971 71.84559 87.037183 112.48552 126.709495 173.78408 375.145255 299.380815 417.962323 319.410494 47.655156-20.02968 326.232197-145.626414 494.742762-319.410494 210.02135-216.601149 199.184036-430.686492 99.035638-534.511836z" fill="#ab3636"></path><path d="M1105.843641 74.912501c-125.88702-130.434822-325.022675-83.505379-477.712696 86.263089-13.836928 15.385116-38.462791 13.449881-50.025818-3.725327C465.909893-9.221829 279.643549-54.554703 123.566867 74.912501-1.546059 178.786226-63.812237 392.823189 94.151299 609.424337c126.709495 173.78408 375.145255 299.380815 417.962324 319.410495 47.655156-20.02968 326.232197-145.626414 494.742761-319.410495 210.02135-216.601149 199.184036-430.686492 99.035638-534.511836z" fill="#ff4747"></path><path d="M1105.975943 385.266196m-52.049257-7.17614l-0.047928-0.006608q-52.049257-7.176141-44.873116-59.225398l8.154105-59.142526q7.176141-52.049257 59.225398-44.873117l0.047927 0.006608q52.049257 7.176141 44.873117 59.225398l-8.154105 59.142526q-7.176141 52.049257-59.225398 44.873117Z" fill="#ffffff"></path></g></svg> {p.vidas_atuais}</span>
      </header>

      <h2 className={s.saudacao}>Olá, <strong>{nome}</strong>. <br />Aprenda algo novo hoje</h2>
      <div className={s.metricas}>
        <Link href="/progresso" className={s.metrica}>
          <span className={`${s.metricaIcone} ${s.xpIcone}`} aria-hidden>✦</span>
          <strong>{p.xp_total}</strong>
          <small>XP total</small>
        </Link>
        <div className={s.metrica}>
          <span className={`${s.metricaIcone} ${s.fogoIcone}`} aria-hidden>🔥</span>
          <strong>{p.ofensiva_dias}</strong>
          <small>{p.ofensiva_dias === 1 ? "dia seguido" : "dias seguidos"}</small>
        </div>
        <div className={s.metrica}>
          <span className={`${s.metricaIcone} ${s.vidaIcone}`} aria-hidden><svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 1249 1024" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M1180.688845 170.07767c-30.141281-39.57555-60.379324-79.10272-60.379324-79.10272s-332.860376 56.750759-445.05561 198.168037C566.832385 93.055327 365.374448 31.563243 198.412071 170.07767c-59.508468 49.348486-179.976831 180.073593-160.479341 266.675347 48.864677 70.103879 3.822089 98.60021 44.02659 155.350969 25.06129 36.721079 57.37971 71.84559 87.037183 112.48552 126.709495 173.78408 375.145255 299.380815 417.962323 319.410494 47.655156-20.02968 326.232197-145.626414 494.742762-319.410494 210.02135-216.601149 199.184036-430.686492 99.035638-534.511836z" fill="#ab3636"></path><path d="M1105.843641 74.912501c-125.88702-130.434822-325.022675-83.505379-477.712696 86.263089-13.836928 15.385116-38.462791 13.449881-50.025818-3.725327C465.909893-9.221829 279.643549-54.554703 123.566867 74.912501-1.546059 178.786226-63.812237 392.823189 94.151299 609.424337c126.709495 173.78408 375.145255 299.380815 417.962324 319.410495 47.655156-20.02968 326.232197-145.626414 494.742761-319.410495 210.02135-216.601149 199.184036-430.686492 99.035638-534.511836z" fill="#ff4747"></path><path d="M1105.975943 385.266196m-52.049257-7.17614l-0.047928-0.006608q-52.049257-7.176141-44.873116-59.225398l8.154105-59.142526q7.176141-52.049257 59.225398-44.873117l0.047927 0.006608q52.049257 7.176141 44.873117 59.225398l-8.154105 59.142526q-7.176141 52.049257-59.225398 44.873117Z" fill="#ffffff"></path></g></svg></span>
          <strong>{p.vidas_atuais}</strong>
          <small>vidas</small>
        </div>
      </div>

      <section className={s.destaque}>
        <div className={s.destaqueTopo}>
          <span className={s.alvo} aria-hidden>◎</span>
          <small>Trilha atual</small>
        </div>
        <strong>{trilha.titulo}</strong>
        <p>{concluidas} de {total} lições concluídas</p>
        <div className={s.progressoTrilha} role="img" aria-label={`${concluidas} de ${total} lições concluídas`}>
          <span style={{ width: `${(concluidas / total) * 100}%` }} />
        </div>
        <div className={s.destaqueRodape}>
          <small>{Math.round((concluidas / total) * 100)}% concluído</small>
          <Link href={destino} prefetch={false} className={s.comecar}>
            {proxima ? "Continuar" : "Ver mapa"} <span aria-hidden>›</span>
          </Link>
        </div>
      </section>

      <div className={s.tituloAtividades}>
        <h2>Atividades recentes</h2>
        <span>{historico.length} {historico.length === 1 ? "lição" : "lições"}</span>
      </div>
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
