import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CompraProducto } from "@/components/CompraProducto";
import { Galeria } from "@/components/Galeria";
import { CUADRICULA, TarjetaProducto } from "@/components/TarjetaProducto";
import { obtenerCategoria, obtenerProducto, obtenerProductos, obtenerRelacionados } from "@/lib/catalogo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => obtenerProductos().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = obtenerProducto((await params).slug);
  return p ? { title: p.nombre, description: p.descripcion } : {};
}

function Lista({ titulo, items }: { titulo: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="text-2xl">{titulo}</h2>
      <ul className="mt-3 space-y-1.5">{items.map((t) => <li key={t} className="flex gap-3"><span className="mt-2.5 size-2 shrink-0 rounded-full bg-coral" aria-hidden />{t}</li>)}</ul>
    </section>
  );
}

export default async function Pagina({ params }: Props) {
  const p = obtenerProducto((await params).slug);
  if (!p) notFound();
  const categoria = obtenerCategoria(p.categoria);
  const datos = ([["Línea", p.linea], ["Edad recomendada", p.edad], ["Medidas", p.dimensiones], ["Materiales", p.materiales], ["Código", p.sku]] as const).filter(([, v]) => v);

  return (
    <>
      <div className="contenedor pt-6 pb-16 sm:pb-20">
        <nav aria-label="Ruta" className="mb-5 text-tinta">
          <ol className="flex flex-wrap gap-x-2">
            <li><Link href="/catalogo" className="underline-offset-4 hover:underline">Catálogo</Link></li>
            {categoria && <li><span aria-hidden>/ </span><Link href={`/catalogo?categoria=${categoria.id}`} className="underline-offset-4 hover:underline">{categoria.nombre}</Link></li>}
          </ol>
        </nav>
        <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="min-w-0 lg:sticky lg:top-24 lg:self-start"><Galeria imagenes={p.imagenes} /></div>
          <div>
            <h1 className="text-4xl sm:text-5xl">{p.nombre}</h1>
            <p className="mt-4 mb-6 max-w-[60ch] text-lg">{p.descripcion}</p>
            <CompraProducto producto={p} />
            <div className="mt-10 space-y-8 border-t-2 border-linea pt-8">
              <Lista titulo="Características" items={p.caracteristicas} />
              <Lista titulo="Qué trae" items={p.contenido} />
              {datos.length > 0 && (
                <section>
                  <h2 className="text-2xl">Ficha</h2>
                  <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">{datos.map(([k, v]) => <div key={k} className="contents"><dt className="text-tinta">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
      <section className="contenedor pb-20" aria-labelledby="t-rel">
        <h2 id="t-rel" className="mb-8 text-3xl sm:text-4xl">También te puede gustar</h2>
        <ul className={CUADRICULA}>{obtenerRelacionados(p).map((r) => <li key={r.id}><TarjetaProducto producto={r} /></li>)}</ul>
      </section>
    </>
  );
}
