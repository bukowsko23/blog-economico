# Mathconomía · Matemáticas para Economía

Sitio del curso de verano gratuito y a tu ritmo (21 dic 2026 – 6 feb 2027). Es una página estática: no necesita instalar nada y se publica con GitHub Pages.

## Cómo subir material

1. Entra a la carpeta `material/` y luego a la del módulo (`m1`, `m2`, …). Pulsa **Add file → Upload files** y sube tu PDF.
2. Abre `contenido.js`, pulsa el lápiz para editar y, en el módulo que corresponda, agrega una línea dentro de `material: [ ]`:

   ```js
   material: [
     { titulo: "Cuadernillo M1", url: "material/m1/cuadernillo.pdf", tipo: "pdf" },
     { titulo: "Video: factorización", url: "https://youtu.be/...", tipo: "video" },
   ],
   ```

   Tipos: `pdf`, `video`, `ejercicios`, `enlace`.
3. Pulsa **Commit changes**. En uno o dos minutos la página muestra el material.

## Cambiar el nombre o el enlace de Discord

Arriba de `contenido.js` está el bloque `SITIO`: cambia `nombre` y `discord`. El nombre también aparece en el `<title>` de `index.html`.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Estructura de la página |
| `contenido.js` | Nombre, Discord, cronograma y material (lo único que editas normalmente) |
| `app.js` | Dibuja el cronograma y el material a partir de `contenido.js` |
| `estilos.css` | Colores y diseño (con modo oscuro automático) |
| `img/icono.svg` | Icono de Mathconomía (la integral) |
| `material/` | Archivos del curso, una carpeta por módulo |
