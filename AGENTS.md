# [NOMBRE DEL PROYECTO]
<!-- Cópialo a la raíz del repositorio del examen y rellena lo que va entre corchetes. -->

Aplicación web de [qué hace, en una frase según el enunciado].
Autora: Norah Mora Maestro · 2ºDAW · 2026

---

## 0. QUIÉN MANDA Y CÓMO TRABAJAMOS (LEER ANTES DE NADA)

- La autora del proyecto soy yo. Tú eres una **ayuda**: tengo que entender y saber defender **cada línea**.
- **Trabaja SOLO en lo que te pida en cada mensaje.** Normalmente será **una historia de usuario (HU) cada vez**.
- **No te adelantes**: no crees vistas, rutas, estilos ni funciones que no te haya pedido.
- Antes de escribir código, dime en 2-4 líneas **qué archivos vas a tocar y qué vas a hacer**. Si la petición es ambigua, pregunta.
- Después de cada cambio, explícame **brevemente** qué hace el código nuevo (en español, sin tecnicismos innecesarios).
- Cambios **pequeños**. Si algo requiere más de ~40 líneas nuevas, divídelo y pregúntame.
- **No ejecutes `git commit` ni `git push`**: los hago yo.
- Si encuentras un error en algo que no te he pedido, **avísame**, no lo arregles por tu cuenta.

---

## 1. ESPECIFICACIONES TÉCNICAS (NO SALIRSE DE AQUÍ)

- Proyecto creado con **Express Generator** (`npx express-generator --view=ejs`).
- Plantillas **EJS** con **partials** (`views/partials/`).
- **HTML5 semántico**.
- **CSS3 propio, sin librerías** (nada de Bootstrap, Tailwind...).
- **Vanilla JavaScript** (nada de React, Angular, jQuery...).
- Datos: el módulo de datos y el JSON que da el profesor (carpeta `data/`).

### Dependencias permitidas (no instales ninguna otra)
- `express`, `ejs` y lo que trae el generador (`http-errors`, `morgan`, `cookie-parser`, `debug`).
- `express-session` **solo** si hay login/sesiones.
- ❌ Nada más: ni `express-ejs-layouts`, ni bases de datos, ni validadores, ni bcrypt, ni nodemon, ni TypeScript.

### Datos
- **NO modifiques** el módulo de datos que da el profesor (`data.js` / `jsonStoreSync.js`/...) **ni la estructura del JSON**.
- Toda lectura/escritura de datos se hace **exclusivamente a través de ese módulo**.
- Antes de usarlo, léelo y dime qué funciones exporta y qué campos tiene cada objeto.

---

## 2. MINIMALISMO (MUY IMPORTANTE)

El código debe ser **sencillo, corto y fácil de explicar**. Si hay dos formas de hacerlo, elige **la más simple**.
El objetivo es que funcione y se entienda, **no** que sea espectacular.

### Backend (Express)
- Todas las rutas en `routes/index.js`, con el estilo del generador: `router.get('/ruta', function(req, res, next) { ... });`
- Para 404: `return next(createError(404, 'Mensaje claro'));`
- Tras un POST correcto: `res.redirect(...)`. Con errores de validación: `res.render(vista, { errores })`.
- Middleware de protección en `middleware/auth.js` (solo si hay login).
- Datos comunes a todas las vistas con `res.locals` en `app.js` (antes de las rutas).
- Usa `const` y `let`. Nada de `async/await`, clases, ni `try/catch` salvo que lo pida.

### Vistas (EJS + HTML)
- `<%= %>` para mostrar datos. `<%- %>` **solo** para `include` y para campos del JSON que traen HTML.
- Comentarios en las plantillas (`<%# ... %>` o `<!-- ... -->`) explicando cada bloque.
- Etiquetas semánticas: `header`, `nav`, `main`, `section`, `article`, `footer`, `figure`/`figcaption`.
- Formularios con `label for` + `id` + `name` (los `name` coinciden con las claves del JSON).
- ❌ No usar: `<picture>`/`srcset`, iframes, SVG a mano, atributos de eventos (`onclick`...), estilos en línea.

