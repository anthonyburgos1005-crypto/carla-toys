"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Panel lateral sobre <dialog>: el navegador se encarga del foco y de Escape. */
export function Panel({ abierto, cerrar, titulo, children }: { abierto: boolean; cerrar: () => void; titulo: string; children: ReactNode }) {
  return <AnimatePresence>{abierto && <Contenido cerrar={cerrar} titulo={titulo}>{children}</Contenido>}</AnimatePresence>;
}

function Contenido({ cerrar, titulo, children }: { cerrar: () => void; titulo: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    return () => d?.close();
  }, []);
  return (
    <motion.dialog
      ref={ref}
      aria-label={titulo}
      onCancel={(e) => { e.preventDefault(); cerrar(); }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-noche backdrop:bg-transparent"
    >
      <motion.div className="absolute inset-0 bg-noche/55" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} onClick={cerrar} />
      <motion.div
        className="absolute inset-y-0 right-0 flex w-full max-w-[27rem] flex-col bg-white sm:rounded-l-[2rem]"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%", transition: { duration: 0.22, ease: [0.4, 0, 1, 1] } }}
        transition={{ type: "spring", duration: 0.5, bounce: 0 }}
      >
        <div className="flex items-center justify-between px-6 pt-5 pb-3">
          <h2 className="text-2xl">{titulo}</h2>
          <button type="button" onClick={cerrar} aria-label="Cerrar" className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-nube"><X aria-hidden /></button>
        </div>
        {children}
      </motion.div>
    </motion.dialog>
  );
}
