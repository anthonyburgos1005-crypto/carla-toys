import type { Metadata } from "next";
import { redesActivas } from "@/components/Footer";
import { BotonWhatsapp, IconoWhatsapp } from "@/components/Whatsapp";
import { tienda } from "@/config/tienda";

export const metadata: Metadata = { title: "Contacto" };

export default function Pagina() {
  const datos = ([["Correo", tienda.correo], ["Dirección", tienda.direccion], ["Horario", tienda.horario]] as [string, string][]).filter(([, v]) => v);
  const redes = redesActivas();
  return (
    <div className="contenedor pt-8 pb-20 sm:pt-12">
      <div className="rounded-[2rem] bg-turquesa px-7 py-14 sm:px-14 sm:py-20">
        <h1 className="text-[clamp(2.3rem,11vw,4.5rem)]">Conversemos</h1>
        <p className="mt-5 mb-8 max-w-[52ch] text-lg sm:text-xl">Pregunta por un juguete, confirma un precio o pide una recomendación para un regalo. Te respondemos por WhatsApp.</p>
        <div className="flex flex-wrap gap-3">
          <BotonWhatsapp mensaje="Hola, CARLA TOYS. Quiero hacer una consulta." className="boton bg-noche text-white hover:bg-azul-fuerte"><IconoWhatsapp />Escribir por WhatsApp</BotonWhatsapp>
          <BotonWhatsapp mensaje="Hola, CARLA TOYS. Busco un regalo y quisiera una recomendación." className="boton bg-white text-noche hover:bg-amarillo">Pedir una recomendación</BotonWhatsapp>
        </div>
      </div>
      {(datos.length > 0 || redes.length > 0) && (
        <dl className="mt-12 grid gap-8 sm:grid-cols-3">
          {datos.map(([k, v]) => <div key={k}><dt className="font-display text-2xl font-semibold">{k}</dt><dd className="mt-1 text-lg text-tinta">{v}</dd></div>)}
          {redes.length > 0 && <div><dt className="font-display text-2xl font-semibold">Redes</dt>{redes.map((r) => <dd key={r.nombre} className="mt-1 text-lg"><a className="text-azul-fuerte underline underline-offset-4" href={r.url} target="_blank" rel="noopener noreferrer">{r.nombre}</a></dd>)}</div>}
        </dl>
      )}
    </div>
  );
}
