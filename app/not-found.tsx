import Link from "next/link";
import { Simbolo } from "@/components/Logo";

export default function NoEncontrado() {
  return (
    <div className="contenedor grid min-h-[70vh] place-content-center justify-items-center py-16 text-center">
      <Simbolo className="h-44" />
      <h1 className="mt-8 text-5xl">Aquí falta una pieza</h1>
      <p className="mt-4 mb-7 max-w-[44ch] text-lg text-tinta">El enlace no existe o el juguete ya no está en la vitrina.</p>
      <Link href="/catalogo" className="boton bg-azul-fuerte text-white hover:bg-noche">Explorar catálogo</Link>
    </div>
  );
}
