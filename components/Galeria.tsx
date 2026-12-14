"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Imagen } from "@/lib/tipos";

export function Galeria({ imagenes }: { imagenes: Imagen[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-nube">
        <AnimatePresence initial={false}>
          <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            <Image src={imagenes[i].src} alt={imagenes[i].alt} fill preload={i === 0} quality={85} sizes="(min-width: 1024px) 620px, 100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
      </div>
      {imagenes.length > 1 && (
        <ul className="mt-4 flex gap-2.5 sm:gap-3">
          {imagenes.map((im, n) => (
            <li key={im.src} className="w-20 min-w-0 sm:w-24">
              <button type="button" onClick={() => setI(n)} aria-label={`Ver foto ${n + 1}: ${im.alt}`} aria-current={n === i} className={`relative block aspect-square w-full overflow-hidden rounded-2xl border-3 transition-colors ${n === i ? "border-azul" : "border-transparent hover:border-linea"}`}>
                <Image src={im.src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
