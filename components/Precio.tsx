import { disponibilidadDe, stockDe } from "@/lib/catalogo";
import { formatearPrecio, precioFinal, tieneOferta } from "@/lib/precio";
import type { Producto } from "@/lib/tipos";

export function Precio({ producto, varianteId = null, grande = false }: { producto: Producto; varianteId?: string | null; grande?: boolean }) {
  const precio = precioFinal(producto, varianteId);
  if (precio === null) return <p className={`font-display font-semibold ${grande ? "text-3xl" : "text-lg"}`}>Precio a consultar</p>;
  const oferta = tieneOferta(producto) && precio === producto.precioPromocional;
  return (
    <p className={`flex flex-wrap items-baseline gap-x-2 font-display font-semibold tabular-nums ${grande ? "text-4xl" : "text-xl"}`}>
      {oferta && <span className="sr-only">Precio de oferta:</span>}
      {formatearPrecio(precio)}
      {oferta && <><span className="sr-only">Precio anterior:</span><s className={`font-normal text-tinta ${grande ? "text-xl" : "text-base"}`}>{formatearPrecio(producto.precio!)}</s></>}
    </p>
  );
}

const textos = {
  disponible: { texto: "Disponible", punto: "bg-turquesa" },
  agotado: { texto: "Agotado", punto: "bg-coral" },
  consultar: { texto: "Stock a consultar", punto: "bg-amarillo" },
};

export function Estado({ producto, varianteId = null, conStock = false }: { producto: Producto; varianteId?: string | null; conStock?: boolean }) {
  const estado = disponibilidadDe(producto, varianteId);
  const stock = stockDe(producto, varianteId);
  return (
    <p className="flex items-center gap-2 text-[0.95rem] text-tinta">
      <span className={`size-2.5 rounded-full ${textos[estado].punto}`} aria-hidden />
      {textos[estado].texto}
      {conStock && estado === "disponible" && stock !== null && ` (${stock} en stock)`}
    </p>
  );
}
