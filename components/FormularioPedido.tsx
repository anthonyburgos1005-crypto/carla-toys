"use client";

import { Check, Copy } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { tienda, type ModalidadEntrega } from "@/config/tienda";
import { claveDe } from "@/lib/carrito";
import { enlaceWhatsapp, mensajePedido, numeroWhatsapp, sitioPublico, type DatosCliente } from "@/lib/pedido";
import { acciones, useCarrito, useMontado } from "@/lib/useCarrito";
import { LineaDeCarrito, Totales } from "./CarritoLateral";
import { IconoWhatsapp } from "./Whatsapp";

const direccionWeb = () => {
  const sitio = sitioPublico(window.location.origin);
  return sitio && sitio + (process.env.NEXT_PUBLIC_BASE_PATH ?? "");
};

export function FormularioPedido() {
  const r = useCarrito();
  const montado = useMontado();
  const [modalidad, setModalidad] = useState<ModalidadEntrega>(tienda.entregas[0].id);
  const [errores, setErrores] = useState<{ nombre?: string; lugar?: string }>({});
  const [datos, setDatos] = useState<DatosCliente | null>(null);
  // Se calcula siempre con el carrito actual: si cambia una cantidad, cambia el mensaje.
  const mensaje = datos && mensajePedido(r, datos, direccionWeb());
  const [copiado, setCopiado] = useState<"si" | "no" | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const entrega = tienda.entregas.find((e) => e.id === modalidad)!;
  const hayNumero = numeroWhatsapp() !== null;

  if (!montado) return <p className="min-h-[60vh] text-tinta">Cargando tu pedido…</p>;
  if (r.detalles.length === 0)
    return (
      <div className="rounded-[2rem] bg-nube px-6 py-16 text-center">
        <h2 className="text-3xl">Tu carrito está vacío</h2>
        <p className="mt-3 mb-6 text-tinta">Agrega al menos un juguete para armar el pedido.</p>
        <Link href="/catalogo" className="boton bg-azul-fuerte text-white hover:bg-noche">Explorar catálogo</Link>
      </div>
    );

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const nuevos: DatosCliente = { nombre: String(d.get("nombre")), lugar: String(d.get("lugar")), nota: String(d.get("nota")), modalidad };
    const fallas = {
      nombre: nuevos.nombre.trim() ? undefined : "Escribe tu nombre para saber de quién es el pedido.",
      lugar: nuevos.lugar.trim() ? undefined : modalidad === "envio" ? "Escribe la dirección donde lo entregamos." : "Escribe el punto donde quieres recogerlo.",
    };
    setErrores(fallas);
    const primera = fallas.nombre ? "nombre" : fallas.lugar ? "lugar" : null;
    if (primera) { form.current?.querySelector<HTMLInputElement>(`#${primera}`)?.focus(); return; }
    setDatos(nuevos);
    setCopiado(null);
    const enlace = enlaceWhatsapp(mensajePedido(r, nuevos, direccionWeb()));
    if (enlace) window.open(enlace, "_blank", "noopener,noreferrer");
  };

  const copiar = async () => {
    try { await navigator.clipboard.writeText(mensaje!); setCopiado("si"); } catch { setCopiado("no"); }
  };
  const etiqueta = "mb-1.5 block font-display text-lg font-semibold";
  const error = (id: "nombre" | "lugar") => errores[id] && <p id={`error-${id}`} className="mt-1.5 font-semibold text-error">{errores[id]}</p>;

  return (
    <div className="grid items-start gap-x-14 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
      <form ref={form} noValidate onSubmit={enviar} onChange={() => setDatos(null)} className="space-y-6 max-lg:order-2">
        <h2 className="text-3xl">Tus datos</h2>
        <div>
          <label htmlFor="nombre" className={etiqueta}>Nombre</label>
          <input id="nombre" name="nombre" autoComplete="name" maxLength={80} aria-invalid={!!errores.nombre} aria-describedby={errores.nombre ? "error-nombre" : undefined} className="campo" />
          {error("nombre")}
        </div>
        <fieldset>
          <legend className={etiqueta}>¿Cómo lo quieres recibir?</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {tienda.entregas.map((m) => (
              <label key={m.id} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 border-linea px-4 font-semibold has-checked:border-azul has-checked:bg-nube">
                <input type="radio" name="modalidad" value={m.id} checked={modalidad === m.id} onChange={() => { setModalidad(m.id); setErrores((x) => ({ ...x, lugar: undefined })); }} className="size-5 accent-azul-fuerte" />{m.nombre}
              </label>
            ))}
          </div>
          <p className="mt-2 text-[0.95rem] text-tinta">El costo y la fecha se coordinan por WhatsApp.</p>
        </fieldset>
        <div>
          <label htmlFor="lugar" className={etiqueta}>{entrega.campo}</label>
          <input id="lugar" name="lugar" autoComplete={modalidad === "envio" ? "street-address" : "off"} maxLength={200} placeholder={entrega.ejemplo} aria-invalid={!!errores.lugar} aria-describedby={errores.lugar ? "error-lugar" : undefined} className="campo placeholder:text-tinta" />
          {error("lugar")}
        </div>
        <div>
          <label htmlFor="nota" className={etiqueta}>Nota <span className="font-normal text-tinta">(opcional)</span></label>
          <textarea id="nota" name="nota" rows={3} maxLength={400} className="campo resize-y" />
        </div>
        <button type="submit" className="boton w-full bg-turquesa text-lg text-noche hover:bg-amarillo"><IconoWhatsapp />{hayNumero ? "Enviar pedido por WhatsApp" : "Preparar mensaje de WhatsApp"}</button>
        <p className="text-[0.95rem] text-tinta">Tus datos viajan solo en el mensaje que tú envías. Esta web no los guarda.</p>

        {mensaje && (
          <section role="status" className="rounded-[1.75rem] bg-nube p-6">
            <h3 className="text-2xl">{hayNumero ? "Revisa WhatsApp para enviarlo" : "Tu mensaje está listo"}</h3>
            <p className="mt-1.5 text-tinta">{hayNumero ? "Abrimos una conversación con el pedido escrito. Falta que presiones enviar." : "La tienda aún no configuró su número de WhatsApp, así que no se pudo abrir la conversación. Puedes copiar el mensaje."}</p>
            <pre className="mt-4 max-h-[28rem] overflow-auto rounded-2xl bg-white p-4 font-sans text-base whitespace-pre-wrap">{mensaje}</pre>
            <div className="mt-4 flex flex-wrap gap-3">
              {hayNumero && <a href={enlaceWhatsapp(mensaje)!} target="_blank" rel="noopener noreferrer" className="boton bg-turquesa text-noche hover:bg-amarillo">Abrir WhatsApp</a>}
              <button type="button" onClick={copiar} className="boton bg-noche text-white hover:bg-azul-fuerte">{copiado === "si" ? <Check size={19} aria-hidden /> : <Copy size={19} aria-hidden />}{copiado === "si" ? "Copiado" : "Copiar mensaje"}</button>
              {hayNumero && <button type="button" onClick={acciones.vaciar} className="boton bg-white text-noche hover:bg-amarillo">Ya lo envié, vaciar carrito</button>}
            </div>
            {copiado === "no" && <p className="mt-3 font-semibold text-error">El navegador no permitió copiar. Selecciona el texto y cópialo a mano.</p>}
          </section>
        )}
      </form>

      <section aria-labelledby="t-resumen" className="rounded-[2rem] border-2 border-linea p-6 sm:p-8 lg:sticky lg:top-24">
        <h2 id="t-resumen" className="text-3xl">Resumen</h2>
        <ul className="mt-2 divide-y-2 divide-linea">{r.detalles.map((d) => <li key={claveDe(d.linea)}><LineaDeCarrito d={d} /></li>)}</ul>
        <div className="mt-2 border-t-2 border-linea pt-5"><Totales r={r} /></div>
      </section>
    </div>
  );
}
