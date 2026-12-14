import { tienda } from "../config/tienda.ts";
import type { Producto } from "./tipos.ts";

const formato = new Intl.NumberFormat(tienda.region, { style: "currency", currency: tienda.moneda });

export const formatearPrecio = (valor: number) => formato.format(valor);

/** Una oferta solo existe si el precio promocional es menor que el regular. */
export function tieneOferta(p: Pick<Producto, "precio" | "precioPromocional">): boolean {
  return p.precio !== null && p.precioPromocional !== null && p.precioPromocional > 0 && p.precioPromocional < p.precio;
}

export function porcentajeDescuento(p: Pick<Producto, "precio" | "precioPromocional">): number {
  return tieneOferta(p) ? Math.round((1 - p.precioPromocional! / p.precio!) * 100) : 0;
}

/** Precio que paga el cliente. null = todavía a consultar. */
export function precioFinal(p: Producto, varianteId: string | null = null): number | null {
  const variante = varianteId ? p.variantes.find((v) => v.id === varianteId) : undefined;
  if (variante?.precio !== undefined) return variante.precio;
  return tieneOferta(p) ? p.precioPromocional : p.precio;
}
