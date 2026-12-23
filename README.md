# Recetas de nuestra familia 🍲

Recetario familiar en formato **PWA (Progressive Web App)**, adaptado a móvil, con las páginas originales del recetario y la fotografía de portada como icono.

## Previsualización

Así se ve la aplicación al consultar los entrantes:

**Vista de ordenador**

<img src="previsualizaciones/app-entrantes.png" alt="Vista de ordenador del recetario con búsqueda, favoritos y lista de entrantes" width="800">

**Vista de móvil**

<img src="previsualizaciones/app-movil.png" alt="Vista móvil del recetario con búsqueda, favoritos y lista de entrantes" width="360">

[Abre el recetario](https://braugilabert.github.io/App-Recetario/)

## Funciones

- **117 recetas** distribuidas en **Entrantes**, **Platos principales** y **Postres**.
- Buscador por **nombre**, **ingredientes** o **autor/a** (ignora mayúsculas y tildes).
- Al buscar por ingredientes, puedes escribir varios separados por comas, por ejemplo `pollo, arroz`. La búsqueda exige que aparezcan todos.
- Filtro por categoría o por todas las recetas, orden alfabético y favoritos guardados en el dispositivo.
- Vista móvil o de ordenador y ampliación recordada entre recetas.
- Vista de las páginas originales, incluidas las continuaciones de recetas de varias páginas.
- Aviso para actualizar la aplicación cuando hay una versión nueva.
- Instalación en la pantalla de inicio mediante el manifiesto web.
- Consulta sin conexión después de que el navegador haya guardado los recursos en caché.

> Las recetas se reproducen del documento familiar. Algunas pueden tener cantidades o pasos incompletos en el original. El filtro por ingredientes utiliza el texto extraído del PDF y puede heredar erratas del documento.

## Publicar en GitHub Pages

### Opción recomendada: repositorio `braugilabert/Recetario`

La aplicación está preparada con **rutas relativas**, por lo que puede publicarse en:

**[https://braugilabert.github.io/App-Recetario/](https://braugilabert.github.io/App-Recetario/)**

1. Copia **todo el contenido** de esta carpeta (incluida la carpeta `paginas/`) a la **raíz de la rama** que publiques en GitHub Pages del repositorio `Recetario`.
2. En el repositorio, abre **Settings → Pages**.
3. En **Build and deployment**, elige **Deploy from a branch** y selecciona la rama que contiene estos archivos y la carpeta **`/ (root)`**. Guarda los cambios.
4. Visita la URL anterior cuando se complete la publicación.

**Importante:** si el repositorio `Recetario` ya contiene otros archivos o una web existente, haz una copia antes de reemplazar nada. También puedes colocar esta PWA en una subcarpeta y ajustar la URL correspondiente. No hace falta subir el PDF de 119 MB: las páginas optimizadas ya están en `paginas/`.

### Si prefieres usar la raíz `https://braugilabert.github.io/`

Publica estos archivos en el repositorio especial **`braugilabert.github.io`**, en la carpeta raíz configurada para Pages. Esto sustituiría su página de inicio actual si ya existe: evita hacerlo si quieres conservarla. Las rutas relativas funcionan en ambos casos.

## Instalar en el móvil

- **Android:** abre la web en Chrome y utiliza la opción **Instalar aplicación** o **Añadir a pantalla de inicio** si aparece.
- **iPhone/iPad:** abre la web en Safari y usa **Compartir → Añadir a pantalla de inicio**.

La instalación depende del navegador y de sus condiciones de compatibilidad. Para funcionar como PWA es necesario servirla por HTTPS o localhost, no abrir `index.html` directamente como archivo.

## Estructura del proyecto

```text
index.html             Interfaz, navegación y buscadores
recetas.json           Índice de recetas e ingredientes
paginas/*.webp         Páginas originales optimizadas
icon.png               Fotografía de portada como icono
manifest.webmanifest   Datos de instalación PWA
sw.js                  Caché para uso sin conexión
.nojekyll              Evita procesamiento Jekyll en GitHub Pages
README.md              Documentación
```

## Actualizar recetas

1. Edita `recetas.json` para cambiar títulos, categorías, páginas o ingredientes.
2. Sustituye las imágenes de `paginas/` si modificas el recetario.
3. Cambia el nombre de la caché en `sw.js` (por ejemplo, `recetas-familia-v5`) y publica los cambios para forzar la nueva descarga.

## Privacidad y contenido

El icono y las páginas pueden incluir **fotografías familiares**. GitHub Pages publica el contenido de la web para cualquier visitante; revisa las imágenes antes de hacer público el repositorio.

El contenido y las imágenes del recetario pertenecen a sus respectivos titulares. No se concede una licencia de reutilización por el hecho de publicar este proyecto.
