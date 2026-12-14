"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { enlaceWhatsapp } from "@/lib/pedido";
import { useInterfaz } from "./Interfaz";

export function IconoWhatsapp({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
      <path d="M3.2 20.8 4.5 16A9 9 0 1 1 8 19.5Z" />
      <path d="M8.7 8.2c.6-.7 1.3-.5 1.6.2l.4 1c.2.5-.6 1-.5 1.4.5 1.2 1.5 2.2 2.8 2.7.4.1.9-.8 1.4-.6l1.1.5c.6.3.8 1 .1 1.6-2.9 2.5-9.2-3.7-6.9-6.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Abre WhatsApp. Si falta el número en config/tienda.ts lo dice, no simula. */
export function BotonWhatsapp({ mensaje, className, children, etiqueta }: { mensaje: string; className: string; children: ReactNode; etiqueta?: string }) {
  const { avisar } = useInterfaz();
  const enlace = enlaceWhatsapp(mensaje);
  if (enlace) return <a href={enlace} target="_blank" rel="noopener noreferrer" aria-label={etiqueta} className={className}>{children}</a>;
  return (
    <button type="button" aria-label={etiqueta} className={className} onClick={() => avisar("El número de WhatsApp de la tienda aún no está configurado")}>{children}</button>
  );
}

export function WhatsappFlotante() {
  // El panel es para quien vende y ahí taparía el botón de guardar.
  if (usePathname().startsWith("/panel")) return null;
  return (
    <BotonWhatsapp mensaje="Hola, CARLA TOYS. Quiero hacer una consulta." etiqueta="Escribir por WhatsApp" className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full bg-turquesa text-noche ring-4 ring-white transition-transform duration-200 hover:scale-108 active:scale-95 sm:right-6 sm:bottom-6">
      <IconoWhatsapp size={30} />
    </BotonWhatsapp>
  );
}
