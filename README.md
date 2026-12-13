# Refugio de Animales

Aplicación web para consultar y gestionar los animales de un refugio. Es un proyecto educativo para aprender a usar Express, EJS, HTML5, CSS3 y JavaScript.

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
    ├── middleware/auth.js  # Middleware de autenticación
    ├── views/              # Plantillas EJS
    │   └── partials/       # Cabecera, pie y componentes reutilizables
    ├── public/             # Archivos estáticos (CSS, JS del cliente, imágenes)
    └── README.md

## Rutas principales

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Página principal |
| GET | `/animal/:id` | Detalle de un animal |

## Usuario de administrador

Usuario: `admin` · Contraseña: `admin`
(También existe `voluntario` / `1234`)

## Uso de inteligencia artificial

Se ha utilizado Claude Code integrada en el IDE como apoyo. Todo el código ha sido revisado y comprendido por la autora.
- Estructura inicial (Express Generator, limpieza, partials vacíos, CSS base y este README).

## Autora

Norah Mora Maestro · 2º · DAW · 2026
