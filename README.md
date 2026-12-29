# Recetas de nuestra familia 🍲

**Platos que nos acompañan**, reunidos en un recetario familiar para consultar desde el móvil o el ordenador. La aplicación conserva las páginas ilustradas del libro y permite encontrar recetas por nombre, ingredientes o autoría.

**[Abrir el recetario](https://braugilabert.github.io/App-Recetario/)**

## Un vistazo a la aplicación

**En el ordenador**

<img src="previsualizaciones/app-entrantes.png" alt="Vista de ordenador con el buscador, los favoritos y la lista de entrantes" width="800">

**En el móvil**

<img src="previsualizaciones/app-movil.png" alt="Vista móvil con el buscador, los favoritos y la lista de entrantes" width="360">

## Qué puedes hacer

- **Explorar 117 recetas** de entrantes, platos principales y postres, o elegir **Todas** para buscar en el recetario completo.
- **Buscar por nombre, ingredientes o autor/a**. Elige el nombre en el desplegable de autoría. La búsqueda por nombre e ingredientes admite palabras sin tildes. Para combinar ingredientes, escríbelos separados por comas, por ejemplo `pollo, arroz`; se mostrarán las recetas que contengan todos.
- **Guardar favoritos** con la estrella y mostrarlos con el filtro **Favoritos**. También puedes ordenar las recetas alfabéticamente.
- **Descargar los PDF de Belén y Maribel** desde la pestaña **Recetario**.
- **Escribir recetas en Mis recetas**. Guarda el nombre, la autoría, la categoría, los ingredientes y la preparación. Podrás buscarlas en ese navegador y compartir el texto por WhatsApp para proponer su incorporación al recetario familiar.
- **Leer las páginas del libro** y ampliarlas con los controles de la receta. El nivel de ampliación se recuerda para la próxima vez.
- **Vista adaptable**. La app muestra una columna en móviles y amplía la lista en pantallas de escritorio o al solicitar el sitio de escritorio desde el navegador.
- **Instalar la aplicación** y consultar el contenido sin conexión después de que se haya descargado en la caché del navegador.

Al entrar aparece una breve bienvenida inspirada en la portada del libro. Desaparece automáticamente y se omite si el dispositivo tiene activada la preferencia de movimiento reducido.

Los favoritos, las recetas personales y las preferencias se guardan en el navegador donde se utilizan. Borrar los datos del sitio puede eliminarlos.

## Instalar en el móvil

Abre el [recetario](https://braugilabert.github.io/App-Recetario/) y pulsa **Instalar app**:

- **Android:** acepta la instalación si el navegador la ofrece. Si no aparece el diálogo, abre el menú del navegador y elige **Instalar aplicación** o **Añadir a pantalla de inicio**.
- **iPhone o iPad:** pulsa **Compartir** y después **Añadir a pantalla de inicio**. Si no encuentras la opción, abre el recetario en Safari.

Las opciones pueden variar según el navegador y la versión del sistema. Si la aplicación ya está instalada, el botón de instalación se oculta.

Cuando haya una nueva versión disponible, la app puede mostrar un aviso con el botón **Actualizar**. La primera descarga y las actualizaciones necesitan conexión; una vez guardados los archivos, las páginas se pueden consultar sin conexión.

## Para trabajar con el proyecto

La aplicación es una web estática: utiliza HTML, CSS y JavaScript, sin compilación ni dependencias de ejecución. Para probarla en tu ordenador, abre una terminal en la carpeta del proyecto y ejecuta:

```bash
python3 -m http.server 8000
```

Después visita `http://localhost:8000/`. Es preferible usar un servidor local a abrir directamente `index.html`, ya que la aplicación carga `recetas.json` y utiliza un service worker.

### Archivos principales

```text
index.html              Interfaz, bienvenida, navegación y búsqueda
recetas.json            Títulos, categorías, autorías, ingredientes y páginas
paginas/                Imágenes de las páginas del recetario
fotos/                  Fotografías de la bienvenida
icon.png                Fotografía de portada e icono de la aplicación
manifest.webmanifest    Datos para instalar la aplicación
sw.js                   Service worker y lista de archivos para la caché
previsualizaciones/     Capturas utilizadas en este README
```

`recetas.json` es el índice que utiliza el buscador; al abrir una receta, la aplicación muestra las imágenes indicadas por sus campos `page` y `end`. Los nombres de esos archivos son identificadores de la app y no tienen por qué coincidir con la numeración impresa en el PDF.

### Actualizar recetas o archivos

1. Edita `recetas.json` y, si corresponde, las imágenes de `paginas/`. Comprueba que cada receta abre las páginas correctas y que los ingredientes coinciden con lo que se ve en ellas.
2. Si añades archivos necesarios para la consulta sin conexión, inclúyelos en la lista `FILES` de `sw.js`.
3. Cambia el nombre de la caché en `sw.js` para que la aplicación descargue la nueva versión y publica los cambios en la rama configurada en GitHub Pages.

Los títulos y números de página también forman parte de la identificación de los favoritos. Si se modifican, hay que contemplar la migración de los favoritos existentes.

## Sobre el contenido

El recetario reproduce material familiar; algunas recetas pueden tener cantidades o pasos incompletos en el original. Las fotografías familiares y las páginas incluidas en este repositorio son accesibles públicamente a través de GitHub Pages. Sus contenidos pertenecen a sus respectivos titulares.
