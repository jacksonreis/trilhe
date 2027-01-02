import Link from "next/link";
import ListaTrilhas from "./ListaTrilhas";
import SetaVoltar from "./SetaVoltar";
import s from "./SelecaoSubtrilhas.module.css";
import type { Trilha } from "@/lib/trilhas";

export default function SelecaoSubtrilhas({ trilha }: { trilha: Trilha }) {
  return (
    <main className={s.pagina}>
      <Link
        href={trilha.pai ? `/aprender/${trilha.pai}` : "/?selecionar=1"}
        className={s.voltar}
        aria-label={`Voltar para ${trilha.pai ? "a trilha anterior" : "a escolha da trilha"}`}
      >
        <SetaVoltar />
      </Link>
      <p className={s.trilha}>{trilha.icone} {trilha.titulo}</p>
      <h1>{trilha.slug === "ensino-superior" ? "Qual área você quer conhecer?" : "Qual curso você quer conhecer?"}</h1>
      <p className={s.ajuda}>
        {trilha.slug === "ensino-superior"
          ? "Escolha uma área para ver cursos e aprender sobre possibilidades de carreira."
          : "Escolha uma trilha para conhecer os estudos e as possibilidades dessa profissão."}
      </p>
      <ListaTrilhas destino="licao" pai={trilha.slug} />
    </main>
  );
}
