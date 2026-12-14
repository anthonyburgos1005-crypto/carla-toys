"use client";

import { useMemo, useSyncExternalStore } from "react";
import { agregar, fijarCantidad, leerGuardado, resumir } from "./carrito";
import type { LineaCarrito } from "./tipos";

const CLAVE = "carla-toys:carrito:v1";
const VACIO: LineaCarrito[] = [];
let lineas: LineaCarrito[] | null = null;
const oyentes = new Set<() => void>();

function leer(): LineaCarrito[] {
  if (lineas === null) {
    try { lineas = leerGuardado(localStorage.getItem(CLAVE)); } catch { lineas = VACIO; }
  }
  return lineas;
}

function guardar(nuevas: LineaCarrito[]) {
  lineas = nuevas;
  // En modo privado puede fallar: el carrito sigue funcionando en memoria.
  try { localStorage.setItem(CLAVE, JSON.stringify(nuevas)); } catch {}
  oyentes.forEach((f) => f());
}

function suscribir(f: () => void) {
  const otraPestana = (e: StorageEvent) => {
    if (e.key === CLAVE || e.key === null) { lineas = null; f(); }
  };
  oyentes.add(f);
  window.addEventListener("storage", otraPestana);
  return () => { oyentes.delete(f); window.removeEventListener("storage", otraPestana); };
}

export const acciones = {
  /** Devuelve cuántas unidades se agregaron realmente (el stock puede limitarlo). */
  agregar(productoId: string, varianteId: string | null, cantidad: number) {
    const contar = (l: LineaCarrito[]) => l.reduce((n, x) => n + x.cantidad, 0);
    const antes = leer();
    const despues = agregar(antes, productoId, varianteId, cantidad);
    guardar(despues);
    return contar(despues) - contar(antes);
  },
  fijar: (productoId: string, varianteId: string | null, cantidad: number) => guardar(fijarCantidad(leer(), productoId, varianteId, cantidad)),
  vaciar: () => guardar(VACIO),
};

const nada = () => () => {};
/** false en el servidor y durante la hidratación. */
export const useMontado = () => useSyncExternalStore(nada, () => true, () => false);

export function useCarrito() {
  const actuales = useSyncExternalStore(suscribir, leer, () => VACIO);
  return useMemo(() => resumir(actuales), [actuales]);
}
