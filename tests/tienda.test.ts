import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { afterEach, test } from "node:test";
import { agregar, fijarCantidad, leerGuardado, resumir } from "../lib/carrito.ts";
import { disponibilidadDe, filtrar, filtrosUtiles, enVenta, obtenerCategoria, obtenerCategorias, obtenerEnVenta, obtenerProductos, obtenerRelacionados } from "../lib/catalogo.ts";
import { aplicarInventario, aplicarTexto, articulosDe, cantidadCon, escribirCambios } from "../lib/inventario.ts";
import { anotar, cantidadesDe, enlaceGuardar } from "../lib/panel.ts";
import { enlaceWhatsapp, mensajePedido, sitioPublico, textoTotal } from "../lib/pedido.ts";
import { porcentajeDescuento, precioFinal, tieneOferta } from "../lib/precio.ts";

const P = obtenerProductos();
// Las pruebas no dependen de lo que se haya vendido en la tienda real.
P.forEach((p) => { p.stock = null; p.variantes = p.variantes.map(({ stock, ...v }) => v); });
const copia = structuredClone(P);
afterEach(() => P.forEach((p, i) => Object.assign(p, structuredClone(copia[i]))));
const plano = (s: string) => s.replace(/ /g, " ");

test("catálogo íntegro: ids, slugs, categorías y fotos", () => {
  assert.equal(new Set(P.map((p) => p.id)).size, P.length);
  assert.equal(new Set(P.map((p) => p.slug)).size, P.length);
  const fotos = P.flatMap((p) => p.imagenes.map((i) => i.src));
  assert.equal(new Set(fotos).size, fotos.length, "ninguna foto se repite");
  for (const f of fotos) assert.ok(existsSync(`public${f}`), f);
  for (const p of P) assert.ok(obtenerCategoria(p.categoria), p.categoria);
});

test("buscador: tildes, plurales y varias palabras", () => {
  const slugs = (texto: string) => filtrar(P, { texto }).map((p) => p.slug);
  assert.deepEqual(slugs("hombre arana"), ["spider-man"]);
  assert.ok(slugs("MUÑECAS").length >= 4);
  assert.ok(slugs("munecas").length >= 4);
  assert.deepEqual(slugs("bebé biberón").sort(), ["bebe-comedor", "maymay-baby"]);
  assert.deepEqual(slugs("oculista"), ["hayley-oculista"]);
  assert.deepEqual(slugs("CT-004"), ["dinosaurio-pista"]);
  assert.deepEqual(slugs("bicicleta"), []);
  assert.equal(slugs("   ").length, P.length);
});

test("filtros: solo aparecen cuando los datos los justifican", () => {
  P.forEach((p) => (p.novedad = false));
  assert.deepEqual(filtrosUtiles(P), { precio: null, disponibilidad: false, ofertas: false, novedades: false });
  Object.assign(P[0], { precio: 100, precioPromocional: 80, stock: 3, novedad: true });
  Object.assign(P[1], { precio: 50 });
  assert.deepEqual(filtrosUtiles(P), { precio: { min: 50, max: 80 }, disponibilidad: true, ofertas: true, novedades: true });
  assert.deepEqual(filtrar(P, { precioMax: 60 }).map((p) => p.id), [P[1].id]);
  assert.deepEqual(filtrar(P, { soloOfertas: true }).map((p) => p.id), [P[0].id]);
  assert.deepEqual(filtrar(P, { orden: "menor-precio" }).slice(0, 2).map((p) => p.id), [P[1].id, P[0].id]);
});

test("ofertas: solo cuenta un precio promocional menor", () => {
  assert.equal(tieneOferta({ precio: 100, precioPromocional: 100 }), false);
  assert.equal(tieneOferta({ precio: null, precioPromocional: 50 }), false);
  assert.equal(porcentajeDescuento({ precio: 100, precioPromocional: 75 }), 25);
});

