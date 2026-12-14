import type { NextConfig } from "next";

/**
 * En GitHub Pages la web vive en una subcarpeta (/nombre-del-repositorio) y no
 * hay servidor: se exporta como archivos. El workflow define BASE_PATH.
 */
const basePath = process.env.BASE_PATH ?? "";
const estatica = process.env.ESTATICA === "1";

const config: NextConfig = {
  ...(estatica && { output: "export" as const, trailingSlash: true }),
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: estatica ? { loader: "custom", loaderFile: "./lib/cargarImagen.ts" } : { formats: ["image/webp"], qualities: [75, 85] },
  turbopack: { root: import.meta.dirname },
};

export default config;
