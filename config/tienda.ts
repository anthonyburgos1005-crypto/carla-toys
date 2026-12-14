/**
 * DATOS DE LA TIENDA: todo lo que cambia sin tocar el diseño está aquí.
 * Lo que está vacío ("") no se muestra en la web hasta que lo completes.
 */
export const tienda = {
  nombre: "CARLA TOYS",

  /**
   * Número de WhatsApp con código de país, solo dígitos.
   * 51 (Perú) + 974569793, sin "+", espacios ni guiones.
   */
  whatsapp: "51974569793",

  /** Moneda de los precios (código ISO) y formato regional. */
  moneda: "PEN",
  region: "es-PE",

  correo: "",
  direccion: "",
  horario: "",

  /** Enlaces completos, por ejemplo "https://www.instagram.com/tu-cuenta". */
  redes: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
  },

  /** Cuenta y repositorio de GitHub donde se guardan las ventas del panel. */
  repositorio: "anthonyburgos1005-crypto/carla-toys",

  /** Modalidades que el cliente puede elegir al pedir. */
  entregas: [
    { id: "envio", nombre: "Envío a domicilio", campo: "Dirección de entrega", ejemplo: "Calle, número, distrito y una referencia" },
    { id: "recojo", nombre: "Recojo", campo: "Punto de recojo", ejemplo: "¿Dónde te queda mejor recogerlo?" },
  ],
} as const;

export type ModalidadEntrega = (typeof tienda.entregas)[number]["id"];
