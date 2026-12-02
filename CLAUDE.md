# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

- `npm run dev` — servidor de desarrollo de Vite
- `npm run build` — `tsc -b && vite build` (primero chequea tipos)
- `npm run lint` — ESLint
- `npm run preview` — sirve el build de producción

No hay test runner. Se verifica con `lint`, `build` y revisando la página a mano.

## Descripción general

Portfolio personal de Facundo Auciello, en https://facundoauciello.com. SPA con React 19 + TypeScript + Vite, sin librerías de UI ni de routing. El contenido es estático: no hay backend ni llamadas a ninguna API. Todo el texto de la interfaz está en español (Argentina) y los identificadores también (`proyectos`, `servicios`, `Presentacion`).

Es **una sola página**, pensada como CV (para postulaciones y LinkedIn): presentación como "Desarrollador Java Backend", botones (proyectos, GitHub, LinkedIn y CV), proyectos y contacto. La página para negocios, las demos y el router por hash se quitaron (quedan en el historial de git, hasta el commit `a351839`).

## Arquitectura

- **Sin router ni barra de navegación:** `App.tsx` arma la única página. `#proyectos` y `#contacto` son anclas; un efecto al montar baja hasta ellas si se entra con el enlace directo.
- **Datos (lo que se edita para cambiar el contenido):**
  - `src/data/proyectos.ts`: tipo `Proyecto` y los proyectos de la página del CV. Las tecnologías salen de un catálogo (`TEC`) con su logo en `public/tecnologias/*.svg` (de Devicon, MIT); se listan solo las principales de cada proyecto, no cada librería. La descripción no incluye cantidad de tests. Las imágenes van en `public/proyectos/<id>/` y se referencian con `/proyectos/<id>/archivo.png`. `enlaces.demo` es opcional y el botón "Ver demo" solo aparece si existe. `notaCodigo` se muestra cuando no hay enlace al código (por ejemplo, un repo privado).
  - `src/data/enlaces.ts`: `EMAIL`, `GITHUB`, `LINKEDIN` y `CV` (ruta del PDF en `public/`), usados por la presentación y el contacto.
- **Componentes:** `Presentacion` (nombre, descripción, texto y botones como `children`), `Proyectos` + `ProyectoCard` (carrusel de capturas, visor ampliado, estado, tecnologías y enlaces) y `Contacto`.
- **Estilos:** CSS plano en `App.css` e `index.css`.
- **`index.html`:** título, descripción y etiquetas Open Graph para la vista previa al compartir el enlace (LinkedIn). La imagen es `public/og.png` (1200 × 630) y se referencia con la URL completa.

## Publicación

Un `git push` a `main` publica el sitio solo: Cloudflare (Workers con archivos estáticos) corre `npm run build` y `npx wrangler deploy`, y `wrangler.jsonc` apunta a `./dist`. Se publica en unos 20 segundos, así que **no se hace push sin confirmación del dueño del repo**. Después de publicar conviene abrir https://facundoauciello.com y revisar la página.

## Contenido y privacidad

- Cada proyecto dice su estado real y no más: el consultorio está "entregado al cliente" (no está en producción) y Conectar Docentes es un "MVP en línea, todavía sin usuarios reales".
- El repo de Conectar Docentes es **privado**: no se enlaza su código (la tarjeta dice "Código disponible a pedido"). Las capturas de ese proyecto son solo de páginas públicas, sin datos de personas.
- Las capturas del consultorio usan datos y un nombre de profesional ficticios. Nunca usar el nombre real del dentista ni datos reales de pacientes.
- `docs/` es público: no poner ahí rutas de la computadora, claves ni los apuntes privados de cursos (viven en otra carpeta, fuera de los repos).

## Documentación

`docs/estado-sesiones.md` (registro de sesiones y pendientes), `docs/consultorio-odontologico.md` (el proyecto del consultorio) y `docs/stack-y-reglas.md` (stack y reglas para subir proyectos).
