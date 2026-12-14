import { tienda, type ModalidadEntrega } from "../config/tienda.ts";
import type { Resumen } from "./carrito.ts";
import { formatearPrecio } from "./precio.ts";

export interface DatosCliente {
  nombre: string;
  modalidad: ModalidadEntrega;
  lugar: string;
  nota: string;
}

/** Texto del total. Nunca muestra un total completo si falta algún precio. */
export function textoTotal(r: Resumen): string {
  if (r.sinPrecio === 0) return formatearPrecio(r.total);
  if (r.total === 0) return "Por confirmar";
  return `${formatearPrecio(r.total)} + ${r.sinPrecio} por confirmar`;
}

/** `sitio` es la dirección pública de la web; agrega un enlace con foto a cada juguete. */
export function mensajePedido(r: Resumen, c: DatosCliente, sitio = ""): string {
  const entrega = tienda.entregas.find((e) => e.id === c.modalidad)!;
  const productos = r.detalles.map((d, i) => {
    const codigo = d.producto.sku ? ` (${d.producto.sku})` : "";
    const variante = d.variante ? `\n   Variante: ${d.variante}` : "";
    const precio = d.precio === null
      ? "Precio: por confirmar"
      : `Precio: ${formatearPrecio(d.precio)} | Subtotal: ${formatearPrecio(d.subtotal!)}`;
    return `${i + 1}. ${d.producto.nombre}${codigo}${variante}\n   Cantidad: ${d.linea.cantidad}\n   ${precio}${sitio ? `\n   ${sitio}/producto/${d.producto.slug}` : ""}`;
  });
  return [
    `Hola, ${tienda.nombre}. Quiero hacer este pedido:`,
    productos.join("\n\n"),
    `Unidades: ${r.unidades}\n*Total: ${textoTotal(r)}*`,
    [`Nombre: ${c.nombre.trim()}`, `Entrega: ${entrega.nombre}`, `${entrega.campo}: ${c.lugar.trim()}`, c.nota.trim() && `Nota: ${c.nota.trim()}`].filter(Boolean).join("\n"),
  ].join("\n\n");
}

/** Vacío en pruebas locales: ese enlace no le serviría a la tienda. */
export function sitioPublico(origen: string): string {
  return /^https:\/\//.test(origen) && !/^https:\/\/(localhost|127\.|\[::1\])/.test(origen) ? origen : "";
}

export const numeroWhatsapp = (valor: string = tienda.whatsapp) => {
  const digitos = valor.replace(/\D/g, "");
  return digitos.length >= 8 && digitos.length <= 15 ? digitos : null;
};

/** null mientras no haya un número válido en config/tienda.ts */
export function enlaceWhatsapp(mensaje: string, valor?: string): string | null {
  const numero = numeroWhatsapp(valor);
  return numero ? `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}` : null;
}
