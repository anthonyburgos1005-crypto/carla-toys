"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { Check, Info } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import { acciones } from "@/lib/useCarrito";
import type { Producto } from "@/lib/tipos";
import { CarritoLateral } from "./CarritoLateral";

interface Aviso { id: number; texto: string; tipo: "ok" | "info"; verCarrito?: boolean }
interface Contexto {
  abrirCarrito: () => void;
  agregar: (p: Producto, varianteId: string | null, cantidad: number) => boolean;
  avisar: (texto: string) => void;
}

const Ctx = createContext<Contexto | null>(null);
export const useInterfaz = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useInterfaz necesita <Interfaz>");
  return c;
};

export function Interfaz({ children }: { children: ReactNode }) {
  const [abierto, setAbierto] = useState(false);
  const [aviso, setAviso] = useState<Aviso | null>(null);
  const reloj = useRef<ReturnType<typeof setTimeout>>(undefined);

  const mostrar = useCallback((a: Omit<Aviso, "id">) => {
    clearTimeout(reloj.current);
    setAviso({ ...a, id: Date.now() });
    reloj.current = setTimeout(() => setAviso(null), 5000);
  }, []);

  const valor = useMemo<Contexto>(() => ({
    abrirCarrito: () => { setAviso(null); setAbierto(true); },
    avisar: (texto) => mostrar({ texto, tipo: "info" }),
    agregar: (p, varianteId, cantidad) => {
      const sumadas = acciones.agregar(p.id, varianteId, cantidad);
      if (sumadas > 0) mostrar({ texto: sumadas === 1 ? `${p.nombre} está en tu carrito` : `${sumadas} × ${p.nombre} en tu carrito`, tipo: "ok", verCarrito: true });
      else mostrar({ texto: "Ya tienes en el carrito todas las unidades disponibles", tipo: "info", verCarrito: true });
      return sumadas > 0;
    },
  }), [mostrar]);

  return (
    <MotionConfig reducedMotion="user">
      <Ctx.Provider value={valor}>
        {children}
        <CarritoLateral abierto={abierto} cerrar={() => setAbierto(false)} />
        <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-24 z-50 flex justify-center sm:bottom-6">
          <AnimatePresence mode="popLayout">
            {aviso && (
              <motion.div
                key={aviso.id}
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, transition: { duration: 0.15 } }}
                transition={{ type: "spring", duration: 0.45, bounce: 0.25 }}
                className="sobre-oscuro pointer-events-auto flex max-w-lg items-center gap-3 rounded-2xl bg-noche py-3 pr-3 pl-4 text-white"
              >
                <span className={`grid size-7 shrink-0 place-items-center rounded-full text-noche ${aviso.tipo === "ok" ? "bg-turquesa" : "bg-amarillo"}`}>
                  {aviso.tipo === "ok" ? <Check size={17} strokeWidth={3} aria-hidden /> : <Info size={17} strokeWidth={2.6} aria-hidden />}
                </span>
                <span className="leading-snug font-semibold">{aviso.texto}</span>
                {aviso.verCarrito && (
                  <button type="button" onClick={valor.abrirCarrito} className="boton ml-auto min-h-10 shrink-0 bg-white px-4 py-1.5 text-base text-noche hover:bg-amarillo">Ver carrito</button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Ctx.Provider>
    </MotionConfig>
  );
}
