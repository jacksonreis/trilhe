import Inicio from "@/components/Painel";

export default async function Pagina({
  searchParams,
}: {
  searchParams: Promise<{ selecionar?: string }>;
}) {
  const { selecionar } = await searchParams;
  return <Inicio selecionarTrilha={selecionar === "1"} />;
}
