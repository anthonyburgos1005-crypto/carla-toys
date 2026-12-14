# CARLA TOYS

Tienda virtual con catálogo, carrito y pedidos por WhatsApp.
Next.js, React, TypeScript, Tailwind CSS, Framer Motion y Lucide.

## Abrirla en tu computadora

```
npm install
npm run dev
```

Luego entra a http://localhost:3000. Otros comandos: `npm run build`, `npm start`, `npm test`.

## Publicación

Cada cambio en la rama `main` publica la web en GitHub Pages (`.github/workflows/publicar.yml`). Tarda unos 2 minutos.
Para editar sin instalar nada: abre el archivo en GitHub, pulsa el lápiz, cambia y guarda con "Commit changes".

- **Quitar la web de internet:** Settings → Pages → Unpublish site, o borra el repositorio.
- **Buscadores:** la web pide no aparecer en Google. Al lanzar la tienda, quita la línea `robots` de `app/layout.tsx`.

## Cambios frecuentes

| Quiero cambiar… | Archivo |
| --- | --- |
| WhatsApp, correo, horario, redes, modalidades de entrega | `config/tienda.ts` |
| Productos, precios, ofertas, stock | `data/productos.ts` |
| Categorías | `data/categorias.ts` |
| Logotipo | `components/Logo.tsx` (archivos para redes en `public/marca/`) |

### Precio, oferta y stock

```ts
precio: 59.9,              // null = "Precio a consultar"
precioPromocional: 49.9,   // aparece en Ofertas y el descuento se calcula solo
stock: 5,                  // 0 = Agotado, null = sin control
disponibilidad: "disponible",
novedad: true,             // etiqueta "Nuevo"
variantes: [{ id: "rojo", nombre: "Rojo", stock: 2 }],
```

Los filtros de precio, disponibilidad, ofertas y novedades aparecen solos cuando hay productos con esos datos.

### Agregar un juguete

1. Guarda la foto cuadrada en `public/productos/nombre-del-juguete.webp`.
2. Copia un bloque de `data/productos.ts` y cambia `id`, `sku`, `slug` y los textos. `id` y `slug` no se repiten.
3. Ejecuta `npm test`: avisa si falta una foto o hay un código repetido.

## Preparado, pero todavía no construido

No hay panel administrativo, base de datos, registro de pedidos ni cobros en línea.
Las pantallas leen los productos solo desde `lib/catalogo.ts`, así que se puede conectar una base de datos cambiando ese archivo.
El pedido se arma en `lib/pedido.ts`: ahí se conectaría un registro de pedidos o una pasarela de pago.
