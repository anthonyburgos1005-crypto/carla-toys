"use client";

import { Check, ExternalLink, RotateCcw, Search } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import inventarioPublicado from "@/data/inventario.json";
import { productos } from "@/data/productos";
import { normalizar } from "@/lib/catalogo";
import { articulosDe, cantidadCon, MAXIMO, type Cambio, type Cambios, type Inventario } from "@/lib/inventario";
import { anotar, cantidadesDe, enlaceGuardar, estadoEnvio, leerInventario } from "@/lib/panel";

const CLAVE = "carla-toys:panel:v1";
const articulos = articulosDe(productos);
interface Guardado { cambios: Cambios; envio: string | null }
const VACIO: Guardado = { cambios: {}, envio: null };

function leerGuardado(): Guardado {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE) ?? "");
    if (d && typeof d.cambios === "object" && d.cambios) return { cambios: d.cambios, envio: typeof d.envio === "string" ? d.envio : null };
  } catch {}
  return VACIO;
}

const VISTAS = { todos: "Todos", venta: "A la venta", vendidos: "Vendidos" } as const;
type Vista = keyof typeof VISTAS;

export function PanelVentas() {
  const [inventario, setInventario] = useState<Inventario>(inventarioPublicado);
  const [lectura, setLectura] = useState<"cargando" | "ok" | "error">("cargando");
  const [{ cambios, envio }, setDatos] = useState<Guardado>(VACIO);
  const [recibido, setRecibido] = useState(false);
  const [listo, setListo] = useState(false);
  const [texto, setTexto] = useState("");
  const [vista, setVista] = useState<Vista>("todos");

  const guardar = useCallback((d: Guardado) => {
    setDatos(d);
    try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch {}
  }, []);
  const refrescar = useCallback(() => leerInventario().then((i) => { setInventario(i); setLectura("ok"); }, () => setLectura("error")), []);
  useEffect(() => { setDatos(leerGuardado()); refrescar(); }, [refrescar]);

  // Tras enviar, pregunta a GitHub si ya se aplicó. Así no se descuenta dos veces.
  useEffect(() => {
    if (!envio) return;
    let vivo = true, intentos = 0;
    const revisar = async () => {
      if (document.hidden || !vivo) return;
      try {
        const e = await estadoEnvio(envio);
        if (!vivo) return;
        setRecibido(e !== "falta");
        if (e === "aplicado") { await refrescar(); if (vivo) { guardar(VACIO); setRecibido(false); setListo(true); } }
      } catch {}
    };
    revisar();
    const reloj = setInterval(() => { if (++intentos > 20) clearInterval(reloj); else revisar(); }, 12000);
    document.addEventListener("visibilitychange", revisar);
    return () => { vivo = false; clearInterval(reloj); document.removeEventListener("visibilitychange", revisar); };
  }, [envio, guardar, refrescar]);

  const cantidades = useMemo(() => cantidadesDe(productos, inventario), [inventario]);
  const cambiar = (clave: string, nuevo: Cambio) => { setListo(false); guardar({ cambios: anotar(cambios, clave, cantidades[clave], nuevo), envio: null }); };
  const total = Object.keys(cambios).length;
  const lista = articulos.filter((a) => {
    const n = cantidadCon(cantidades[a.clave], cambios[a.clave]);
    // Lo recién tocado no desaparece de golpe: permite deshacer.
    if (vista !== "todos" && !cambios[a.clave] && (vista === "vendidos") !== (n === 0)) return false;
    return normalizar(`${a.producto.nombre} ${a.producto.sku ?? ""} ${a.modelo ?? ""}`).includes(normalizar(texto.trim()));
  });

  const enviar = () => {
    // Siempre el mismo código para el mismo envío: si se reabre, se reconoce.
    const codigo = envio ?? Date.now().toString(36).toUpperCase();
    window.open(enlaceGuardar(codigo, cambios, articulos, cantidades), "_blank", "noopener");
    guardar({ cambios, envio: codigo });
  };

  // Antes de volver a editar confirma que no llegó, para no descontar dos veces.
  const seguirEditando = async () => {
    if (envio && (await estadoEnvio(envio).catch(() => "falta")) !== "falta") return setRecibido(true);
    guardar({ cambios, envio: null });
  };

  return (
    <>
      {lectura === "error" && <p role="alert" className="mb-5 rounded-2xl bg-amarillo px-5 py-3.5 font-semibold">No se pudo leer lo último guardado. Las cantidades pueden estar atrasadas. <button type="button" onClick={() => { setLectura("cargando"); refrescar(); }} className="min-h-11 underline underline-offset-4">Volver a intentar</button></p>}
      {listo && <p role="status" className="mb-5 flex items-center gap-3 rounded-2xl bg-turquesa px-5 py-3.5 font-semibold"><Check size={22} strokeWidth={3} aria-hidden className="shrink-0" />Guardado. El catálogo se actualiza en unos 2 minutos.</p>}

      <div className="relative">
        <label htmlFor="q-panel" className="sr-only">Buscar un juguete</label>
        <Search className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-azul-fuerte" size={21} strokeWidth={2.6} aria-hidden />
        <input id="q-panel" type="search" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Buscar un juguete" autoComplete="off" className="campo pl-12" />
      </div>
      <div role="group" aria-label="Mostrar" className="mt-4 flex flex-wrap gap-2">
        {(Object.keys(VISTAS) as Vista[]).map((v) => <button key={v} type="button" aria-pressed={vista === v} onClick={() => setVista(v)} className={`min-h-11 rounded-full px-4.5 py-2 font-display font-medium transition-colors ${vista === v ? "bg-noche text-white" : "bg-nube hover:bg-amarillo"}`}>{VISTAS[v]}</button>)}
      </div>

      {lista.length === 0 && <p className="mt-8 rounded-2xl bg-nube px-5 py-8 text-center">{texto ? "Ningún juguete coincide con la búsqueda." : "Aquí no hay juguetes todavía."}</p>}
      <ul className="mt-4 divide-y-2 divide-linea">
        {lista.map(({ clave, producto: p, modelo }) => {
          const actual = cantidades[clave];
          const c = cambios[clave];
          const n = cantidadCon(actual, c);
          const nombre = modelo ? `${p.nombre}, ${modelo}` : p.nombre;
          // En los que tienen modelos, la galería trae primero el grupo y luego cada modelo en orden.
          const foto = ((modelo && p.imagenes[p.variantes.findIndex((v) => v.nombre === modelo) + 1]) || p.imagenes[0]).src;
          return (
            <li key={clave} className="flex gap-4 py-5">
              <Image src={foto} alt="" width={96} height={96} sizes="96px" className={`size-20 shrink-0 rounded-2xl object-cover sm:size-24 ${n === 0 ? "opacity-60 grayscale" : ""}`} />
              <div className="min-w-0 grow">
                <h2 className="text-lg leading-snug">{p.nombre}</h2>
                {modelo && <p className="font-semibold">{modelo}</p>}
                <p className="text-tinta" aria-live="polite">
                  {n === null ? "A la venta, sin contar" : n === 0 ? "Vendido: no sale en el catálogo" : n === 1 ? "Queda 1" : `Quedan ${n}`}
                  {c && <span className="ml-2 inline-block rounded-full bg-amarillo px-2.5 text-sm font-semibold text-noche">Sin guardar</span>}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {n === 0
                    ? !c && <button type="button" disabled={!!envio} onClick={() => cambiar(clave, { fijo: null, vendidos: 0 })} className="boton min-h-11 bg-nube px-4 py-2 text-base hover:bg-amarillo" aria-label={`Volver a vender ${nombre}`}>Volver a vender</button>
                    : <>
                      {n !== null && n > 1 && <button type="button" disabled={!!envio} onClick={() => cambiar(clave, { ...c, vendidos: (c?.vendidos ?? 0) + 1 })} className="boton min-h-11 bg-azul-fuerte px-4 py-2 text-base text-white hover:bg-noche" aria-label={`Vendí 1 de ${nombre}`}>Vendí 1</button>}
                      <button type="button" disabled={!!envio} onClick={() => cambiar(clave, { fijo: 0, vendidos: 0 })} className={`boton min-h-11 px-4 py-2 text-base ${n !== null && n > 1 ? "bg-nube hover:bg-amarillo" : "bg-azul-fuerte text-white hover:bg-noche"}`} aria-label={`Quitar del catálogo: ${nombre}`}>{n !== null && n > 1 ? "Quitar" : "Vendido, quitar"}</button>
                    </>}
                  <label className="flex items-center gap-2 font-semibold">Tengo
                    <input type="text" inputMode="numeric" disabled={!!envio} value={n ?? ""} placeholder="?" aria-label={`Cuántos tienes de ${nombre}`}
                      onChange={(e) => { const s = e.target.value.replace(/\D/g, ""); cambiar(clave, { fijo: s === "" ? null : Math.min(Number(s), MAXIMO), vendidos: 0 }); }}
                      className="campo min-h-11 w-18 px-2 py-1.5 text-center tabular-nums" />
                  </label>
                  {c && !envio && <button type="button" onClick={() => cambiar(clave, { vendidos: 0 })} className="inline-flex min-h-11 items-center gap-1.5 px-2 font-semibold text-azul-fuerte underline underline-offset-4" aria-label={`Deshacer el cambio de ${nombre}`}><RotateCcw size={17} aria-hidden />Deshacer</button>}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {total > 0 && (
        <div className="sobre-oscuro fixed inset-x-0 bottom-0 z-40 bg-noche pb-[env(safe-area-inset-bottom)] text-white">
          <div className="contenedor flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-3 py-4">
            <p role="status" className="min-w-0 grow basis-56 leading-snug font-semibold">
              {recibido ? "GitHub lo recibió. Guardando, espera un momento." : envio ? "En GitHub, pulsa el botón verde «Create». Esta página se actualiza sola." : total === 1 ? "1 cambio sin guardar" : `${total} cambios sin guardar`}
            </p>
            {envio && !recibido && <button type="button" onClick={seguirEditando} className="min-h-11 font-semibold underline underline-offset-4">No lo envié, seguir editando</button>}
            {!recibido && <button type="button" disabled={lectura === "cargando"} onClick={enviar} className="boton bg-amarillo text-noche hover:bg-white max-sm:w-full">{envio ? "Abrir GitHub otra vez" : "Guardar cambios"}<ExternalLink size={19} strokeWidth={2.4} aria-hidden /></button>}
          </div>
        </div>
      )}
    </>
  );
}
