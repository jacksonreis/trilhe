"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useRef } from "react";
import s from "./Abas.module.css";

const ABAS = [
  { href: "/?inicio=1", nome: "Início", icone: "M4 11.5 12 4l8 7.500V20h-5.500v-5h-5v5H4z" },
  { href: "/trilhas", nome: "Trilhas", icone: "M5 4h6v6H5zM13 14h6v6h-6zM8 10v7h5" },
  { href: "/progresso", nome: "Progresso", icone: "M5 20v-7M12 20V4M19 20v-11" },
  { href: "/perfil", nome: "Perfil", icone: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0" },
];

export default function Abas() {
  const rota = usePathname();
  const router = useRouter();
  const arrasto = useRef<{ x: number; indice: number } | null>(null);
  const navegouArrastando = useRef(false);
  return (
    <nav
      className={s.nav}
      aria-label="Principal"
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        const link = (e.target as HTMLElement).closest("a");
        if (!link) return;
        arrasto.current = { x: e.clientX, indice: ABAS.findIndex((a) => link.getAttribute("href") === a.href) };
        navegouArrastando.current = false;
      }}
      onPointerUp={(e) => {
        const inicio = arrasto.current;
        arrasto.current = null;
        if (!inicio || inicio.indice < 0) return;
        const deslocamento = e.clientX - inicio.x;
        if (Math.abs(deslocamento) < 32) return;
        const larguraAba = e.currentTarget.clientWidth / ABAS.length;
        const passos = Math.max(1, Math.round(Math.abs(deslocamento) / larguraAba));
        const indice = Math.max(0, Math.min(ABAS.length - 1, inicio.indice + (deslocamento < 0 ? passos : -passos)));
        if (indice === inicio.indice) return;
        navegouArrastando.current = true;
        router.push(ABAS[indice].href);
      }}
      onPointerCancel={() => { arrasto.current = null; }}
    >
      {ABAS.map((a) => {
        const ativa = a.href.startsWith("/?") ? rota === "/" : rota.startsWith(a.href.replace(/s$/, ""));
        return (
          <Link
            key={a.href}
            href={a.href}
            className={ativa ? s.ativa : undefined}
            aria-current={ativa ? "page" : undefined}
            onClick={(e) => {
              if (navegouArrastando.current) {
                e.preventDefault();
                navegouArrastando.current = false;
              }
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d={a.icone} />
            </svg>
            {a.nome}
          </Link>
        );
      })}
    </nav>
  );
}
