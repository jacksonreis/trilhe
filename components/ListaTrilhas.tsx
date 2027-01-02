import Link from "next/link";
import Image from "next/image";
import { subtrilhasDe, TRILHAS_PRINCIPAIS } from "@/lib/trilhas";
import type { Slug } from "@/lib/tipos";
import s from "./ListaTrilhas.module.css";

/** Lista as trilhas principais ou as subtrilhas de uma trilha. */
export default function ListaTrilhas({ destino, pai }: { destino: "licao" | "mapa"; pai?: Slug }) {
  const trilhas = pai ? subtrilhasDe(pai) : TRILHAS_PRINCIPAIS;
  return (
    <ul className={s.lista}>
      {trilhas.map((t) => (
        <li key={t.slug}>
          <Link
            href={`/aprender/${t.slug}`}
            prefetch={false}
            className={s.card}
          >
            <span className={s.icone}>
              <Image
                src={t.imagem}
                alt=""
                width={88}
                height={88}
                className={s.imagem}
                aria-hidden="true"
              />
            </span>
            <span className={s.texto}>
              <strong>{t.titulo}</strong>
              <small>{t.descricao}</small>
            </span>
            <span className="icon-seguir" aria-hidden>›</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
