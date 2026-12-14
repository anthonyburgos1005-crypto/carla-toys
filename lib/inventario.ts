/**
 * Inventario: cuántas unidades quedan de cada juguete.
 * Vive en data/inventario.json y lo cambia el panel de ventas (/panel).
 *   "ct-002": 3         quedan 3
 *   "ct-031:verde": 0   ese modelo se acabó y sale del catálogo
 * Lo que no aparece no se cuenta: se vende sin límite y dice "a consultar".
 */
import type { Producto } from "./tipos.ts";

export type Inventario = Record<string, number>;
export const MAXIMO = 999;

export interface Articulo { clave: string; producto: Producto; modelo: string | null }

/** Un artículo por juguete, o uno por modelo si hay que elegir. */
export function articulosDe(productos: Producto[]): Articulo[] {
  return productos.flatMap((producto): Articulo[] => producto.variantes.length
    ? producto.variantes.map((v) => ({ clave: `${producto.id}:${v.id}`, producto, modelo: v.nombre }))
    : [{ clave: producto.id, producto, modelo: null }]);
}

export function aplicarInventario(productos: Producto[], inventario: Inventario): Producto[] {
  return productos.map((p) => ({
    ...p,
    stock: inventario[p.id] ?? p.stock,
    variantes: p.variantes.map((v) => (`${p.id}:${v.id}` in inventario ? { ...v, stock: inventario[`${p.id}:${v.id}`] } : v)),
  }));
}

/** fijo: cantidad escrita a mano (null = sin contar). vendidos: se restan a lo que haya al guardar. */
export interface Cambio { fijo?: number | null; vendidos: number }
export type Cambios = Record<string, Cambio>;

export function cantidadCon(actual: number | null, c?: Cambio): number | null {
  const base = c?.fijo !== undefined ? c.fijo : actual;
  return base === null ? null : Math.max(0, base - (c?.vendidos ?? 0));
}

/** Texto que viaja a GitHub: una línea por artículo. */
export const escribirCambios = (cambios: Cambios) =>
  Object.entries(cambios).map(([clave, c]) => {
    if (c.fijo === undefined) return `${clave} -${c.vendidos}`;
    return `${clave} = ${cantidadCon(null, c) ?? "sin contar"}`;
  }).join("\n");

const LINEA = /^([a-z0-9-]+(?::[a-z0-9-]+)?) (?:-(\d{1,3})|= (\d{1,3}|sin contar))$/;

/** Aplica el texto a un inventario. Ignora lo que no sea un cambio; falla si el artículo no existe. */
export function aplicarTexto(inventario: Inventario, texto: string, claves: Set<string>): Inventario {
  const nuevo = { ...inventario };
  let cambios = 0;
  for (const cruda of texto.split(/\r?\n/)) {
    const m = LINEA.exec(cruda.trim());
    if (!m) continue;
    const [, clave, vendidos, fijo] = m;
    if (!claves.has(clave)) throw new Error(`No existe el juguete ${clave}`);
    cambios++;
    if (fijo === "sin contar") delete nuevo[clave];
    else if (fijo !== undefined) nuevo[clave] = Number(fijo);
    else if (clave in nuevo) nuevo[clave] = Math.max(0, nuevo[clave] - Number(vendidos));
    else throw new Error(`${clave} no tiene cantidad: indica cuántos quedan`);
  }
  if (!cambios) throw new Error("No hay cambios para aplicar");
  return Object.fromEntries(Object.entries(nuevo).sort(([a], [b]) => a.localeCompare(b)));
}
