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

## Panel de ventas

Está en `/panel` (no hay enlaces hacia él en la tienda).

1. Marca «Vendido, quitar», «Vendí 1» o escribe cuántas unidades tienes.
2. Pulsa «Guardar cambios». Se abre GitHub con el registro ya escrito: pulsa el botón verde.
3. En unos 2 minutos la web muestra el cambio. Lo que queda en 0 sale del catálogo.

Cualquiera puede abrir la página, pero solo se aplican los cambios enviados desde la cuenta dueña del repositorio.
Los registros quedan en la pestaña Issues, visibles para todos mientras el repositorio sea público.
Las cantidades se guardan en `data/inventario.json` y tienen prioridad sobre el `stock` de `data/productos.ts`.

## Cambios frecuentes

| Quiero cambiar… | Archivo |
| --- | --- |
| WhatsApp, correo, horario, redes, modalidades de entrega | `config/tienda.ts` |
| Ventas y unidades que quedan | Panel de ventas: `/panel` |
| Productos, precios, ofertas | `data/productos.ts` |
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

No hay base de datos, registro de pedidos ni cobros en línea. El panel solo controla las unidades.
Las pantallas leen los productos solo desde `lib/catalogo.ts`, así que se puede conectar una base de datos cambiando ese archivo.
El pedido se arma en `lib/pedido.ts`: ahí se conectaría un registro de pedidos o una pasarela de pago.
