import type { Metadata } from "next";
import { FormularioPedido } from "@/components/FormularioPedido";

export const metadata: Metadata = { title: "Completa tu pedido", robots: { index: false } };

export default function Pagina() {
  return (
    <div className="contenedor pt-8 pb-20 sm:pt-12">
      <h1 className="mb-9 text-5xl sm:text-6xl">Completa tu pedido</h1>
      <FormularioPedido />
    </div>
  );
}
