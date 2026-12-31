import Link from "next/link";
import Image from "next/image";
import { TRILHAS } from "@/lib/trilhas";
import s from "./ListaTrilhas.module.css";

/** Os 3 cards. Na primeira visita levam direto à lição; depois, ao mapa. */
export default function ListaTrilhas({ destino }: { destino: "licao" | "mapa" }) {
  return (
    <ul className={s.lista}>
      {TRILHAS.map((t) => (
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
