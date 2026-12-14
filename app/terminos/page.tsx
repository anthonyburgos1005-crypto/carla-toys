import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Términos y condiciones" };

export default function Pagina() {
  return <Legal titulo="Términos y condiciones" secciones={[
    ["Cómo funciona un pedido", "El pedido que envías por WhatsApp es una solicitud. Queda confirmado cuando la tienda te responde con la disponibilidad y el total."],
    ["Precios", "Los productos que dicen “Precio a consultar” se confirman por WhatsApp antes de cerrar el pedido. En esta web no se realizan cobros."],
    ["Productos", "Las fotografías muestran el producto en su empaque. El fondo y la iluminación fueron editados para que se vea mejor. La edad recomendada y las funciones son las que indica el fabricante en la caja."],
    ["Entrega y recojo", "El costo, la fecha y el lugar se acuerdan contigo antes de confirmar."],
    ["Cambios y devoluciones", "Consulta las condiciones con la tienda antes de confirmar tu pedido."],
    ["Marcas", "Los nombres y marcas que aparecen en las cajas pertenecen a sus respectivos dueños."],
  ]} />;
}
