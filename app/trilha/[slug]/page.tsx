import { notFound } from "next/navigation";
import { buscarTrilha } from "@/lib/trilhas";
import { geminiAtivo } from "@/lib/server/licoes";
import Mapa from "@/components/Mapa";

export const dynamic = "force-dynamic";

export default async function PaginaTrilha({ params }: { params: Promise<{ slug: string }> }) {
  const trilha = buscarTrilha((await params).slug);
  if (!trilha) notFound();
  return <Mapa trilha={trilha} iaAtiva={geminiAtivo()} />;
}