test("variantes y stock", () => {
  Object.assign(P[0], { precio: 100, stock: 0, variantes: [{ id: "azul", nombre: "Azul", precio: 120, stock: 2 }] });
  assert.equal(precioFinal(P[0], "azul"), 120);
  assert.equal(disponibilidadDe(P[0]), "agotado");
  assert.equal(disponibilidadDe(P[0], "azul"), "disponible");
  assert.equal(agregar([], P[0].id, "azul", 5)[0].cantidad, 2);
  assert.deepEqual(agregar([], P[0].id, null, 1), []);
});

test("carrito: suma, cambia, elimina y calcula", () => {
  Object.assign(P[0], { precio: 19.9 });
  let c = agregar([], P[0].id, null, 1);
  c = agregar(c, P[0].id, null, 2);
  c = agregar(c, P[1].id, null, 1);
  const r = resumir(c);
  assert.equal(r.unidades, 4);
  assert.equal(r.total, 59.7);
  assert.equal(r.sinPrecio, 1);
  assert.match(textoTotal(r), /59[.,]70 \+ 1 por confirmar/);
  assert.equal(fijarCantidad(c, P[0].id, null, 0).length, 1);
  assert.equal(textoTotal(resumir(agregar([], P[2].id, null, 1))), "Por confirmar");
});

test("localStorage dañado no rompe la tienda", () => {
  assert.deepEqual(leerGuardado("{roto"), []);
  assert.deepEqual(leerGuardado('{"a":1}'), []);
  assert.deepEqual(leerGuardado('[null,{"productoId":"no-existe","cantidad":1},{"productoId":"ct-001","cantidad":-3},{"productoId":"ct-002","cantidad":2}]'), [
    { productoId: "ct-002", varianteId: null, cantidad: 2 },
  ]);
});

test("carrito guardado sin variante se descarta si ahora hay que elegir una", () => {
  Object.assign(P[0], { variantes: [{ id: "a", nombre: "A" }] });
  assert.deepEqual(leerGuardado(`[{"productoId":"${P[0].id}","varianteId":null,"cantidad":1}]`), []);
  assert.deepEqual(leerGuardado(`[{"productoId":"${P[0].id}","varianteId":"z","cantidad":1}]`), []);
  assert.equal(leerGuardado(`[{"productoId":"${P[0].id}","varianteId":"a","cantidad":1}]`).length, 1);
});

test("mensaje de WhatsApp completo", () => {
  Object.assign(P[0], { precio: 50 });
  const r = resumir(agregar(agregar([], P[0].id, null, 2), P[1].id, null, 1));
  const m = plano(mensajePedido(r, { nombre: " Ana & Luis ", modalidad: "recojo", lugar: "Plaza central", nota: "" }));
  for (const parte of ["Nombre: Ana & Luis", "Cantidad: 2", "S/ 50.00", "S/ 100.00", "Precio: por confirmar", "Entrega: Recojo", "Punto de recojo: Plaza central", "Total: S/ 100.00 + 1 por confirmar"]) assert.ok(m.includes(parte), `${parte}\n${m}`);
  assert.ok(!m.includes("Nota:"));
  assert.ok(m.includes("Unidades: 3"));
  assert.ok(!m.includes("http"));
  assert.equal(sitioPublico("http://localhost:3210"), "");
  const conEnlace = mensajePedido(r, { nombre: "Ana", modalidad: "envio", lugar: "x", nota: "" }, sitioPublico("https://ejemplo.test"));
  assert.ok(conEnlace.includes(`https://ejemplo.test/producto/${P[0].slug}`));
  assert.match(enlaceWhatsapp("hola")!, /^https:\/\/wa\.me\/51974569793\?text=hola$/);
  assert.equal(enlaceWhatsapp(m, ""), null);
  const url = new URL(enlaceWhatsapp(m, "+00 000-000-000")!);
  assert.equal(url.pathname, "/00000000000");
  assert.equal(url.searchParams.get("text"), m);
});

test("relacionados: nunca el mismo producto", () => {
  for (const p of P) {
    const r = obtenerRelacionados(p);
    assert.equal(r.length, 4);
    assert.ok(!r.includes(p));
  }
});

