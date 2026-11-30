# Music4u

Misión M5 · Pixel Perfect — Web Development I.

## Cómo probarlo
Abre la página primero con npm install y luego con npm run dev.
Encontrarás una web que ofrece música sobre videojuegos, con varias categorías, y puedes acceder a ella mediante dos planes diferentes. Tiene una sección de destacados y, en la parte inferior, las redes sociales junto con un botón de «Crear cuenta» decorativo. También incluye las portadas de los álbumes y botones que abren ventanas de YouTube al pulsar sobre ellos.

## Uso de IA
Usé Gemini para escoger una paleta de colores para mi proyecto y que así fuera más creativo. Me dio el morado, el amarillo y el azul en hexadecimal para mayor ajuste; los agregué en el @theme y más tarde añadí el resto.

Usé Gemini para añadir el enlace de los vídeos de YouTube y hacer que no se abrieran en esta página, sino en una nueva ventana. Me dio: href="https://www.youtube.com/results?search_query=Cyberpunk+2077+Original+Score" target="_blank" rel="noopener noreferrer", lo añadí dentro e hice lo mismo con los tres botones.

Después le pedí que hiciera las imágenes insertadas más pequeñas y me dio: img src="..." alt="..." class="w-40 h-40 object-cover rounded-lg". Lo agregué sin cambios y más adelante lo fui modificando a partir de ahí.

Corregí algunos errores de breakpoints porque no todas las secciones los tenían y se rompían en móvil. Después le pedí la parte del código de localStorage para que se guardara el tema que había escogido al recargar. También para añadir utility para poder tener el estilo del botón con realce.

Usé Claude para implementar el botón del modo oscuro y para que le diera un diseño parecido al estilo de mi web.

Finalmente, para implementar el modo oscuro usé Claude para obtener los colores del modo claro a partir de los que ya tenía. Como los míos ya eran oscuros, los moví de @theme a .dark y en @theme los sustituí por los del modo claro que me pasó la IA.

Algunos prompts usados:
- ¿Cómo meto un link de YouTube?
- En Tailwind, ¿cómo hago que sean más pequeñas las fotos y estén centradas?
- Dame una paleta de colores al estilo cyberpunk.
- Necesito guardar el última tema que se mantenga al recargar
- Como usó utility para meter el estilo de los botones que tienen realce en css y como lo añado al html.

## Autopsia

1. Al aplicar el modo oscuro, como yo ya había usado colores oscuros para la web, tuve que moverlos a .dark y dejar los del modo claro en @theme para que tuviera sentido. Descarté usar los mismos colores en una versión más clara porque quería que se notara el cambio, así que utilicé otros.

2. El menú era invisible por el color base: los enlaces del menú, los de planes y los de destacados no se veían hasta pasar el ratón por encima. Fue culpa mía porque creé un token --color-base, y Tailwind lo confundió con la clase md:text-base y lo interpretó como color. Para arreglarlo podía renombrar el token a fondo otra vez o crear un color nav, así que lo renombré porque era más fácil y así me ahorré crear un nuevo color personalizado y añadirlo.