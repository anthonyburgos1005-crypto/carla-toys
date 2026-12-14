// Aplica al inventario los cambios que llegan desde el panel (variable CAMBIOS).
import { readFileSync, writeFileSync } from "node:fs";
import { productos } from "../data/productos.ts";
import { aplicarTexto, articulosDe } from "../lib/inventario.ts";

const archivo = new URL("../data/inventario.json", import.meta.url);
const actual = JSON.parse(readFileSync(archivo, "utf8"));
const claves = new Set(articulosDe(productos).map((a) => a.clave));
writeFileSync(archivo, `${JSON.stringify(aplicarTexto(actual, process.env.CAMBIOS ?? "", claves), null, 2)}\n`);
