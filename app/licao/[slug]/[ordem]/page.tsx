import Link from "next/link";
import { notFound } from "next/navigation";
import Arena from "@/components/Arena";
import { obterLicao } from "@/lib/server/licoes";
import { buscarTrilha } from "@/lib/trilhas";

export const dynamic = "force-dynamic";
export const maxDuration = 60; // a geração pela IA pode demorar

export default async function PaginaLicao({
  params,
}: {
  params: Promise<{ slug: string; ordem: string }>;
}) {
  const { slug, ordem } = await params;
  const trilha = buscarTrilha(slug);
  const numero = Number(ordem);
  if (!trilha || !Number.isInteger(numero) || numero < 1 || numero > trilha.temas.length) notFound();

  const licao = await obterLicao(trilha.slug, numero);
  if (!licao) {
    return (
      <main>
        <h1>Lição ainda não disponível</h1>
        <p style={{ margin: "12px 0 24px" }}>Não conseguimos preparar esta lição agora.</p>
        <Link className="botao" href={`/trilha/${slug}`}>Voltar ao mapa</Link>
      </main>
    );
  }
  return <Arena key={`${slug}:${numero}`} slug={trilha.slug} ordem={numero} licao={licao} />;
}
