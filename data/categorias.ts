import type { Categoria } from "../lib/tipos.ts";

export const categorias: Categoria[] = [
  { id: "bebes-y-munecas", nombre: "Bebés y muñecas", descripcion: "Para cuidar, vestir y acompañar a todas partes.", color: "coral", portada: "maymay-baby" },
  { id: "mascotas-y-ponis", nombre: "Mascotas y ponis", descripcion: "Peluches y animalitos con sus accesorios.", color: "turquesa", portada: "mochila-mascota" },
  { id: "autos-y-pistas", nombre: "Autos y pistas", descripcion: "Para manejar, transformar y hacer carreras.", color: "amarillo", portada: "dinosaurio-pista" },
  { id: "superheroes", nombre: "Superhéroes", descripcion: "Figuras de acción listas para la misión.", color: "azul", portada: "spider-man" },
];
