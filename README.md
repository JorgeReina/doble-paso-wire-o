# Doble Paso

Mide tu bloque con las tapas y encuentra el diámetro interior compatible con el paso de tu perforadora.

[Visitar la web](https://jorgereina.github.io/doble-paso-wire-o/)

## Desarrollo

Con Node 24 y npm, ejecuta `npm ci` y `npm run build`. El sitio estático se genera en `dist/`. Para trabajar en local usa `npm run dev` y abre la ruta que muestra Astro.

Edita contenido.json para las guías, public/calculo.js para la calculadora y sitio.json para la URL base y los enlaces a otros talleres. Los .md de articulos son textos aprobados. Llevan fecha ISO, título con # y descripción en las tres primeras líneas, seguidos de párrafos y encabezados ## separados con líneas en blanco.

GitHub Pages sirve la raíz de la rama gh-pages. Esta rama contiene exclusivamente la salida estática. Los cambios de fuentes se revisan mediante pull request.
