import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OsitoJugable } from "@/components/Logo";
import { BotonWhatsapp, IconoWhatsapp } from "@/components/Whatsapp";

export const metadata: Metadata = { title: "Nosotros" };

const atencion = [
  ["Atención personalizada", "Nos cuentas qué buscas y te ayudamos a elegir."],
  ["Pedidos sencillos", "Armas el carrito y el mensaje se escribe solo."],
  ["Envío o recojo", "Eliges la modalidad y coordinamos contigo los detalles."],
  ["Todo por WhatsApp", "Preguntas, confirmación y seguimiento en la misma conversación."],
];

export default function Pagina() {
  return (
    <>
      <section className="sobre-oscuro overflow-x-clip bg-azul-fuerte text-white">
        <div className="contenedor grid items-center gap-10 py-14 sm:py-24 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h1 className="text-[clamp(2.7rem,6.4vw,5.4rem)]">Pequeñas sorpresas, grandes momentos.</h1>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed sm:text-xl">En CARLA TOYS creemos que la diversión está en los pequeños detalles. Queremos acercarte a un mundo de juguetes y sorpresas donde cada producto pueda convertirse en un momento especial.</p>
          </div>
          <OsitoJugable className="mx-auto w-52 sm:w-72" />
        </div>
      </section>
      <section className="contenedor grid items-center gap-x-16 gap-y-10 py-16 sm:py-24 lg:grid-cols-2" aria-labelledby="t-atencion">
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem]"><Image src="/productos/zooa-musical-detalle-1.webp" alt="Rostro sonriente de la muñeca Zooa" fill sizes="(min-width: 1024px) 300px, 45vw" className="object-cover" /></div>
          <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[2rem]"><Image src="/productos/conejito-carrito-detalle-1.webp" alt="Conejito rosado de peluche en su carrito" fill sizes="(min-width: 1024px) 300px, 45vw" className="object-cover" /></div>
        </div>
        <div>
          <h2 id="t-atencion" className="text-4xl sm:text-5xl">Así te atendemos</h2>
          <dl className="mt-8 space-y-6">{atencion.map(([t, d]) => <div key={t}><dt className="font-display text-2xl font-semibold">{t}</dt><dd className="mt-1 text-lg text-tinta">{d}</dd></div>)}</dl>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/catalogo" className="boton bg-azul-fuerte text-white hover:bg-noche">Explorar catálogo</Link>
            <BotonWhatsapp mensaje="Hola, CARLA TOYS. Quiero hacer una consulta." className="boton bg-turquesa text-noche hover:bg-amarillo"><IconoWhatsapp />Escribir por WhatsApp</BotonWhatsapp>
          </div>
        </div>
      </section>
    </>
  );
}
