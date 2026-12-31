"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { sincronizar, supabase } from "@/lib/supabase";
import type { Licao } from "@/lib/tipos";
import s from "./Conclusao.module.css";

const CONFETES = Array.from({ length: 24 }, (_, i) => ({
  angulo: (i / 24) * Math.PI * 2,
  raio: 90 + (i % 3) * 45,
  cor: ["#111113", "#1f9d55", "#ffc233", "#f07a8c"][i % 4],
}));

export default function Conclusao({
  licao,
  mapa,
  ganho,
  ofensiva,
}: {
  licao: Licao;
  mapa: string;
  ganho: number;
  ofensiva: number;
}) {
  const [logado, setLogado] = useState(false);
  const [cadastro, setCadastro] = useState(false);

  useEffect(() => {
    supabase?.auth.getSession().then(({ data }) => setLogado(Boolean(data.session)));
  }, []);

  return (
    <main className={s.tela}>
      <div className={s.festa} aria-hidden>
        {CONFETES.map((c, i) => (
          <motion.i
            key={i}
            style={{ background: c.cor }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(c.angulo) * c.raio, y: Math.sin(c.angulo) * c.raio, opacity: 0 }}
            transition={{ duration: 1.3, ease: "easeOut" }}
          />
        ))}
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
          🏆
        </motion.span>
      </div>
      <h1>Lição concluída!</h1>
      <p>Você praticou: <strong>{licao.titulo}</strong></p>
      <p className={s.resumo}>{licao.atividade_desafio.explicacao_feedback}</p>
      <div className={s.ganhos}>
        <span>⚡ {ganho ? `+${ganho} XP` : "Revisão feita"}</span>
        <span>🔥 {ofensiva} {ofensiva === 1 ? "dia seguido!" : "dias seguidos!"}</span>
      </div>

      {!logado &&
        (cadastro ? (
          <Cadastro aoEntrar={() => { setLogado(true); setCadastro(false); }} />
        ) : (
          <button className="botao" onClick={() => setCadastro(true)}>
            Criar conta gratuita
          </button>
        ))}
      {logado && <p role="status">Progresso salvo na sua conta.</p>}
      <Link className={logado ? "botao" : s.depois} href={mapa}>
        {logado ? "Continuar" : "Agora não, continuar"}
      </Link>
    </main>
  );
}

function Cadastro({ aoEntrar }: { aoEntrar: () => void }) {
  const [criando, setCriando] = useState(true);
  const [aviso, setAviso] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (!supabase) {
    return <p role="status">O cadastro ainda não está configurado. Seu progresso fica salvo neste aparelho.</p>;
  }

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const campos = new FormData(e.currentTarget);
    const email = String(campos.get("email"));
    const password = String(campos.get("senha"));
    setEnviando(true);
    setAviso("");
    try {
      const { data, error } = criando
        ? await supabase!.auth.signUp({ email, password })
        : await supabase!.auth.signInWithPassword({ email, password });
      if (error) {
        setAviso(criando ? "Não deu para criar a conta. Se já tem uma, toque em Entrar." : "E-mail ou senha incorretos.");
      } else if (!data.session) {
        setAviso("Confirme pelo link no seu e-mail e depois toque em Entrar.");
        setCriando(false);
      } else {
        await sincronizar();
        aoEntrar();
      }
    } catch {
      setAviso("Sem conexão com o servidor. Tente de novo.");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className={s.form} onSubmit={enviar}>
      <label>E-mail<input name="email" type="email" autoComplete="email" required /></label>
      <label>
        Senha
        <input name="senha" type="password" minLength={8} required autoComplete={criando ? "new-password" : "current-password"} />
      </label>
      <p role="status">{aviso}</p>
      <button className="botao" disabled={enviando}>
        {enviando ? "Aguarde…" : criando ? "Criar conta" : "Entrar"}
      </button>
      <button type="button" className="link" onClick={() => setCriando(!criando)}>
        {criando ? "Já tenho conta: Entrar" : "Quero criar uma conta"}
      </button>
    </form>
  );
}
