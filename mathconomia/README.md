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

   Tipos: `pdf`, `video`, `ejercicios`, `enlace`. Agrega `nuevo: true` para que salga la etiqueta parpadeante **NEW!**.
3. Pulsa **Commit changes**. En uno o dos minutos la página muestra el material.

## Cambiar el nombre, el Discord, el letrero o la fecha de actualización

Arriba de `contenido.js` está el bloque `SITIO`:

- `discord`: la invitación a tu servidor.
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
| `material/` | Archivos del curso, una carpeta por módulo |
