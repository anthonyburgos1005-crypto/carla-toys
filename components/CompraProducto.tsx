"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { maximoDe } from "@/lib/carrito";
import { disponibilidadDe } from "@/lib/catalogo";
import { porcentajeDescuento, tieneOferta } from "@/lib/precio";
import type { Producto } from "@/lib/tipos";
import { Cantidad } from "./Cantidad";
import { useInterfaz } from "./Interfaz";
import { Estado, Precio } from "./Precio";
import { BotonWhatsapp, IconoWhatsapp } from "./Whatsapp";

export function CompraProducto({ producto: p }: { producto: Producto }) {
  const { agregar } = useInterfaz();
  const primera = p.variantes.find((v) => disponibilidadDe(p, v.id) !== "agotado") ?? p.variantes[0];
  const [varianteId, setVariante] = useState<string | null>(primera?.id ?? null);
  const [cantidad, setCantidad] = useState(1);
  const agotado = disponibilidadDe(p, varianteId) === "agotado";
  const maximo = maximoDe(p, varianteId);
  const variante = p.variantes.find((v) => v.id === varianteId)?.nombre;
  const mensaje = `Hola, CARLA TOYS. Me interesa este juguete: ${p.nombre}${p.sku ? ` (${p.sku})` : ""}${variante ? `, ${variante}` : ""}. ¿Me dan más información?`;

  return (
    <div>
      <Precio producto={p} varianteId={varianteId} grande />
      {tieneOferta(p) && <p className="mt-2 inline-block rounded-full bg-coral px-3 py-1 font-display font-semibold">{porcentajeDescuento(p)}% de descuento</p>}
      <div className="mt-2"><Estado producto={p} varianteId={varianteId} conStock /></div>
      {p.variantes.length > 0 && (
        <fieldset className="mt-6">
          <legend className="mb-2 font-display text-lg font-semibold">Elige una opción</legend>
          <div className="flex flex-wrap gap-2">
            {p.variantes.map((v) => (
              <label key={v.id} className="cursor-pointer has-disabled:cursor-not-allowed has-disabled:text-tinta has-disabled:line-through rounded-full border-2 border-linea px-4 py-2 font-semibold has-checked:border-azul has-checked:bg-nube has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-azul-fuerte">
                <input type="radio" name="variante" value={v.id} checked={varianteId === v.id} disabled={disponibilidadDe(p, v.id) === "agotado"} onChange={() => { setVariante(v.id); setCantidad(1); }} className="sr-only" />{v.nombre}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <Cantidad valor={cantidad} maximo={maximo} cambiar={setCantidad} nombre={p.nombre} />
        <button type="button" disabled={agotado} onClick={() => { if (agregar(p, varianteId, cantidad)) setCantidad(1); }} className="boton grow bg-azul-fuerte text-white hover:bg-noche"><ShoppingBag size={20} strokeWidth={2.4} aria-hidden />{agotado ? "Agotado" : "Agregar al carrito"}</button>
      </div>
      <BotonWhatsapp mensaje={mensaje} className="boton mt-3 w-full bg-turquesa text-noche hover:bg-amarillo"><IconoWhatsapp />Consultar por WhatsApp</BotonWhatsapp>
    </div>
  );
}
