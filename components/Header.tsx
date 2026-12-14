"use client";

import { motion } from "framer-motion";
import { Menu, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useCarrito } from "@/lib/useCarrito";
import { useInterfaz } from "./Interfaz";
import { LogoHorizontal } from "./Logo";
import { Panel } from "./Panel";

export const navegacion = [
  { href: "/", texto: "Inicio" },
  { href: "/catalogo", texto: "Catálogo" },
  { href: "/ofertas", texto: "Ofertas" },
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/contacto", texto: "Contacto" },
];

function Buscador({ id, alBuscar, className = "" }: { id: string; alBuscar?: () => void; className?: string }) {
  const router = useRouter();
  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    router.push(q ? `/catalogo?q=${encodeURIComponent(q)}` : "/catalogo");
    alBuscar?.();
  };
  return (
    <form role="search" action={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/catalogo`} onSubmit={enviar} className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">Buscar juguetes</label>
      <input id={id} name="q" type="search" placeholder="Buscar juguetes" autoComplete="off" enterKeyHint="search" className="campo min-h-11 rounded-full border-transparent bg-nube py-2 pr-12 pl-5 text-base placeholder:text-tinta" />
      <button type="submit" aria-label="Buscar" className="absolute inset-y-0 right-0 grid w-12 place-items-center rounded-full text-azul-fuerte hover:text-noche"><Search size={20} strokeWidth={2.6} aria-hidden /></button>
    </form>
  );
}

export function Header() {
  const ruta = usePathname();
  const { abrirCarrito } = useInterfaz();
  const { unidades } = useCarrito();
  const [menu, setMenu] = useState(false);
  const activo = (href: string) => (href === "/" ? ruta === "/" : ruta.startsWith(href));

  return (
    <header className="sticky top-0 z-30 bg-white">
      <div className="contenedor flex h-[4.5rem] items-center gap-3 lg:gap-6">
        <Link href="/" aria-label="CARLA TOYS, ir al inicio" className="shrink-0 rounded-lg"><LogoHorizontal className="h-11 w-auto sm:h-13" /></Link>
        <nav aria-label="Principal" className="mx-auto hidden lg:block">
          <ul className="flex gap-1">
            {navegacion.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={activo(n.href) ? "page" : undefined} className={`block rounded-full px-3.5 py-2 font-display text-[1.0625rem] font-medium transition-colors ${activo(n.href) ? "bg-amarillo" : "hover:bg-nube"}`}>{n.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <Buscador id="buscar" className="ml-auto hidden w-56 md:block lg:ml-0 xl:w-64" />
        <div className="ml-auto flex items-center md:ml-0">
          <button type="button" onClick={abrirCarrito} aria-label={unidades ? `Abrir carrito, ${unidades} ${unidades === 1 ? "producto" : "productos"}` : "Abrir carrito"} className="relative grid size-12 place-items-center rounded-full hover:bg-nube">
            <ShoppingBag size={25} strokeWidth={2.2} aria-hidden />
            {unidades > 0 && (
              <motion.span key={unidades} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.4, bounce: 0.5 }} className="absolute top-0.5 right-0 grid h-5.5 min-w-5.5 place-items-center rounded-full bg-coral px-1.5 font-display text-sm font-semibold tabular-nums" aria-hidden>{unidades}</motion.span>
            )}
          </button>
          <button type="button" onClick={() => setMenu(true)} aria-label="Abrir menú" aria-expanded={menu} className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-nube lg:hidden"><Menu size={26} strokeWidth={2.2} aria-hidden /></button>
        </div>
      </div>
      <Panel abierto={menu} cerrar={() => setMenu(false)} titulo="Menú">
        <div className="overflow-y-auto px-6 pb-8">
          <Buscador id="buscar-movil" alBuscar={() => setMenu(false)} className="mb-4" />
          <ul>
            {navegacion.map((n) => (
              <li key={n.href}><Link href={n.href} onClick={() => setMenu(false)} aria-current={activo(n.href) ? "page" : undefined} className={`block rounded-2xl px-4 py-3 font-display text-2xl font-medium ${activo(n.href) ? "bg-amarillo" : "hover:bg-nube"}`}>{n.texto}</Link></li>
            ))}
          </ul>
        </div>
      </Panel>
    </header>
  );
}
