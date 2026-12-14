export type Disponibilidad = "disponible" | "agotado" | "consultar";

export interface Variante {
  id: string;
  nombre: string;
  /** Si la variante cuesta distinto. Si no, usa el precio del producto. */
  precio?: number;
  stock?: number | null;
}

export interface Imagen {
  src: string;
  alt: string;
}

export interface Producto {
  /** Identificador único. No lo cambies: el carrito guardado lo usa. */
  id: string;
  /** Parte final de la dirección web: /producto/<slug> */
  slug: string;
  sku: string | null;
  nombre: string;
  /** Marca o línea impresa en la caja. */
  linea: string | null;
  categoria: string;
  /** La primera imagen es la portada. */
  imagenes: Imagen[];
  /** null = "Precio a consultar". */
  precio: number | null;
  /** Solo si hay una oferta real. El descuento se calcula solo. */
  precioPromocional: number | null;
  descripcion: string;
  caracteristicas: string[];
  contenido: string[];
  materiales: string | null;
  dimensiones: string | null;
  edad: string | null;
  disponibilidad: Disponibilidad;
  /** null = no se controla el stock de este producto. */
  stock: number | null;
  variantes: Variante[];
  novedad: boolean;
  /** Orden en portada: los destacados salen primero. */
  destacado: boolean;
  palabrasClave: string[];
  /** Slugs. Si está vacío se muestran otros de la misma categoría. */
  relacionados: string[];
}

export interface Categoria {
  id: string;
  nombre: string;
  descripcion: string;
  color: "azul" | "amarillo" | "coral" | "turquesa";
  /** Slug del producto cuyo recorte ilustra la categoría. */
  portada: string;
}

export interface LineaCarrito {
  productoId: string;
  varianteId: string | null;
  cantidad: number;
}
