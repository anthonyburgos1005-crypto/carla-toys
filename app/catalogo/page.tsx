import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalogo } from "@/components/Catalogo";

export const metadata: Metadata = { title: "Catálogo", description: "Todos los juguetes de CARLA TOYS: muñecas, mascotas, autos y superhéroes." };

export default function Pagina() {
  return (
    <div className="contenedor pt-8 pb-20 sm:pt-12">
      <h1 className="mb-7 text-5xl sm:text-6xl">Catálogo</h1>
      <Suspense fallback={<p className="min-h-screen text-tinta">Cargando juguetes…</p>}><Catalogo /></Suspense>
    </div>
  );
}
