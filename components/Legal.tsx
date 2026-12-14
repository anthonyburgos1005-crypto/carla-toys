export function Legal({ titulo, secciones }: { titulo: string; secciones: [string, string][] }) {
  return (
    <article className="contenedor pt-8 pb-20 sm:pt-12">
      <h1 className="mb-8 max-w-[16ch] text-5xl sm:text-6xl">{titulo}</h1>
      <div className="max-w-[68ch] space-y-8">{secciones.map(([t, d]) => <section key={t}><h2 className="text-2xl">{t}</h2><p className="mt-2 text-lg text-tinta">{d}</p></section>)}</div>
    </article>
  );
}
