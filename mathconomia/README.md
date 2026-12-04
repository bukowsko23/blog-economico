# Mathconomía · Matemáticas para Economía

Sitio del curso de verano (18 dic 2026 – 5 feb 2027, de lunes a viernes). Es una página estática: no necesita instalar nada y se publica con GitHub Pages.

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
- `discordAbre`: fecha en que abre el Discord. Antes de ese día, los botones dicen "abre el 18 de diciembre" y llevan a la casilla «Avísame el 18» (`#avisame`); desde ese día llevan a la invitación.
- `preaviso`: conexión de la casilla «Avísame el 18» con el formulario de Google (dirección de envío y nombres de los campos). Sale del script `formulario/crear_preaviso.gs`; no hace falta tocarlo.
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
