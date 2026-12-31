import { notFound } from "next/navigation";
import { buscarTrilha } from "@/lib/trilhas";
import InicioAprendizado from "@/components/InicioAprendizado";

export default async function PaginaAprender({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ etapa?: string }>;
}) {
  const trilha = buscarTrilha((await params).slug);
  if (!trilha) notFound();
  const { etapa } = await searchParams;
  return <InicioAprendizado trilha={trilha} iniciarConclusao={etapa === "fim"} />;
}
