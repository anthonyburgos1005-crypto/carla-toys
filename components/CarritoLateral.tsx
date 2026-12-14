"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { claveDe, maximoDe, type Detalle, type Resumen } from "@/lib/carrito";
import { textoTotal } from "@/lib/pedido";
import { formatearPrecio } from "@/lib/precio";
import { acciones, useCarrito } from "@/lib/useCarrito";
import { Cantidad } from "./Cantidad";
import { Panel } from "./Panel";
import { Simbolo } from "./Logo";

export function LineaDeCarrito({ d, alNavegar }: { d: Detalle; alNavegar?: () => void }) {
  const { productoId, varianteId, cantidad } = d.linea;
  return (
    <div className="flex gap-4 py-4">
      <Link href={`/producto/${d.producto.slug}`} onClick={alNavegar} tabIndex={-1} aria-hidden className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-nube">
        <Image src={d.producto.imagenes[0].src} alt="" fill sizes="96px" className="object-cover" />
      </Link>
      <div className="min-w-0 grow">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/producto/${d.producto.slug}`} onClick={alNavegar} className="font-display leading-snug font-semibold hover:text-azul-fuerte">{d.producto.nombre}</Link>
          <button type="button" onClick={() => acciones.fijar(productoId, varianteId, 0)} aria-label={`Eliminar ${d.producto.nombre}`} className="-mt-2 -mr-2 grid size-11 shrink-0 place-items-center rounded-full text-tinta hover:bg-nube hover:text-error"><Trash2 size={19} aria-hidden /></button>
        </div>
        {d.variante && <p className="text-[0.95rem] text-tinta">{d.variante}</p>}
        <p className="text-[0.95rem] text-tinta tabular-nums">{d.precio === null ? "Precio a consultar" : `${formatearPrecio(d.precio)} cada uno`}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <Cantidad valor={cantidad} maximo={maximoDe(d.producto, varianteId)} nombre={d.producto.nombre} cambiar={(n) => acciones.fijar(productoId, varianteId, n)} />
          {d.subtotal !== null && <span className="font-display font-semibold tabular-nums">{formatearPrecio(d.subtotal)}</span>}
        </div>
      </div>
    </div>
  );
}

export function Totales({ r }: { r: Resumen }) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-4 font-display text-xl font-semibold"><span>Total</span><span className="text-right tabular-nums">{textoTotal(r)}</span></div>
      {r.sinPrecio > 0 && <p className="mt-1 text-[0.95rem] text-tinta">Te confirmamos por WhatsApp los precios que faltan antes de cerrar el pedido.</p>}
    </>
  );
}

export function CarritoLateral({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  const r = useCarrito();
  return (
    <Panel abierto={abierto} cerrar={cerrar} titulo={r.unidades ? `Tu carrito (${r.unidades})` : "Tu carrito"}>
      {r.detalles.length === 0 ? (
        <div className="grid grow place-content-center justify-items-center px-8 pb-16 text-center">
          <Simbolo className="h-32" />
          <p className="mt-6 font-display text-2xl font-semibold">Aquí falta un juguete</p>
          <p className="mt-2 mb-6 text-tinta">Agrega los que te gusten y arma tu pedido.</p>
          <Link href="/catalogo" onClick={cerrar} className="boton bg-azul-fuerte text-white hover:bg-noche">Explorar catálogo</Link>
        </div>
      ) : (
        <>
          <ul className="grow divide-y-2 divide-linea overflow-y-auto overscroll-contain px-6">
            <AnimatePresence initial={false}>
              {r.detalles.map((d) => (
                <motion.li key={claveDe(d.linea)} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden"><LineaDeCarrito d={d} alNavegar={cerrar} /></motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="border-t-2 border-linea px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            <Totales r={r} />
            <Link href="/pedido" onClick={cerrar} className="boton mt-4 w-full bg-azul-fuerte text-white hover:bg-noche">Completar pedido</Link>
            <button type="button" onClick={cerrar} className="mt-2 min-h-11 w-full font-semibold text-tinta underline-offset-4 hover:underline">Seguir viendo juguetes</button>
          </div>
        </>
      )}
    </Panel>
  );
}