### CSS — SOLO esto (lo dado en clase, nivel básico)
- Archivos: `style.css` (solo `@import`), `vars.css` (variables en `:root`), `base.css` (todo lo demás). Si crece, un archivo por partial.
- **Variables CSS** (`--nombre`, `var(--nombre)`).
- **Anidamiento sencillo** (máximo 2 niveles) y `&:hover`.
- Unidades **`rem`** (y `%`); `px` solo en bordes.
- `box-sizing: border-box`, `margin: 0 auto` + `max-width` para centrar.
- **Maquetación con FLEX**: `display:flex`, `flex-direction`, `flex-wrap`, `gap`, `justify-content` (incl. `space-between`), `align-items`, `flex: 1`.
- Grid **solo si te lo pido**, y como mucho `grid-template-columns: repeat(3, 1fr)`.
- Propiedades sencillas: `color`, `background-color`, `padding`, `margin`, `border`, `border-radius`, `font-size`, `font-weight`, `text-align`, `text-decoration`, `list-style-type: none`, `color: inherit`, `object-fit: cover`, `display: block/none`.
- Como mucho **una** media query (`@media (min-width: 600px)`), mobile first.
- Clases con nombres en español y descriptivos (`.tarjeta`, `.listado`, `.oculto`).
- ❌ NO usar: `grid-template-areas`, `transform`, `transition`, `animation`/`@keyframes`, `clamp()`/`calc()`, gradientes, `filter`, sombras complejas, fuentes externas, `!important`, a no ser que te lo pida

### JavaScript del navegador (`public/javascripts/app.js`) — SOLO esto
- `document.querySelector` / `querySelectorAll`.
- `addEventListener` (`click`, `submit`, `change`) con funciones flecha.
- `?.` antes de `addEventListener` (el archivo se carga en todas las páginas).
- `classList.add/remove/toggle` (nunca `className` ni `style`).
- `dataset` para leer atributos `data-*`.
- `ev.preventDefault()`, `confirm()`.
- `<dialog>` con `showModal()` y `close()`.
- `textContent` (no `innerHTML`).
- ❌ NO usar: `fetch`, `innerHTML` para construir HTML, `localStorage`, `setTimeout`/`setInterval`, librerías, clases, módulos.

### Estilo de código
- **Código en español** (variables, funciones, clases CSS, comentarios).
- Comentario corto encima de cada ruta y de cada función (minimalista): qué hace y qué HU cubre (`/* GET /post/:id — HU2: ver un post */`).
- Indentación de 2 espacios. Sin código muerto ni `console.log` olvidados.

---

## 3. PRIMEROS PASOS (lo que puedes hacer de golpe al empezar, SOLO cuando yo diga "haz los primeros pasos")

Estoy dentro del repositorio recién clonado (ya contiene `data/` con el módulo y el JSON del profesor, y este AGENTS.md).
Haz esto **en orden** y para al terminar:

1. **Generar Express en la carpeta actual** (sin borrar lo que ya hay):
   `npx express-generator --view=ejs --git .` → si pregunta "destination is not empty, continue?", responde `y`.
   Comprueba después que `data/`, `AGENTS.md` y el JSON siguen intactos.
