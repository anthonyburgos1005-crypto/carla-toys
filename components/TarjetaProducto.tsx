"use client";

import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { disponibilidadDe } from "@/lib/catalogo";
import { porcentajeDescuento, tieneOferta } from "@/lib/precio";
import type { Producto } from "@/lib/tipos";
import { useInterfaz } from "./Interfaz";
import { Estado, Precio } from "./Precio";

export function TarjetaProducto({ producto: p, prioridad = false }: { producto: Producto; prioridad?: boolean }) {
  const { agregar } = useInterfaz();
  const agotado = disponibilidadDe(p) === "agotado";
  const url = `/producto/${p.slug}`;
  const clasesBoton = "boton min-h-11 w-full bg-azul-fuerte px-2 text-base text-white hover:bg-noche";
  return (
    <article className="group flex h-full flex-col">
      <Link href={url} tabIndex={-1} aria-hidden className="relative block aspect-square overflow-hidden rounded-[1.75rem] bg-nube">
        <Image src={p.imagenes[0].src} alt="" fill sizes="(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw" preload={prioridad} className={`object-cover transition-transform duration-500 ease-salida group-hover:scale-[1.06] ${agotado ? "opacity-60 grayscale" : ""}`} />
        {tieneOferta(p) && <span className="absolute top-3 left-3 rounded-full bg-coral px-3 py-1 font-display font-semibold whitespace-nowrap text-noche max-sm:text-sm">Oferta −{porcentajeDescuento(p)}%</span>}
        {!tieneOferta(p) && p.novedad && <span className="absolute top-3 left-3 rounded-full bg-amarillo px-3 py-1 font-display font-semibold text-noche">Nuevo</span>}
      </Link>
      <div className="flex grow flex-col pt-4">
        <h3 className="text-lg leading-snug sm:text-xl"><Link href={url} className="hover:text-azul-fuerte">{p.nombre}</Link></h3>
        <div className="mt-2 mb-4 space-y-0.5"><Precio producto={p} /><Estado producto={p} /></div>
        <div className="mt-auto grid gap-2">
          {p.variantes.length > 0
            ? <Link href={url} className={clasesBoton}>Elegir opción</Link>
            : <button type="button" disabled={agotado} onClick={() => agregar(p, null, 1)} className={clasesBoton} aria-label={`Agregar al carrito: ${p.nombre}`}><Plus size={18} strokeWidth={3} aria-hidden className="shrink-0 max-sm:hidden" />{agotado ? "Agotado" : "Agregar al carrito"}</button>}
          <Link href={url} aria-label={`Ver producto: ${p.nombre}`} className="boton min-h-11 w-full bg-nube px-2 text-base text-noche hover:bg-amarillo">Ver producto</Link>
        </div>
      </div>
    </article>
  );
}

export const CUADRICULA = "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:gap-x-6 xl:grid-cols-4";
