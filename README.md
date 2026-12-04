# GG Constructora — Sitio web + Panel de administración

Sitio de presentación de **GG Constructora** (Resistencia, Chaco) publicado en
**GitHub Pages** con panel de administración privado basado en
**Decap CMS + login con cuenta de GitHub**.

- 🌐 Sitio público: <https://gg-constructora.github.io>
- 🔐 Panel admin: <https://gg-constructora-github-io.netlify.app/admin/> (solo con cuenta de GitHub autorizada)

---

## Índice

1. [Cómo funciona (arquitectura)](#1-cómo-funciona-arquitectura)
2. [Configuración inicial (una sola vez)](#2-configuración-inicial-una-sola-vez)
3. [Uso diario del panel](#3-uso-diario-del-panel)
4. [Subir fotos sin romper el diseño](#4-subir-fotos-sin-romper-el-diseño)
5. [Gestión de usuarios del panel](#5-gestión-de-usuarios-del-panel)
6. [Publicar y ver cambios](#6-publicar-y-ver-cambios)
7. [Problemas frecuentes](#7-problemas-frecuentes)
8. [Estructura del proyecto](#8-estructura-del-proyecto)

---

## 1. Cómo funciona (arquitectura)

```
┌──────────────┐   edita    ┌───────────────┐  commit   ┌──────────────┐
│ Administrador│ ─────────► │  Decap CMS    │ ────────► │ Repo GitHub  │
│ (navegador)  │            │  (panel web)  │           │  rama main   │
└──────┬───────┘            └──────┬────────┘           └──────┬───────┘
       │ login con cuenta GitHub   │ OAuth de Netlify           │
       └───────────────────────────┘                            ▼
                                                GitHub Actions (build datos)
                                                              │
                                                              ▼
                                                    GitHub Pages (sitio web)
```

- **GitHub** guarda TODO el contenido (textos, fotos, proyectos) con historial
  de cambios. Si algo se borra por error, se puede revertir.
- **El login es con la cuenta de GitHub** de cada persona. Decap CMS verifica
  que la persona tenga acceso de escritura al repositorio; si no lo tiene, no
  entra. No se guarda ninguna contraseña en el sitio.
- **Netlify** solo facilita el login (proxy OAuth) y sirve el panel en su
  dominio. (Ya no se usa Git Gateway: Netlify lo descontinuó.)
- **GitHub Actions** convierte el contenido del panel en los datos que lee la
  web y publica en Pages. Tarda ~1 minuto por cambio.

> ⚠️ El repositorio es **público** (GitHub Pages lo requiere en plan free).
> Nunca subas acá contraseñas, tokens o datos privados. El contenido del sitio
> es público por definición.

---

## 2. Configuración inicial (una sola vez)

### 2.1 — GitHub (ya hecho)

- Repo creado: `gg-constructora.github.io`
- Pages activo con *GitHub Actions* (lo despliega el workflow
  `.github/workflows/pages.yml` en cada commit).

### 2.2 — Crear la app OAuth en GitHub

1. Entrá a <https://github.com/settings/developers> → **OAuth Apps** →
   **New OAuth App**.
2. Completá:
   - **Application name:** `GG Constructora Panel`
   - **Homepage URL:** `https://gg-constructora-github-io.netlify.app`
   - **Authorization callback URL:** `https://api.netlify.com/auth/done`
3. Click **Register application**.
4. Copiá el **Client ID** y luego click **Generate a new client secret** y
   copiá el **Client secret** (se muestra una sola vez).

### 2.3 — Instalar el proveedor OAuth en Netlify

1. En Netlify, abrí tu proyecto `gg-constructora-github-io`.
2. Andá a **Project configuration → Access & security → OAuth →
   Authentication providers**.
3. Click **Install provider** (GitHub).
4. Pegá el **Client ID** y el **Client secret** de GitHub → **Install**.

### 2.4 — Hacer público el proyecto Netlify (importante)

Los proyectos nuevos de Netlify nacen **privados** (solo los ve el dueño).
Para que el panel y el login funcionen para otras personas:

1. En la pantalla del proyecto buscá **Make public** (o en Project
   configuration → General → Visitor access).
2. Confirmá. (No hay riesgo: esta copia muestra lo mismo que la web pública.)

### 2.5 — Probar el panel

1. Abrí <https://gg-constructora-github-io.netlify.app/admin/>
2. Click **Login with GitHub** → autorizá la app.
3. Editá algo, click **Publish**, esperá ~1 minuto.
4. Verificá el cambio en <https://gg-constructora.github.io>.

---

## 3. Uso diario del panel

Al entrar al panel vas a ver estas colecciones en la barra lateral:

| Colección | Qué se edita |
|---|---|
| **Inicio — textos** | Claim del hero, "por qué elegirnos", misión, visión, propuesta para empresas, etc. |
| **Contacto** | Teléfonos, WhatsApp, email, dirección, horario, redes, mapa. |
| **Servicios** | La lista de servicios con título, descripción e ícono. |
| **Proyectos** | La galería: crear/editar proyectos con fotos. |
| **Media** | Todas las fotos subidas (para reutilizar o borrar). |

**Importante:** después de editar, siempre click **Publish** (arriba a la
derecha). Ahí recién se guarda el cambio en GitHub y se publica en la web.

Para **borrar** un proyecto: abrirlo → botón **Delete** arriba → Publish.

---

## 4. Subir fotos sin romper el diseño

El sitio está preparado para que las fotos "entren" solas al diseño:

- **Todas las fotos se recortan automáticamente** a la proporción de la
  tarjeta (4:3). No importa si subís una foto vertical u horizontal: se va a
  ver bien.
- **La categoría se elige de una lista fija.** No se puede escribir una
  categoría nueva por error (si necesitás una nueva, pedila al desarrollador).
- **Recomendaciones para que cargue rápido:**
  - Ancho ideal: **1200 px** (con el teléfono alcanza).
  - Peso: **menos de 2 MB por foto**.
  - Nombre del archivo: sin espacios ni caracteres raros
    (ej. `obra-av-9-de-julio.jpg`).
- Si un proyecto queda **sin portada**, el sitio muestra una tarjeta con el
  logo (no se rompe nada).
- Si borrás una foto desde **Media** que está en uso, la tarjeta queda sin
  foto (no se rompe, pero revisá antes de borrar).

**Cómo subir un proyecto nuevo:**

1. Panel → **Proyectos** → botón **New proyecto**.
2. Completá **Título** (obligatorio), **Categoría**, **Fecha**, **Ubicación**.
3. **Foto de portada**: click en el cuadro → **Choose an image** → subir.
4. **Galería**: agregá más fotos con **Add** si querés.
5. **Orden**: número menor aparece primero. También podés reordenar
   arrastrando los proyectos en la lista de la colección.
6. **Publish**.

---

## 5. Gestión de usuarios del panel

Los usuarios del panel son **cuentas de GitHub con acceso al repositorio**.
Se gestionan en el repo: <https://github.com/gg-constructora/gg-constructora.github.io/settings/access>

| Rol en el repo | Qué puede hacer |
|---|---|
| **Admin** | Todo: editar contenido + gestionar usuarios del repo. |
| **Write** (editor) | Entrar al panel y publicar contenido, pero NO gestiona usuarios. |

**Dar acceso a una persona nueva:**

1. Que la persona se cree una cuenta de GitHub (gratis) si no tiene.
2. En el repo → **Settings → Collaborators → Add people**.
3. Escribí su usuario o email → elegí rol **Write** → **Add**.
4. La persona recibe una invitación por mail; al aceptarla ya puede entrar al
   panel con "Login with GitHub".

**Quitar el acceso:** Settings → Collaborators → click en la persona →
**Remove**.

> El dueño de la cuenta `gg-constructora` es el administrador principal: solo
> él puede invitar y quitar usuarios.

---

## 6. Publicar y ver cambios

1. En el panel, click **Publish**.
2. El CMS hace un commit a la rama `main` del repo (tarda unos segundos).
3. GitHub Actions construye el sitio y lo publica (≈ 1 minuto).
4. Refrescá <https://gg-constructora.github.io>. Si no ves el cambio:
   - esperá 1 minuto más, o
   - recargá con `Ctrl + Shift + R` (cache del navegador), o
   - mirá la pestaña **Actions** del repo: si el último build está verde, el
     sitio está actualizado.

---

## 7. Problemas frecuentes

| Problema | Solución |
|---|---|
| Al entrar al panel me dice que no tengo acceso | Tu cuenta de GitHub no tiene rol Admin/Write en el repo (ver sección 5). |
| No me carga el panel desde Netlify | Verificá que el proyecto esté **público** (sección 2.4). |
| Al loguearme falla el OAuth | Revisá que el Client ID/Secret estén instalados en Netlify (sección 2.3) y que el callback sea `https://api.netlify.com/auth/done`. |
| No veo los cambios en la web | Esperar 1 min, recargar con Ctrl+Shift+R, revisar pestaña Actions del repo. |
| Al publicar aparece un error | Revisar que el título del proyecto no esté vacío y que las fotos pesen menos de 2 MB. |
| Subí una foto gigante y no aparece | Reducirla (1200 px, < 2 MB) y volver a publicar. |
| Quiero cambiar la URL del mapa | Contacto → Link del mapa → pegar URL de Google Maps con `&output=embed`. |

---

## 8. Estructura del proyecto

```
gg-constructora.github.io/
├─ index.html                  # página pública (una sola página)
├─ 404.html
├─ robots.txt
├─ assets/
│  ├─ css/styles.css           # diseño (paleta y tipografías de la marca)
│  ├─ js/main.js               # render, filtros, lightbox, animaciones
│  ├─ img/
│  │  ├─ gg-logo-color.png     # logo a color (transparente)
│  │  ├─ gg-logo-white.png     # logo blanco (para fondos oscuros)
│  │  ├─ favicon.svg
│  │  └─ uploads/              # fotos que sube el admin desde el panel
│  └─ data/                    # GENERADO por el build (no editar a mano)
├─ content/                    # lo que edita el panel (fuentes)
│  ├─ sitio.json               # textos de la página
│  ├─ contacto.json            # teléfonos, email, dirección…
│  ├─ servicios.json           # lista de servicios
│  └─ proyectos/*.json         # un archivo por proyecto
├─ admin/                      # panel (config + pantalla de login)
├─ scripts/build-data.mjs      # build de datos (sin dependencias)
├─ .github/workflows/pages.yml # CI: build + deploy a Pages
├─ netlify.toml                # Netlify: build + hosting del panel
└─ README.md                   # esta guía
```

### Paleta y tipografías (de la marca)

| Color | HEX | Uso |
|---|---|---|
| Teal | `#0AA5B8` | fondos de sección, botones |
| Teal profundo | `#2B98AB` | degradados |
| Petróleo | `#005890` | header, footer, bandas oscuras |
| Verde corporativo | `#005C50` | títulos sobre blanco |
| Cobre | `#D89058` | acentos, logo |
| Rojo | `#D52C13` | números 1-2-3 de "Nuestra experiencia" |

Tipografías: **Montserrat** (títulos) + **DM Sans** (texto), vía Google Fonts.

---

## Para el desarrollador

- Probar en local:
  ```bash
  node scripts/build-data.mjs   # genera assets/data/*.json y dist/
  python3 -m http.server 8000   # luego abrir http://localhost:8000
  ```
  (requiere Node ≥ 18; el contenido por defecto ya está en el HTML, así que
  la página funciona incluso sin el build).
- El build normaliza los datos (ej. `mision: [{punto}]` → lista de strings) y
  filtra proyectos con categorías inválidas, para que el CMS no pueda romper
  el sitio.
- Las categorías de proyectos están definidas en **dos lugares** (mantener
  sincronizados si se agrega una):
  `admin/config.yml` y `assets/js/main.js` (`CATEGORIAS`).
- El backend de Decap es `github` con el proxy OAuth de Netlify
  (`base_url` por defecto `api.netlify.com`). No requiere Git Gateway ni
  Identity.
