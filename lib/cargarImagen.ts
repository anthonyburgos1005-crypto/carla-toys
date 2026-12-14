const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Sin servidor de imágenes: usa las copias ligeras que crea scripts/miniaturas.mjs */
export default function cargarImagen({ src, width }: { src: string; width: number }): string {
  if (!/^\/(productos|recortes)\//.test(src)) return src;
  return width <= 640 ? `${BASE}/min${src}` : `${BASE}${src}`;
}
