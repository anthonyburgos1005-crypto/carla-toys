import Image from "next/image";
import Link from "next/link";
import { CUADRICULA, TarjetaProducto } from "@/components/TarjetaProducto";
import { OsitoJugable } from "@/components/Logo";
import { Vitrina } from "@/components/Vitrina";
import { BotonWhatsapp, IconoWhatsapp } from "@/components/Whatsapp";
import { obtenerCategorias, obtenerDestacados, obtenerOfertas, obtenerProductos } from "@/lib/catalogo";

const fondos = { azul: "bg-azul-fuerte text-white sobre-oscuro", amarillo: "bg-amarillo", coral: "bg-coral", turquesa: "bg-turquesa" };
const pasos = [
  ["Elige tus juguetes", "Agrégalos al carrito y ajusta las cantidades."],
  ["Revisa el resumen", "Mira todo lo que llevas antes de pedir."],
  ["Completa tus datos", "Tu nombre y si prefieres envío o recojo."],
  ["Envía por WhatsApp", "El mensaje sale listo. Coordinamos contigo el resto."],
];

export default function Inicio() {
  const todos = obtenerProductos();
  const ofertas = obtenerOfertas();
  const novedades = todos.filter((p) => p.novedad && !p.destacado);
  const promos = ofertas.length ? ofertas : novedades;

  return (
    <>
      <section className="overflow-hidden bg-amarillo">
        <div className="contenedor grid items-end gap-x-12 gap-y-5 pt-10 pb-10 sm:pt-14 lg:grid-cols-[1.35fr_1fr] lg:pb-12">
          <h1 className="text-[clamp(2.7rem,7.2vw,6rem)] leading-[0.98] font-bold">¡La diversión tiene un nuevo lugar!</h1>
          <div className="lg:pb-2">
            <p className="max-w-[46ch] text-lg leading-relaxed sm:text-xl">Descubre juguetes increíbles y encuentra esa sorpresa especial que convierte cualquier momento en una aventura.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/catalogo" className="boton bg-noche px-6 text-white hover:bg-azul-fuerte">Explorar catálogo</Link>
              <BotonWhatsapp mensaje="Hola, CARLA TOYS. Quiero hacer una consulta." className="boton bg-white px-6 text-noche hover:bg-turquesa"><IconoWhatsapp />Contactar por WhatsApp</BotonWhatsapp>
            </div>
          </div>
        </div>
        <Vitrina />
      </section>

      <section className="contenedor py-16 sm:py-24" aria-labelledby="t-vitrina">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 sm:mb-10">
          <h2 id="t-vitrina" className="text-4xl sm:text-5xl">Lo que hay en la vitrina</h2>
          <Link href="/catalogo" className="font-display text-lg font-semibold text-azul-fuerte underline decoration-2 underline-offset-4 hover:text-noche">Ver los {todos.length} juguetes</Link>
        </div>
        <ul className={CUADRICULA}>{obtenerDestacados().slice(0, 8).map((p) => <li key={p.id}><TarjetaProducto producto={p} /></li>)}</ul>
      </section>

      <section className="contenedor pb-16 sm:pb-24" aria-labelledby="t-categorias">
        <h2 id="t-categorias" className="mb-8 text-4xl sm:text-5xl">¿Qué le gusta a quien lo recibe?</h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {obtenerCategorias().map((c) => (
            <li key={c.id}>
              <Link href={`/catalogo?categoria=${c.id}`} className={`group relative flex h-56 overflow-hidden rounded-[2rem] sm:h-64 ${fondos[c.color]}`}>
                <div className="relative z-10 flex w-[52%] flex-col p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl">{c.nombre}</h3>
                  <p className="mt-2 leading-snug max-sm:text-base">{c.descripcion}</p>
                </div>
                <div className="absolute right-0 bottom-0 h-[92%] w-[50%]">
                  <Image src={`/recortes/${c.portada}.webp`} alt="" fill sizes="(min-width: 768px) 300px, 50vw" className="object-contain object-bottom pr-4 pb-4 transition-transform duration-500 ease-salida group-hover:-translate-y-2 group-hover:scale-105" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-nube py-14 sm:py-20" aria-labelledby="t-promos">
        <div className="contenedor">
          {promos.length > 0 ? (
            <>
              <h2 id="t-promos" className="mb-8 text-4xl sm:text-5xl">{ofertas.length ? "Ofertas de hoy" : "Recién llegados"}</h2>
              <ul className={CUADRICULA}>{promos.slice(0, 4).map((p) => <li key={p.id}><TarjetaProducto producto={p} /></li>)}</ul>
            </>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
              <div>
                <h2 id="t-promos" className="text-3xl sm:text-4xl">Ofertas, solo cuando son de verdad</h2>
                <p className="mt-2 max-w-[60ch] text-lg text-tinta">Hoy no hay promociones activas. Cuando un juguete baje de precio, lo verás aquí con el precio anterior al lado.</p>
              </div>
              <BotonWhatsapp mensaje="Hola, CARLA TOYS. ¿Tienen alguna promoción?" className="boton bg-noche text-white hover:bg-azul-fuerte"><IconoWhatsapp />Preguntar por promociones</BotonWhatsapp>
            </div>
          )}
        </div>
      </section>

      <section className="sobre-oscuro overflow-x-clip bg-azul-fuerte text-white" aria-labelledby="t-nosotros">
        <div className="contenedor grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 id="t-nosotros" className="text-[clamp(2.4rem,5.4vw,4.5rem)]">Pequeñas sorpresas, grandes momentos.</h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed sm:text-xl">En CARLA TOYS creemos que la diversión está en los pequeños detalles. Queremos acercarte a un mundo de juguetes y sorpresas donde cada producto pueda convertirse en un momento especial.</p>
          </div>
          <OsitoJugable className="mx-auto w-48 sm:w-64 lg:w-72" />
        </div>
      </section>

      <section className="contenedor py-16 sm:py-24" aria-labelledby="t-pasos">
        <h2 id="t-pasos" className="mb-10 text-4xl sm:text-5xl">Pedir es así de fácil</h2>
        <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map(([t, d], i) => (
            <li key={t} className="flex gap-4 lg:block">
              <span className={`grid size-14 shrink-0 place-items-center rounded-full font-display text-2xl font-semibold ${[fondos.amarillo, fondos.coral, fondos.turquesa, "bg-noche text-white"][i]}`} aria-hidden>{i + 1}</span>
              <div className="lg:mt-5"><h3 className="text-2xl">{t}</h3><p className="mt-1.5 text-tinta">{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] bg-turquesa p-7 sm:p-10">
          <div>
            <h3 className="text-2xl sm:text-3xl">¿Buscas un regalo y no sabes cuál?</h3>
            <p className="mt-2 max-w-[56ch] text-lg">Cuéntanos para quién es. Te atendemos de forma personalizada por WhatsApp y vemos contigo si conviene envío o recojo.</p>
          </div>
          <BotonWhatsapp mensaje="Hola, CARLA TOYS. Busco un regalo y quisiera una recomendación." className="boton bg-noche text-white hover:bg-white hover:text-noche"><IconoWhatsapp />Pedir una recomendación</BotonWhatsapp>
        </div>
      </section>
    </>
  );
}
