# GG Constructora — Manual

## Links

| Sitio | Link |
|---|---|
| 🌐 Página web | https://gg-constructora.github.io |
| 🔐 Panel de administración | https://gg-constructora.github.io/admin/ |
| 📧 Correo de gestión (Yahoo) | https://mail.yahoo.com |
| 🗄️ Repositorio (código) | https://github.com/gg-constructora/gg-constructora.github.io |

---

## Cómo entrar al panel

1. Abrí el **correo Yahoo de gestión** e iniciá sesión (es la vía de recuperación de contraseñas).
2. Abrí el **panel**: https://gg-constructora.github.io/admin/
3. Click **Login with Turbo** → **Sign in with GitHub** → entrá con la cuenta `gg-constructora`.
4. Listo, ya estás en el panel.

---

## Qué se puede editar

| Sección del panel | Para qué sirve |
|---|---|
| **Inicio — textos** | Claim, quiénes somos, misión, visión, propuesta, etc. |
| **Contacto** | Teléfonos, WhatsApp, email, dirección, horario, mapa. |
| **Servicios** | La lista de servicios con título, descripción e ícono. |
| **Proyectos** | La galería: crear y editar proyectos con fotos. |
| **Media** | Todas las fotos subidas. |

---

## Publicar un cambio (siempre igual)

1. Editás lo que quieras.
2. Click **Publish** (arriba a la derecha).
3. Esperá **1 minuto**.
4. Recargá la página web con **Ctrl + Shift + R**.

---

## Subir un proyecto con fotos

1. Panel → **Proyectos** → **New proyecto**.
2. Completá **Título** y elegí **Categoría** (de la lista).
3. **Foto de portada** → subir foto.
4. Agregá más fotos en **Galería** si querés.
5. **Publish**.

**Reglas de fotos (para que carguen rápido):**
- Cualquier foto sirve: se recorta sola al tamaño de la tarjeta.
- Ideal: 1200 px de ancho y menos de 2 MB.
- Nombre sin espacios ni símbolos (ej. `obra-9-de-julio.jpg`).

---

## Problemas frecuentes

| Problema | Solución |
|---|---|
| No puedo entrar al panel | Revisá que estás logueado en GitHub con la cuenta `gg-constructora`. |
| Olvidé la contraseña de GitHub | Recuperala desde el correo Yahoo de gestión. |
| No veo el cambio en la web | Esperá 1 min y recargá con Ctrl + Shift + R. |
| La foto no aparece | Reducila a menos de 2 MB y volvé a publicar. |

---

## Importante

- El repositorio es **público**. Nunca guardes contraseñas ni datos privados en el panel o en el repo.
- ¿Necesitás que otra persona entre al panel? Avisale al desarrollador: se le da acceso desde Turbo o GitHub.

---

## Para el desarrollador

- El sitio lee los datos generados en `assets/data/*.json`.
- Build local: `node scripts/build-data.mjs` (genera datos y `dist/`).
- El deploy lo hace GitHub Actions (`.github/workflows/pages.yml`) en cada commit.
- El panel usa el backend **turbo-github** de Decap (ID del sitio Turbo en `admin/config.yml`).
- Categorías de proyectos definidas en `admin/config.yml` y en `assets/js/main.js` (mantener sincronizadas).