test("vendido: sale de la tienda, pero conserva su ficha", () => {
  const p = P.find((x) => x.slug === "spider-man")!;
  p.stock = 0;
  assert.ok(!obtenerEnVenta().includes(p));
  assert.ok(obtenerProductos().includes(p));
  assert.notEqual(obtenerCategorias().find((c) => c.id === p.categoria)!.portada, p.slug);
  for (const x of P) assert.ok(!obtenerRelacionados(x).includes(p));
  const d = P.find((x) => x.variantes.length)!;
  d.variantes[0].stock = 0;
  assert.ok(enVenta(d), "quedan otros modelos");
  d.variantes.forEach((v) => (v.stock = 0));
  assert.ok(!enVenta(d));
});

test("panel: los cambios llegan igual a GitHub", () => {
  const claves = new Set(articulosDe(P).map((a) => a.clave));
  assert.ok(claves.has("ct-031:verde") && !claves.has("ct-031"));
  const cambios = { "ct-001": { vendidos: 2 }, "ct-002": { fijo: 5, vendidos: 1 }, "ct-003": { fijo: null, vendidos: 0 }, "ct-031:verde": { fijo: 0, vendidos: 0 } };
  const texto = escribirCambios(cambios);
  assert.equal(texto, "ct-001 -2\nct-002 = 4\nct-003 = sin contar\nct-031:verde = 0");
  const cuerpo = "Cambios del panel\r\n\r\n```\r\n" + texto.replaceAll("\n", "\r\n") + "\r\n```\r\n- Zooa: -2";
  assert.deepEqual(aplicarTexto({ "ct-001": 1, "ct-003": 7, "ct-010": 3 }, cuerpo, claves), { "ct-001": 0, "ct-002": 4, "ct-010": 3, "ct-031:verde": 0 });
  assert.throws(() => aplicarTexto({}, "ct-999 = 1", claves), /No existe/);
  assert.throws(() => aplicarTexto({}, "ct-001 -1", claves), /no tiene cantidad/);
  assert.throws(() => aplicarTexto({}, "hola; rm -rf", claves), /No hay cambios/);
  assert.equal(cantidadCon(null, { vendidos: 0 }), null);
  const q = aplicarInventario(P, { "ct-002": 0, "ct-031:verde": 2 });
  assert.equal(q.find((p) => p.id === "ct-002")!.stock, 0);
  assert.equal(q.find((p) => p.id === "ct-031")!.variantes[0].stock, 2);
});

test("panel: anota, deshace y arma el enlace", () => {
  const a = articulosDe(P);
  const cant = cantidadesDe(P, { "ct-001": 3 });
  assert.equal(cant["ct-001"], 3);
  assert.equal(cant["ct-005"], null);
  let c = anotar({}, "ct-001", 3, { vendidos: 1 });
  c = anotar(c, "ct-005", null, { fijo: 0, vendidos: 0 });
  assert.deepEqual(anotar({}, "ct-001", 3, { fijo: 3, vendidos: 0 }), {});
  assert.deepEqual(Object.keys(anotar(c, "ct-005", null, { vendidos: 0 })), ["ct-001"]);
  const u = new URL(enlaceGuardar("ABC", c, a, cant));
  assert.equal(u.origin + u.pathname, "https://github.com/anthonyburgos1005-crypto/carla-toys/issues/new");
  assert.equal(u.searchParams.get("title"), "Ventas ABC");
  const claves = new Set(a.map((x) => x.clave));
  const r = aplicarTexto({ "ct-001": 3 }, u.searchParams.get("body")!, claves);
  assert.deepEqual(r, { "ct-001": 2, "ct-005": 0 });
  const todo = Object.fromEntries(a.map((x) => [x.clave, { fijo: 999, vendidos: 0 }]));
  const largo = enlaceGuardar("ABC", todo, a, cant);
  assert.ok(largo.length < 7000, String(largo.length));
  assert.equal(Object.keys(aplicarTexto({}, new URL(largo).searchParams.get("body")!, claves)).length, a.length);
});
