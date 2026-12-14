import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { enVenta, obtenerProducto } from "@/lib/catalogo";

/** Se muestran los seis primeros que sigan en venta. ancho: parte de la repisa que ocupa cada juguete (suma 100 con los espacios). */
const candidatos: { slug: string; medidas: [number, number]; ancho: number; giro: number }[] = [
  { slug: "mochila-mascota", medidas: [709, 900], ancho: 14.5, giro: -4 },
  { slug: "maymay-baby", medidas: [900, 538], ancho: 20, giro: 2 },
  { slug: "zooa-musical", medidas: [607, 900], ancho: 14, giro: -2 },
  { slug: "spider-man", medidas: [895, 900], ancho: 17.5, giro: 3 },
  { slug: "family-house", medidas: [900, 829], ancho: 16, giro: -3 },
  { slug: "stunt-twister", medidas: [900, 542], ancho: 18, giro: 2 },
  { slug: "cute-horse", medidas: [799, 900], ancho: 15, giro: -3 },
  { slug: "joyeria-diy", medidas: [900, 669], ancho: 18, giro: 2 },
  { slug: "little-ranch", medidas: [635, 900], ancho: 13, giro: -2 },
  { slug: "sonajas-animalitos", medidas: [900, 833], ancho: 16, giro: 3 },
  { slug: "motorwheels-20", medidas: [900, 539], ancho: 20, giro: -3 },
  { slug: "set-cocina-tea-time", medidas: [900, 585], ancho: 19, giro: 2 },
];

const EN_CELULAR = [0, 2, 3];

export function Vitrina() {
  const repisa = candidatos.filter((j) => { const p = obtenerProducto(j.slug); return p && enVenta(p); }).slice(0, 6).map((j, i) => ({ ...j, movil: EN_CELULAR.includes(i) }));
  if (!repisa.length) return null;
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
