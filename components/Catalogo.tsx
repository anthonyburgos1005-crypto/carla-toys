"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { filtrar, filtrosUtiles, obtenerCategoria, obtenerCategorias, obtenerEnVenta, type Filtros } from "@/lib/catalogo";
import { formatearPrecio } from "@/lib/precio";
import { CUADRICULA, TarjetaProducto } from "./TarjetaProducto";
import { BotonWhatsapp, IconoWhatsapp } from "./Whatsapp";

const ORDENES = { destacados: "Destacados", nombre: "Nombre", "menor-precio": "Menor precio", "mayor-precio": "Mayor precio" } as const;
type Orden = keyof typeof ORDENES;

/** Los filtros viven en la dirección web: se pueden compartir y volver atrás. */
export function Catalogo() {
  const params = useSearchParams();
  const router = useRouter();
  const todos = useMemo(obtenerEnVenta, []);
  const utiles = useMemo(() => filtrosUtiles(todos), [todos]);

  const q = params.get("q") ?? "";
  const categoria = obtenerCategoria(params.get("categoria") ?? "")?.id;
  const orden = (Object.hasOwn(ORDENES, params.get("orden") ?? "") ? params.get("orden") : "destacados") as Orden;
  const max = Number(params.get("max")) || undefined;
  const filtros: Filtros = {
    texto: q, categoria, orden,
    precioMax: utiles.precio ? max : undefined,
    soloDisponibles: utiles.disponibilidad && params.has("disponibles"),
    soloOfertas: utiles.ofertas && params.has("ofertas"),
    soloNovedades: utiles.novedades && params.has("novedades"),
  };
  const lista = filtrar(todos, filtros);

  const cambiar = (clave: string, valor: string | null) => {
    const p = new URLSearchParams(window.location.search);
    if (valor) p.set(clave, valor); else p.delete(clave);
    router.replace(p.size ? `/catalogo?${p}` : "/catalogo", { scroll: false });
  };

  // El campo responde al instante; la dirección se actualiza un momento después.
  const [texto, setTexto] = useState(q);
  const enviado = useRef(q);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    if (q !== enviado.current) { clearTimeout(espera.current); enviado.current = q; setTexto(q); }
  }, [q]);
  useEffect(() => () => clearTimeout(espera.current), []);
  const buscar = (v: string) => {
    setTexto(v);
    clearTimeout(espera.current);
    espera.current = setTimeout(() => { enviado.current = v.trim(); cambiar("q", v.trim() || null); }, 220);
  };
  const limpiar = () => { clearTimeout(espera.current); enviado.current = ""; setTexto(""); router.replace("/catalogo", { scroll: false }); };
  const hayFiltros = !!(q || categoria || filtros.precioMax || filtros.soloDisponibles || filtros.soloOfertas || filtros.soloNovedades);

  const ficha = (activa: boolean) => `min-h-11 shrink-0 rounded-full px-4.5 py-2 font-display text-[1.0625rem] font-medium transition-colors ${activa ? "bg-noche text-white" : "bg-nube hover:bg-amarillo"}`;
  const interruptores = ([["disponibles", "Disponibles", utiles.disponibilidad], ["ofertas", "En oferta", utiles.ofertas], ["novedades", "Novedades", utiles.novedades]] as const).filter(([, , util]) => util);

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative grow">
          <label htmlFor="q" className="sr-only">Buscar en el catálogo</label>
          <Search className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-azul-fuerte" size={21} strokeWidth={2.6} aria-hidden />
          <input id="q" type="search" value={texto} onChange={(e) => buscar(e.target.value)} placeholder="Busca por nombre, marca o tipo de juguete" autoComplete="off" className="campo pr-12 pl-12 [&::-webkit-search-cancel-button]:hidden" />
          {texto && <button type="button" onClick={() => buscar("")} aria-label="Borrar búsqueda" className="absolute inset-y-0 right-1 grid w-11 place-items-center text-tinta hover:text-noche"><X size={20} aria-hidden /></button>}
        </div>
        <div className="flex items-center gap-3">
          <label htmlFor="orden" className="shrink-0 font-semibold">Ordenar por</label>
          <select id="orden" value={orden} onChange={(e) => cambiar("orden", e.target.value === "destacados" ? null : e.target.value)} className="campo md:w-auto">
            {(Object.keys(ORDENES) as Orden[]).filter((o) => utiles.precio || !o.includes("precio")).map((o) => <option key={o} value={o}>{ORDENES[o]}</option>)}
          </select>
        </div>
      </div>

      <div role="group" aria-label="Filtrar por categoría" className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" aria-pressed={!categoria} onClick={() => cambiar("categoria", null)} className={ficha(!categoria)}>Todos</button>
        {obtenerCategorias().map((c) => <button key={c.id} type="button" aria-pressed={categoria === c.id} onClick={() => cambiar("categoria", c.id)} className={ficha(categoria === c.id)}>{c.nombre}</button>)}
      </div>

      {(interruptores.length > 0 || utiles.precio) && (
        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
          {interruptores.length > 0 && <div className="flex flex-wrap gap-2">{interruptores.map(([clave, t]) => <button key={clave} type="button" aria-pressed={params.has(clave)} onClick={() => cambiar(clave, params.has(clave) ? null : "1")} className={ficha(params.has(clave))}>{t}</button>)}</div>}
          {utiles.precio && (
            <label className="flex items-center gap-3 font-semibold">
              Hasta {formatearPrecio(max ?? utiles.precio.max)}
              <input type="range" min={utiles.precio.min} max={utiles.precio.max} value={max ?? utiles.precio.max} onChange={(e) => cambiar("max", Number(e.target.value) >= utiles.precio!.max ? null : e.target.value)} className="h-11 w-44 accent-azul-fuerte" />
            </label>
          )}
        </div>
      )}

      <div className="mt-7 mb-6 flex min-h-11 flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-tinta">{lista.length === 1 ? "1 juguete" : `${lista.length} juguetes`}{q && <> para “{q}”</>}</p>
        {hayFiltros && <button type="button" onClick={limpiar} className="min-h-11 font-semibold text-azul-fuerte underline underline-offset-4 hover:text-noche">Quitar filtros</button>}
      </div>

      {lista.length > 0 ? (
        <ul className={CUADRICULA}>
          <AnimatePresence mode="popLayout" initial={false}>
            {lista.map((p, i) => (
              <motion.li key={p.id} layout="position" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.14 } }} transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}>
                <TarjetaProducto producto={p} prioridad={i < 2} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="rounded-[2rem] bg-nube px-6 py-16 text-center">
          <h2 className="text-3xl">No encontramos ese juguete</h2>
          <p className="mx-auto mt-3 mb-6 max-w-[48ch] text-tinta">Prueba con otra palabra o quita los filtros. También puedes preguntarnos si lo conseguimos.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={limpiar} className="boton bg-azul-fuerte text-white hover:bg-noche">Ver todos los juguetes</button>
            <BotonWhatsapp mensaje={`Hola, CARLA TOYS. Busco este juguete: ${q || "(cuéntanos cuál)"}`} className="boton bg-turquesa text-noche hover:bg-amarillo"><IconoWhatsapp />Preguntar por WhatsApp</BotonWhatsapp>
          </div>
        </div>
      )}
    </>
  );
}
