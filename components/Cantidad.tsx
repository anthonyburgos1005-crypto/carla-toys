"use client";

import { Minus, Plus } from "lucide-react";

export function Cantidad({ valor, maximo, cambiar, nombre, minimo = 1 }: { valor: number; maximo: number; cambiar: (n: number) => void; nombre: string; minimo?: number }) {
  const boton = "grid size-11 place-items-center rounded-full hover:bg-nube disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div role="group" aria-label={`Cantidad de ${nombre}`} className="inline-flex items-center rounded-full border-2 border-linea">
      <button type="button" className={boton} disabled={valor <= minimo} onClick={() => cambiar(valor - 1)} aria-label="Quitar uno"><Minus size={18} strokeWidth={2.6} aria-hidden /></button>
      <output aria-live="polite" className="min-w-7 text-center font-display font-semibold tabular-nums">{valor}</output>
      <button type="button" className={boton} disabled={valor >= maximo} onClick={() => cambiar(valor + 1)} aria-label="Agregar uno"><Plus size={18} strokeWidth={2.6} aria-hidden /></button>
    </div>
  );
}
