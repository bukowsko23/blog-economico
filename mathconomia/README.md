# Mathconomía · Matemáticas para Economía

Sitio del curso de verano (4 ene – 5 feb 2027, de lunes a viernes). Es una página estática: no necesita instalar nada y se publica con GitHub Pages.

## Cómo subir material

El material vive en carpetas de tu Google Drive.

1. En Drive, abre la carpeta o el archivo del módulo, pulsa **Compartir** y elige **Cualquier persona con el enlace · Lector**. Copia el enlace.
2. Abre `contenido.js`, pulsa el lápiz para editar y, en el módulo que corresponda, agrega una línea dentro de `material: [ ]`:

   ```js
   material: [
     { titulo: "Carpeta del Módulo 1", url: "https://drive.google.com/drive/folders/...", tipo: "enlace", nuevo: true },
     { titulo: "Guía del lunes", url: "https://drive.google.com/file/d/.../view", tipo: "pdf" },
   ],
   ```

   Tipos: `pdf`, `video`, `ejercicios`, `enlace`. Agrega `nuevo: true` para que salga la etiqueta parpadeante **NEW!**.
3. Pulsa **Commit changes**. En uno o dos minutos la página muestra el material.

## Cambiar el nombre, el Discord, el letrero o la fecha de actualización

Arriba de `contenido.js` está el bloque `SITIO`:

- `discord`: la invitación a tu servidor.
- `discordAbre`: fecha en que abre el Discord. Antes de ese día, los botones dicen "abre el 18 de diciembre" y no llevan a ningún lado; desde ese día llevan a la invitación.
- `novedades`: las frases del letrero amarillo que corre arriba.
- `actualizado`: la fecha que sale al pie de la página.
- `nombre` y `nombreCorto`: Mathconomía y MathEco.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura de la página |
| `contenido.js` | Nombre, Discord, cronograma y material (lo único que editas normalmente) |
| `app.js` | Dibuja el cronograma y el material a partir de `contenido.js` |
| `estilos.css` | Diseño retro de los 90 (tablas biseladas, letrero, botoncitos) |
| `img/icono.svg` | Icono de Mathconomía (la integral) |
| `img/fondo.svg` | Papel tapiz de integrales |
| `material/` | Carpetas de respaldo por módulo (el material principal está en Drive) |

## Centro de práctica (`practica.html`)

- `contenido.js` → `GUIAS`: la guía de cada día (fecha, título, pasos y temas). El reto del día usa esos temas; sin guía para hoy, usa los dos últimos módulos con ejercicios.
- `ejercicios.js`: los generadores (15 temas de M1 a M3, 3 niveles cada uno) y los casos del detective. Para sumar un módulo, agrega sus temas ahí y pon `practica: ["M5"]` en ese módulo de `contenido.js`.
- El avance del estudiante vive en su navegador (`localStorage`); no se envía nada.
