"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Abas from "./Abas";
import { reiniciarProgresso } from "@/lib/progresso";
import { supabase } from "@/lib/supabase";
import s from "./Perfil.module.css";

export default function Perfil() {
  const [nome, setNome] = useState("Estudante");
  const [saindo, setSaindo] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const nomeSalvo = localStorage.getItem("trilhe:nome")?.trim();
    if (nomeSalvo) setNome(nomeSalvo);
  }, []);

  async function sair() {
    setSaindo(true);
    localStorage.removeItem("trilhe:nome");
    reiniciarProgresso();
    try {
      await supabase?.auth.signOut();
    } finally {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <main className={s.perfil}>
      <h1>Perfil</h1>
      <section className={s.cartao} aria-label="Informações do perfil">
        <span className={s.avatar} aria-hidden>{nome.charAt(0).toUpperCase()}</span>
        <div>
          <small>Seu nome</small>
          <strong>{nome}</strong>
        </div>
      </section>
      <button className={s.sair} onClick={sair} disabled={saindo}>
        {saindo ? "Saindo..." : "Sair"}
      </button>
      <Abas />
    </main>
  );
}
