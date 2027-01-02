import { notFound } from "next/navigation";
import { buscarTrilha, subtrilhasDe } from "@/lib/trilhas";
import InicioAprendizado from "@/components/InicioAprendizado";
import SelecaoSubtrilhas from "@/components/SelecaoSubtrilhas";

export default async function PaginaAprender({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ etapa?: string }>;
}) {
  const trilha = buscarTrilha((await params).slug);
  if (!trilha) notFound();
  if (subtrilhasDe(trilha.slug).length > 0) {
    return <SelecaoSubtrilhas trilha={trilha} />;
  }
  const { etapa } = await searchParams;
  return <InicioAprendizado trilha={trilha} iniciarConclusao={etapa === "fim"} />;
}
