// Crea una copia de 640 px de cada foto en public/min para la versión estática.
import { mkdir, readdir } from "node:fs/promises";
import sharp from "sharp";

for (const carpeta of ["productos", "recortes"]) {
  await mkdir(`public/min/${carpeta}`, { recursive: true });
  const fotos = (await readdir(`public/${carpeta}`)).filter((f) => f.endsWith(".webp"));
  await Promise.all(fotos.map((f) => sharp(`public/${carpeta}/${f}`).resize({ width: 640, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/min/${carpeta}/${f}`)));
  console.log(`${carpeta}: ${fotos.length} miniaturas`);
}
