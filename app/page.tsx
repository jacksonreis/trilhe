import Inicio from "@/components/Painel";

export default async function Pagina({
  searchParams,
}: {
  searchParams: Promise<{ selecionar?: string; inicio?: string }>;
}) {
  const { selecionar, inicio } = await searchParams;
  return <Inicio selecionarTrilha={selecionar === "1"} mostrarPainel={inicio === "1"} />;
}
