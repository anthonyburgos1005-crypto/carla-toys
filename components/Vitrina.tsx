import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { obtenerProducto } from "@/lib/catalogo";

/** ancho: parte de la repisa que ocupa cada juguete (suma 100 con los espacios). */
const repisa: { slug: string; medidas: [number, number]; ancho: number; giro: number; movil: boolean }[] = [
  { slug: "mochila-mascota", medidas: [709, 900], ancho: 14.5, giro: -4, movil: true },
  { slug: "maymay-baby", medidas: [900, 534], ancho: 20, giro: 2, movil: false },
  { slug: "zooa-musical", medidas: [607, 900], ancho: 14, giro: -2, movil: true },
  { slug: "spider-man", medidas: [895, 900], ancho: 17.5, giro: 3, movil: true },
  { slug: "bebe-comedor", medidas: [665, 900], ancho: 11, giro: -3, movil: false },
  { slug: "dinosaurio-pista", medidas: [900, 315], ancho: 20, giro: 2, movil: false },
];

export function Vitrina() {
  return (
    <div className="relative">
      <div className="absolute inset-x-0 bottom-0 h-12 bg-azul sm:h-16" aria-hidden />
      <ul className="relative mx-auto flex w-[min(100%-2.5rem,84rem)] items-end justify-between gap-2 pb-5 sm:pb-7">
        {repisa.map((j, i) => (
          <li key={j.slug} className={`cae shrink grow basis-0 ${j.movil ? "" : "hidden md:block"}`} style={{ "--i": i, "--giro": `${j.giro}deg`, flexGrow: j.ancho } as CSSProperties}>
            <Link href={`/producto/${j.slug}`} className="block rounded-lg transition-transform duration-300 ease-salida hover:-translate-y-3 hover:-rotate-1">
              <Image src={`/recortes/${j.slug}.webp`} width={j.medidas[0]} height={j.medidas[1]} alt={obtenerProducto(j.slug)!.nombre} preload={j.movil} sizes={`(min-width: 768px) ${Math.ceil(j.ancho)}vw, 32vw`} quality={85} className="h-auto w-full" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
