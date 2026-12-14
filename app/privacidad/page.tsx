import type { Metadata } from "next";
import { Legal } from "@/components/Legal";

export const metadata: Metadata = { title: "Políticas de privacidad" };

export default function Pagina() {
  return <Legal titulo="Políticas de privacidad" secciones={[
    ["Qué datos te pedimos", "Al completar un pedido te pedimos tu nombre, la modalidad de entrega y una dirección o punto de recojo. La nota es opcional."],
    ["Qué hacemos con ellos", "Los usamos para escribir el mensaje del pedido. Nos llegan solo cuando tú presionas enviar en WhatsApp. Esta web no los guarda en ningún servidor."],
    ["Qué se guarda en tu navegador", "Tu carrito queda guardado en tu propio dispositivo para que no lo pierdas al actualizar la página. Puedes borrarlo vaciando el carrito o limpiando los datos del navegador."],
    ["WhatsApp", "Cuando continúas en WhatsApp se aplican también las políticas de ese servicio."],
    ["Consultas", "Si quieres saber qué datos tenemos de una conversación contigo o pedir que los borremos, escríbenos desde la página de contacto."],
  ]} />;
}
