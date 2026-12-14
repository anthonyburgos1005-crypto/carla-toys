import Link from "next/link";
import { tienda } from "@/config/tienda";
import { Logo } from "./Logo";
import { BotonWhatsapp, IconoWhatsapp } from "./Whatsapp";

const nombresRedes = { facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" } as const;
export const redesActivas = () => (Object.keys(nombresRedes) as (keyof typeof nombresRedes)[]).filter((r) => tienda.redes[r] !== "").map((r) => ({ nombre: nombresRedes[r], url: tienda.redes[r] as string }));

export function Footer() {
  const redes = redesActivas();
  const enlace = "inline-block py-1.5 text-white/85 underline-offset-4 hover:text-white hover:underline";
  return (
    <footer className="sobre-oscuro bg-noche pt-16 pb-28 text-white sm:pb-12">
      <div className="contenedor grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr]">
        <div>
          <span className="inline-block rounded-[1.75rem] bg-white px-7 py-5"><Logo className="h-36 w-auto" /></span>
          <p className="mt-4 max-w-[34ch] text-white/85">Juguetes y sorpresas para convertir un día cualquiera en una aventura.</p>
        </div>
        <nav aria-label="Pie de página">
          <h2 className="mb-2 text-xl">Navegación</h2>
          <ul>{[["/", "Inicio"], ["/catalogo", "Catálogo"], ["/ofertas", "Ofertas"], ["/nosotros", "Nosotros"]].map(([h, t]) => <li key={h}><Link className={enlace} href={h}>{t}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-2 text-xl">Información</h2>
          <ul>{[["/contacto", "Contacto"], ["/privacidad", "Políticas de privacidad"], ["/terminos", "Términos y condiciones"]].map(([h, t]) => <li key={h}><Link className={enlace} href={h}>{t}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="mb-3 text-xl">Hablemos</h2>
          <BotonWhatsapp mensaje="Hola, CARLA TOYS. Quiero hacer una consulta." className="boton bg-turquesa text-noche hover:bg-white"><IconoWhatsapp />Escribir por WhatsApp</BotonWhatsapp>
          {tienda.correo !== "" && <p className="mt-3"><a className={enlace} href={`mailto:${tienda.correo}`}>{tienda.correo}</a></p>}
          {redes.length > 0 && <ul className="mt-3 flex flex-wrap gap-x-4">{redes.map((r) => <li key={r.nombre}><a className={enlace} href={r.url} target="_blank" rel="noopener noreferrer">{r.nombre}</a></li>)}</ul>}
        </div>
      </div>
      <p className="contenedor mt-12 border-t border-white/20 pt-6 text-[0.95rem] text-white/75">© {new Date().getFullYear()} CARLA TOYS. Todos los derechos reservados.</p>
    </footer>
  );
}
