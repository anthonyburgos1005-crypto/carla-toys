import type { Metadata } from "next";
import { PanelVentas } from "@/components/PanelVentas";

export const metadata: Metadata = { title: "Panel de ventas", robots: { index: false, follow: false } };

export default function Pagina() {
  return (
    <div className="contenedor max-w-3xl pt-8 pb-40 sm:pt-12">
      <h1 className="text-4xl sm:text-5xl">Panel de ventas</h1>
      <p className="mt-3 mb-7 max-w-[60ch] text-lg text-tinta">Marca lo que vendiste. Lo que llega a cero sale solo del catálogo.</p>
      <PanelVentas />
    </div>
  );
}
