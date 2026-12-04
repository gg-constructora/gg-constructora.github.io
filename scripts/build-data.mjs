#!/usr/bin/env node
/* ============================================================
   Build de datos + empaquetado para GitHub Pages.
   - Lee content/*.json (fuentes del CMS)
   - Genera assets/data/*.json que consume el sitio público
   - Copia el sitio público a dist/ (sin /admin, que vive en Netlify)
   Sin dependencias. Requiere Node >= 18.
   ============================================================ */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, cpSync, rmSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = join(root, "content");
const dataDir = join(root, "assets", "data");
const distDir = join(root, "dist");

const read = (p) => JSON.parse(readFileSync(join(contentDir, p), "utf8"));

/* ---- validaciones mínimas (no romper el sitio) ---- */
function sane(obj, fallback = {}) {
  return obj && typeof obj === "object" ? obj : fallback;
}

/* ---- contenido ---- */
const sitio = sane(read("sitio.json"));
// normalizar misión: el CMS guarda [{punto}], el sitio espera strings
sitio.mision = (Array.isArray(sitio.mision) ? sitio.mision : [])
  .map((m) => (typeof m === "string" ? m : String(m?.punto || "")))
  .filter(Boolean);
const contacto = sane(read("contacto.json"));
const serviciosRaw = sane(read("servicios.json"), { servicios: [] });
const servicios = (Array.isArray(serviciosRaw.servicios) ? serviciosRaw.servicios : [])
  .map((s, i) => ({
    titulo: String(s.titulo || `Servicio ${i + 1}`),
    texto: String(s.texto || ""),
    icono: String(s.icono || "llave"),
  }));

const CATEGORIAS = ["Obra nueva", "Refacciones", "Pintura", "Durlock y cielorrasos", "Pisos y revestimientos", "Electricidad", "Paisajismo", "Otros"];

const proyectosDir = join(contentDir, "proyectos");
const proyectos = existsSync(proyectosDir)
  ? readdirSync(proyectosDir)
      .filter((f) => f.endsWith(".json"))
      .map((f) => {
        try {
          return JSON.parse(readFileSync(join(proyectosDir, f), "utf8"));
        } catch {
          return null;
        }
      })
      .filter(Boolean)
      .map((p) => ({
        titulo: String(p.titulo || "Proyecto"),
        categoria: CATEGORIAS.includes(p.categoria) ? p.categoria : "Otros",
        fecha: String(p.fecha || ""),
        ubicacion: String(p.ubicacion || ""),
        descripcion: String(p.descripcion || ""),
        portada: String(p.portada || ""),
        galeria: Array.isArray(p.galeria)
          ? p.galeria.map((g) => ({ imagen: String(g?.imagen || "") })).filter((g) => g.imagen)
          : [],
        destacado: Boolean(p.destacado),
        orden: Number.isFinite(Number(p.orden)) ? Number(p.orden) : 999,
      }))
      .sort((a, b) => a.orden - b.orden || String(b.fecha).localeCompare(String(a.fecha)))
  : [];

/* ---- escribir datos ---- */
mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, "sitio.json"), JSON.stringify(sitio, null, 2));
writeFileSync(join(dataDir, "contacto.json"), JSON.stringify(contacto, null, 2));
writeFileSync(join(dataDir, "servicios.json"), JSON.stringify({ servicios }, null, 2));
writeFileSync(join(dataDir, "proyectos.json"), JSON.stringify(proyectos, null, 2));

/* ---- dist/ para GitHub Pages ---- */
rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });
for (const item of ["index.html", "404.html", "assets", "admin", "robots.txt"]) {
  const src = join(root, item);
  if (existsSync(src)) cpSync(src, join(distDir, item), { recursive: true });
}
// quitar datos "crudos" del dist (solo va el generado)
// (assets/data ya fue regenerado arriba y copiado con assets/)

console.log(`✔ datos generados: ${servicios.length} servicios, ${proyectos.length} proyectos`);
console.log(`✔ dist listo en ${distDir}`);
