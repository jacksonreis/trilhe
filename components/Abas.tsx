"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import s from "./Abas.module.css";

const ABAS = [
  { href: "/?inicio=1", nome: "Início", icone: "M4 11.5 12 4l8 7.500V20h-5.500v-5h-5v5H4z" },
  { href: "/trilhas", nome: "Trilhas", icone: "M5 4h6v6H5zM13 14h6v6h-6zM8 10v7h5" },
  { href: "/progresso", nome: "Progresso", icone: "M5 20v-7M12 20V4M19 20v-11" },
  { href: "/perfil", nome: "Perfil", icone: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21a8 8 0 0 1 16 0" },
];

export default function Abas() {
  const rota = usePathname();
  return (
    <nav className={s.nav} aria-label="Principal">
      {ABAS.map((a) => {
        const ativa = a.href === "/" ? rota === "/" : rota.startsWith(a.href.replace(/s$/, ""));
        return (
          <Link key={a.href} href={a.href} className={ativa ? s.ativa : undefined} aria-current={ativa ? "page" : undefined}>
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
