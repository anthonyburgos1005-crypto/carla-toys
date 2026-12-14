import type { Metadata } from "next";
import Link from "next/link";
import { CUADRICULA, TarjetaProducto } from "@/components/TarjetaProducto";
import { BotonWhatsapp, IconoWhatsapp } from "@/components/Whatsapp";
import { obtenerOfertas } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Ofertas" };

export default function Pagina() {
  const ofertas = obtenerOfertas();
  return (
    <div className="contenedor pt-8 pb-20 sm:pt-12">
      <h1 className="mb-7 text-5xl sm:text-6xl">Ofertas</h1>
      {ofertas.length > 0 ? (
        <ul className={CUADRICULA}>{ofertas.map((p) => <li key={p.id}><TarjetaProducto producto={p} /></li>)}</ul>
      ) : (
        <div className="rounded-[2rem] bg-amarillo px-7 py-14 sm:px-14 sm:py-20">
          <h2 className="max-w-[18ch] text-4xl sm:text-5xl">Hoy no hay promociones activas</h2>
          <p className="mt-4 mb-7 max-w-[52ch] text-lg">Aquí solo publicamos rebajas reales, con el precio anterior a la vista. Mientras tanto, mira todo lo que hay en la vitrina.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/catalogo" className="boton bg-noche text-white hover:bg-azul-fuerte">Explorar catálogo</Link>
            <BotonWhatsapp mensaje="Hola, CARLA TOYS. ¿Tienen alguna promoción?" className="boton bg-white text-noche hover:bg-turquesa"><IconoWhatsapp />Preguntar por promociones</BotonWhatsapp>
          </div>
        </div>
      )}
    </div>
  );
}
