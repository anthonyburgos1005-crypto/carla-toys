/**
 * Única puerta de acceso a los productos. Si mañana vienen de una base de
 * datos o de un panel, solo cambia este archivo: las pantallas no se enteran.
 */
import { categorias } from "../data/categorias.ts";
import inventario from "../data/inventario.json" with { type: "json" };
import { productos as fichas } from "../data/productos.ts";
import { aplicarInventario } from "./inventario.ts";
import { precioFinal, tieneOferta } from "./precio.ts";
import type { Categoria, Disponibilidad, Producto } from "./tipos.ts";

const productos = aplicarInventario(fichas, inventario);

/** Todos, también los vendidos: su página sigue existiendo y dice "Agotado". */
export const obtenerProductos = (): Producto[] => productos;
/** Lo que se muestra en la tienda: sale lo que ya se vendió por completo. */
export const obtenerEnVenta = (): Producto[] => productos.filter(enVenta);
export const obtenerProducto = (slug: string) => productos.find((p) => p.slug === slug);
export const obtenerProductoPorId = (id: string) => productos.find((p) => p.id === id);
/** Solo categorías con juguetes. Si el de la portada se vendió, la ilustra otro. */
export const obtenerCategorias = (): Categoria[] => categorias.flatMap((c) => {
  const suyos = obtenerEnVenta().filter((p) => p.categoria === c.id);
  if (!suyos.length) return [];
  return [suyos.some((p) => p.slug === c.portada) ? c : { ...c, portada: suyos[0].slug }];
});
export const obtenerCategoria = (id: string) => categorias.find((c) => c.id === id);
export const obtenerOfertas = () => obtenerEnVenta().filter(tieneOferta);
export const obtenerDestacados = () => obtenerEnVenta().sort((a, b) => Number(b.destacado) - Number(a.destacado));

export function obtenerRelacionados(p: Producto, limite = 4): Producto[] {
  const elegidos = p.relacionados.map(obtenerProducto).filter((x): x is Producto => !!x && x.id !== p.id && enVenta(x));
  const resto = obtenerEnVenta().filter((x) => x.id !== p.id && !elegidos.includes(x));
  const mismaCategoria = resto.filter((x) => x.categoria === p.categoria);
  const otros = resto.filter((x) => x.categoria !== p.categoria);
  return [...elegidos, ...mismaCategoria, ...otros].slice(0, limite);
}

/** El stock manda: si está controlado y es 0, el producto está agotado. */
export function disponibilidadDe(p: Producto, varianteId: string | null = null): Disponibilidad {
  const stock = stockDe(p, varianteId);
  if (p.disponibilidad === "agotado" || stock === 0) return "agotado";
  return stock !== null ? "disponible" : p.disponibilidad;
}

/** Con modelos para elegir, sigue en venta mientras quede alguno. */
export function enVenta(p: Producto): boolean {
  return p.variantes.length ? p.variantes.some((v) => disponibilidadDe(p, v.id) !== "agotado") : disponibilidadDe(p) !== "agotado";
}

export function stockDe(p: Producto, varianteId: string | null = null): number | null {
  const variante = varianteId ? p.variantes.find((v) => v.id === varianteId) : undefined;
  return variante?.stock !== undefined ? variante.stock : p.stock;
}

export interface Filtros {
  texto?: string;
  categoria?: string;
  precioMax?: number;
  soloDisponibles?: boolean;
  soloOfertas?: boolean;
  soloNovedades?: boolean;
  orden?: "destacados" | "menor-precio" | "mayor-precio" | "nombre";
}

export const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ]+/g, " ").trim();

/** "muñecas" debe encontrar "muñeca", y "peluches", "peluche". */
const raiz = (palabra: string) => (palabra.length > 4 ? palabra.replace(/(es|s)$/, "") : palabra);

function textoDe(p: Producto) {
  return normalizar([p.nombre, p.linea, p.sku, obtenerCategoria(p.categoria)?.nombre, p.descripcion, ...p.palabrasClave, ...p.contenido].filter(Boolean).join(" "));
}

const conectores = new Set(["de", "del", "la", "el", "los", "las", "con", "para", "un", "una", "y"]);

export function filtrar(lista: Producto[], f: Filtros): Producto[] {
  const palabras = normalizar(f.texto ?? "").split(" ").filter((w) => w && !conectores.has(w)).map(raiz);
  const resultado = lista.filter((p) => {
    if (f.categoria && p.categoria !== f.categoria) return false;
    if (f.soloOfertas && !tieneOferta(p)) return false;
    if (f.soloNovedades && !p.novedad) return false;
    if (f.soloDisponibles && disponibilidadDe(p) !== "disponible") return false;
    if (f.precioMax !== undefined) {
      const precio = precioFinal(p);
      if (precio === null || precio > f.precioMax) return false;
    }
    if (palabras.length) {
      const texto = textoDe(p);
      if (!palabras.every((w) => texto.includes(w))) return false;
    }
    return true;
  });

  const porPrecio = (signo: 1 | -1) => (a: Producto, b: Producto) => {
    const x = precioFinal(a), y = precioFinal(b);
    if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1;
    return (x - y) * signo;
  };
  switch (f.orden) {
    case "menor-precio": return resultado.sort(porPrecio(1));
    case "mayor-precio": return resultado.sort(porPrecio(-1));
    case "nombre": return resultado.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    default: return resultado.sort((a, b) => Number(b.destacado) - Number(a.destacado));
  }
}

/** Qué filtros tienen sentido con los datos actuales. Los demás no se muestran. */
export function filtrosUtiles(lista: Producto[]) {
  const precios = lista.map((p) => precioFinal(p)).filter((x): x is number => x !== null);
  const estados = new Set(lista.map((p) => disponibilidadDe(p)));
  return {
    precio: new Set(precios).size > 1 ? { min: Math.floor(Math.min(...precios)), max: Math.ceil(Math.max(...precios)) } : null,
    disponibilidad: estados.has("disponible") && estados.size > 1,
    ofertas: lista.some(tieneOferta),
    novedades: lista.some((p) => p.novedad),
  };
}
