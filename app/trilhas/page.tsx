import Abas from "@/components/Abas";
import ListaTrilhas from "@/components/ListaTrilhas";

export default function Trilhas() {
  return (
    <main style={{ paddingBottom: 110 }}>
      <h1 style={{ margin: "8px 0 20px" }}>Trilhas</h1>
      <ListaTrilhas destino="mapa" />
      <Abas />
    </main>
  );
}
