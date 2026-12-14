import { tienda } from "../config/tienda.ts";
import { aplicarInventario, articulosDe, cantidadCon, escribirCambios, type Articulo, type Cambio, type Cambios, type Inventario } from "./inventario.ts";
import type { Producto } from "./tipos.ts";

const API = `https://api.github.com/repos/${tienda.repositorio}`;

/** Cantidad guardada de cada artículo (null = sin contar). */
export function cantidadesDe(productos: Producto[], inventario: Inventario): Record<string, number | null> {
  return Object.fromEntries(articulosDe(aplicarInventario(productos, inventario)).map(({ clave, producto, modelo }) =>
    [clave, (modelo === null ? producto.stock : producto.variantes.find((v) => v.nombre === modelo)?.stock) ?? null]));
}

/** Suma un cambio a los pendientes y lo descarta si todo queda como estaba. */
export function anotar(cambios: Cambios, clave: string, actual: number | null, nuevo: Cambio): Cambios {
  const { [clave]: _, ...resto } = cambios;
  const igual = nuevo.vendidos === 0 && (nuevo.fijo === undefined || nuevo.fijo === actual);
  return igual ? resto : { ...resto, [clave]: nuevo };
}

const frase = (n: number | null) => (n === null ? "a la venta, sin contar" : n === 0 ? "se quita del catálogo" : n === 1 ? "queda 1" : `quedan ${n}`);

/** Abre en GitHub un registro ya escrito. Solo la cuenta dueña puede aplicarlo. */
export function enlaceGuardar(codigo: string, cambios: Cambios, articulos: Articulo[], cantidades: Record<string, number | null>): string {
  const datos = `\`\`\`\n${escribirCambios(cambios)}\n\`\`\``;
  const resumen = articulos.filter((a) => cambios[a.clave]).map((a) =>
    `- ${a.producto.nombre}${a.modelo ? ` (${a.modelo})` : ""}: ${frase(cantidadCon(cantidades[a.clave], cambios[a.clave]))}`).join("\n");
  const armar = (cuerpo: string) => `https://github.com/${tienda.repositorio}/issues/new?${new URLSearchParams({ title: `Ventas ${codigo}`, body: cuerpo })}`;
  const completo = armar(`${resumen}\n\nNo cambies lo de abajo, solo pulsa el botón verde.\n\n${datos}\n`);
  // GitHub rechaza direcciones muy largas: en ese caso van solo los datos.
  return completo.length < 7000 ? completo : armar(datos);
}

/** Lo último guardado, aunque la web publicada todavía no lo muestre. */
export async function leerInventario(): Promise<Inventario> {
  const r = await fetch(`${API}/contents/data/inventario.json?ref=main`, { headers: { Accept: "application/vnd.github.raw+json" }, cache: "no-store" });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

/** ¿Ya llegó y se aplicó el envío con este código? */
export async function estadoEnvio(codigo: string): Promise<"falta" | "recibido" | "aplicado"> {
  const r = await fetch(`${API}/issues?state=all&per_page=30&creator=${tienda.repositorio.split("/")[0]}`, { cache: "no-store" });
  if (!r.ok) throw new Error(String(r.status));
  const lista: { title: string; state: string }[] = await r.json();
  const suyo = lista.find((i) => i.title.trim() === `Ventas ${codigo}`);
  return !suyo ? "falta" : suyo.state === "closed" ? "aplicado" : "recibido";
}
