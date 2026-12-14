import { obtenerProductoPorId, stockDe } from "./catalogo.ts";
import { precioFinal } from "./precio.ts";
import type { LineaCarrito, Producto } from "./tipos.ts";

export const MAXIMO_POR_LINEA = 99;
export const claveDe = (l: Pick<LineaCarrito, "productoId" | "varianteId">) => `${l.productoId}|${l.varianteId ?? ""}`;

export function maximoDe(p: Producto, varianteId: string | null): number {
  return Math.min(stockDe(p, varianteId) ?? MAXIMO_POR_LINEA, MAXIMO_POR_LINEA);
}

/** Cantidad 0 o menor elimina la línea. Nunca supera el stock controlado. */
export function fijarCantidad(lineas: LineaCarrito[], productoId: string, varianteId: string | null, cantidad: number): LineaCarrito[] {
  const producto = obtenerProductoPorId(productoId);
  if (!producto) return lineas;
  const clave = claveDe({ productoId, varianteId });
  const final = Math.min(Math.trunc(cantidad), maximoDe(producto, varianteId));
  if (!(final > 0)) return lineas.filter((l) => claveDe(l) !== clave);
  const existe = lineas.some((l) => claveDe(l) === clave);
  return existe
    ? lineas.map((l) => (claveDe(l) === clave ? { ...l, cantidad: final } : l))
    : [...lineas, { productoId, varianteId, cantidad: final }];
}

export function agregar(lineas: LineaCarrito[], productoId: string, varianteId: string | null, cantidad: number) {
  const actual = lineas.find((l) => claveDe(l) === claveDe({ productoId, varianteId }))?.cantidad ?? 0;
  return fijarCantidad(lineas, productoId, varianteId, actual + cantidad);
}

/** Lee lo guardado en el navegador y descarta lo dañado o lo que ya no existe. */
export function leerGuardado(texto: string | null): LineaCarrito[] {
  if (!texto) return [];
  try {
    const datos: unknown = JSON.parse(texto);
    if (!Array.isArray(datos)) return [];
    return datos.reduce<LineaCarrito[]>((acc, d) => {
      const p = d && typeof d.productoId === "string" ? obtenerProductoPorId(d.productoId) : undefined;
      if (!p || typeof d.cantidad !== "number") return acc;
      const varianteId = typeof d.varianteId === "string" ? d.varianteId : null;
      // Variante borrada, o producto que ahora exige elegir una.
      if (varianteId ? !p.variantes.some((v) => v.id === varianteId) : p.variantes.length > 0) return acc;
      return fijarCantidad(acc, p.id, varianteId, d.cantidad);
    }, []);
  } catch {
    return [];
  }
}

export interface Detalle {
  linea: LineaCarrito;
  producto: Producto;
  variante: string | null;
  precio: number | null;
  subtotal: number | null;
}

export interface Resumen {
  detalles: Detalle[];
  unidades: number;
  /** Suma de lo que ya tiene precio. */
  total: number;
  /** Líneas cuyo precio se confirma por WhatsApp. */
  sinPrecio: number;
}

export function resumir(lineas: LineaCarrito[]): Resumen {
  const detalles = lineas.flatMap((linea): Detalle[] => {
    const producto = obtenerProductoPorId(linea.productoId);
    if (!producto) return [];
    const precio = precioFinal(producto, linea.varianteId);
    return [{
      linea,
      producto,
      variante: producto.variantes.find((v) => v.id === linea.varianteId)?.nombre ?? null,
      precio,
      subtotal: precio === null ? null : Math.round(precio * linea.cantidad * 100) / 100,
    }];
  });
  return {
    detalles,
    unidades: detalles.reduce((n, d) => n + d.linea.cantidad, 0),
    total: Math.round(detalles.reduce((n, d) => n + (d.subtotal ?? 0), 0) * 100) / 100,
    sinPrecio: detalles.filter((d) => d.subtotal === null).length,
  };
}