2. `npm install`.
3. **Limpieza**: borrar `routes/users.js` y sus dos líneas en `app.js` (`require('./routes/users')` y `app.use('/users', ...)`).
4. Comprobar que `.gitignore` contiene `node_modules/` (si no existe, créalo con esa línea).
5. **Estructura vacía** (solo archivos base, sin funcionalidad de ninguna HU):
   - `views/partials/header.ejs` → `<header>` con el título de la app y un `<nav>` con enlace a `/`.
   - `views/partials/footer.ejs` → `<footer>` con: [Nombre] · [Curso] · [Ciclo] · [Año].
   - `views/index.ejs` → limpiar el body: esqueleto HTML5 (`lang="es"`, meta viewport, link a `/stylesheets/style.css`), include de header y footer, `<main class="principal">` vacío con un comentario, y `<script src="/javascripts/app.js"></script>` al final del body.
   - `views/error.ejs` → mismo esqueleto con header y footer; en el main: título con `error.status || 404`, el `message` y un enlace "Volver al inicio".
   - `public/stylesheets/style.css` → solo `@import url(vars.css);` y `@import url(base.css);`.
   - `public/stylesheets/vars.css` → 4-5 variables (colores, ancho máximo).
   - `public/stylesheets/base.css` → `box-sizing`, `body` sin margen, `main` centrado con `max-width`, header/footer con color de fondo, nav con flex.
   - `public/javascripts/app.js` → solo un comentario de cabecera.
   - Si el enunciado tiene login: carpeta `middleware/` vacía (todavía sin código).
6. Revisar la ruta `GET /` de `routes/index.js`: que siga haciendo `res.render('index')` (sin datos todavía).
7. **Crear `README.md`** con la plantilla de la sección 5 (rellena lo que sepas del enunciado; deja los `[ ]` de las HU sin marcar).
8. Decirme: lista de archivos creados/modificados y que ejecute `npm start` para comprobar `http://localhost:3000`.

**No implementes ninguna HU en este paso.**

---

## 4. CÓMO TE PEDIRÉ CADA HISTORIA DE USUARIO

Te daré algo así: *"HU2: ruta GET /post/:id, vista detalle.ejs, usa getById, si no existe 404"*.
Tú:
1. Me dices qué archivos tocas.
2. Haces solo eso, siguiendo las reglas de arriba.
3. Me explicas el código en pocas líneas y me dices qué URL probar en el navegador.
4. Recuerdas si hay que **reiniciar `npm start`** (cuando se toca `routes/`, `app.js` o `data/`).

---

## 5. PLANTILLA DEL README.md

```markdown
# [Nombre del proyecto]

[Descripción en 1-2 frases: qué hace la aplicación.] Es un proyecto educativo para aprender a usar Express, EJS, HTML5, CSS3 y JavaScript.

## Tecnologías

- Node.js y Express (estructura creada con Express Generator)
- Plantillas EJS con partials
- HTML5 semántico
- CSS3 propio (flexbox), sin librerías
- Vanilla JavaScript

## Instalación

Clona el repositorio e instala las dependencias:

    npm install

## Ejecución

    npm start

La aplicación estará disponible en `http://localhost:3000`.

## Estructura del proyecto

    proyecto/
    ├── app.js              # Configuración de Express y middlewares globales
    ├── bin/www             # Punto de entrada que crea y arranca el servidor HTTP
    ├── routes/index.js     # Rutas de la aplicación (controladores)
    ├── data/               # Módulo de acceso a datos y archivo JSON (proporcionados)
    ├── middleware/auth.js  # Middleware de autenticación (si hay login)
    ├── views/              # Plantillas EJS
    │   └── partials/       # Cabecera, pie y componentes reutilizables
    ├── public/             # Archivos estáticos (CSS, JS del cliente, imágenes)
    └── README.md

## Rutas principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | [Página principal] |
| GET | `/[x]/:id` | [Detalle de un elemento] |

## Historias de usuario

- [ ] HU1 - [título]
- [ ] HU2 - [título]

## Usuario de administrador

(Solo si hay login) Usuario: `[ ]` · Contraseña: `[ ]`

## Uso de inteligencia artificial

Se ha utilizado Claude Code integrada en el IDE como apoyo. Todo el código ha sido revisado y comprendido por la autora.
- Estructura inicial (Express Generator, limpieza, partials vacíos, CSS base y este README).
- [HU / tarea]: [qué se pidió a la IA y qué se revisó o cambió a mano].

## Autora

[Nombre y apellidos] · [Curso] · [Ciclo] · [Año]
```
