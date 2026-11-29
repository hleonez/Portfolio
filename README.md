# Portfolio

Base de un portafolio personal sobre backend, arquitectura de software y AWS. El diseño parte de un cuaderno negro de arquitectura: fondo carbón, líneas finas, blanco cálido y acentos ámbar.

## Stack

- **Astro** con salida estática para páginas y layouts.
- **React** mediante `@astrojs/react` para componentes interactivos. La sección Cómo diseño sistemas incluye un diagrama seleccionable, hidratado con `client:visible` cuando se acerca al área visible.
- **TypeScript** en modo estricto.
- **Tailwind CSS 4** mediante `@tailwindcss/vite`. Los tokens de color, espaciado y tipografía se definen en `src/styles/global.css`.
- **npm** con `package-lock.json` para instalaciones reproducibles.

## Requisitos

Node.js **24.19.0 o superior dentro de la versión 24** y npm **11 o superior**. `.nvmrc` fija la versión inicial de Node.

## Desarrollo

```sh
npm ci
npm run dev
```

Abrir la URL local que imprime Astro (normalmente `http://localhost:4321`).

| Comando | Propósito |
| --- | --- |
| `npm run dev` | Desarrollo con recarga automática. |
| `npm run check` | Verificar los componentes Astro y los tipos de TypeScript. |
| `npm run build` | Generar el sitio estático en `dist/`. |
| `npm run preview` | Servir localmente la compilación de `dist/`. |

## Organización

```text
public/                 Recursos que se copian sin transformar
src/
  assets/               Imágenes y recursos procesados por Astro (cuando se incorporen)
  components/
    sections/           Secciones independientes de la página principal
    projects/           Componente común de proyecto e imágenes
    react/              Islas interactivas de React
  data/                 Contenido editable y sus tipos de TypeScript
  layouts/              Estructura HTML y metadatos compartidos
  pages/                Rutas de Astro
  styles/               Tailwind y tema global
```

Los componentes de presentación se escribirán en `.astro`; React se reserva para interacciones con estado. Los futuros recursos procesables se colocarán en `src/assets/` y los archivos públicos en `public/`.

El layout recibe `title` y `description`, declara el idioma español y ofrece un enlace para saltar al contenido. El diagrama se puede usar con teclado y anuncia la descripción seleccionada a tecnologías de asistencia.

## Verificación manual

Después de `npm run check` y `npm run build`, ejecutar `npm run preview` y comprobar:

1. El tema oscuro y los acentos ámbar se ven correctamente.
2. Elegir una etapa (Discover, Model, Architect, Build, Validate o Evolve) cambia la línea viva y marca esa etapa con el acento ámbar.
3. Con Tab se entra al diagrama. Las flechas recorren las etapas cuando el foco está ahí; Enter o Espacio activan el botón enfocado.
4. La página cabe en una pantalla móvil sin desplazamiento horizontal.

## Cómo añadir y actualizar información

El contenido está en **`src/data/portfolio.ts`**. Los componentes reciben esos datos mediante propiedades y se encargan de generar el HTML. Puedes cambiar el diseño de una sección después sin mover sus datos.

| Información | Variable que debes editar |
| --- | --- |
| Título y descripción para buscadores | `site` |
| Nombre, titular y enlaces del inicio | `hero` |
| Proyectos, necesidad, tecnologías, imágenes, GitHub y producto | `projects` |
| Enfoque técnico y tecnologías | `approach` |
| Experiencia, reconocimientos y formación | `trajectory` |
| Foto, biografía, motivaciones, áreas de enfoque e idiomas | `about` |
| Correo, redes y CV público | `contact` |
| Etapas del diagrama y principios | `approach.stages` y `approach.principles` |

### Actualizar la portada y Sobre mí

La portada integra la presentación personal: nombre, titular, foto, biografía breve, motivaciones, áreas de enfoque e idiomas. Después vienen directamente los proyectos. `HeroSection.astro` organiza el bloque inicial y la foto; `AboutContent.astro` presenta los datos personales dentro de ese mismo bloque. El ancla `#sobre-mi` sigue disponible para enlazar la biografía.

Edita `hero` para el nombre, el titular y los enlaces a proyectos y contacto. La introducción se mantiene en `about.paragraphs`, evitando una segunda descripción repetida en `hero`. Para mantener una lectura rápida, utiliza un párrafo breve y frases cortas en las listas.

Edita `about` en `src/data/portfolio.ts`:

- `paragraphs`: párrafos de presentación personal.
- `motivations`: lista de cosas que te motivan.
- `focusAreas`: lista de objetos con `title` y `description` para tus áreas de enfoque.
- `languages`: idiomas y formación relacionada.
- `photo`: foto de perfil; mientras sea `null`, se muestra un espacio reservado sin pedir una imagen inexistente.

Para añadir tu foto, coloca el archivo en `public/images/perfil.jpg` (crea la carpeta `images` si hace falta) y sustituye `photo: null` por:

```ts
photo: {
  src: '/images/perfil.jpg',
  alt: 'Retrato de Héctor Andrés León Pérez',
},
```

El espacio usa proporción vertical 4:5. La foto se recorta para cubrirlo, así que utiliza una imagen con espacio alrededor del rostro. Ajusta `alt` para describir la foto que elijas. Para retirarla, vuelve a `photo: null`.

En computador, la portada distribuye el titular, la foto y las acciones en una columna, y la presentación, las motivaciones, las áreas e idiomas en otra. La foto va debajo del titular. Su altura mínima ocupa la ventana descontando la cabecera; el tamaño del titular, de la foto y los espacios se adapta también a la altura disponible. En móvil el contenido se apila y se recorre con scroll. Si añades mucho más texto o aumentas el zoom, el bloque crece para mantener el contenido accesible, sin recortarlo ni crear un scroll interior.

Las listas vacías de motivaciones, áreas de enfoque e idiomas ocultan sus respectivos bloques. Backend, arquitectura y cloud ya no son el marco de Cómo diseño sistemas: aparecen, en pequeño, dentro de Architect. `approach` guarda la frase inicial, las etapas, la nota de la IA, los principios y las tecnologías.

### Añadir un proyecto

Dentro de `projects: Project[] = [ ... ]`, añade un objeto como este, separado del anterior por una coma. Sustituye el ejemplo por datos reales antes de publicar:

```ts
{
  id: 'mi-nuevo-proyecto',
  name: 'Mi nuevo proyecto',
  context: 'Proyecto personal',
  role: 'Desarrollador backend',
  period: '2027',
  need: 'La necesidad que tiene el usuario o la organización.',
  summary: 'Qué construí para responder a esa necesidad.',
  technologies: ['Go', 'PostgreSQL'],
  image: null,
  githubUrl: null,
  productUrl: null,
  architectureDiagram: null,
  contributions: [
    'Qué parte implementé personalmente.',
    'Qué decisión técnica tomé y por qué.',
  ],
  results: ['Un resultado real que puedo explicar o demostrar.'],
}
```

El proyecto entra en el carrusel de Proyectos destacados y se muestra de uno en uno. Usa un `id` único, en minúsculas y con guiones. El enlace `/#proyecto-mi-nuevo-proyecto` abre ese proyecto en el carrusel. El orden de los objetos es el orden del carrusel: la primera ficha aparece al llegar a la sección, y las flechas no vuelven al principio al llegar a la última.

Todos los proyectos usan `src/components/projects/ProjectCard.astro`, dentro del escenario de `src/components/sections/ProjectsSection.astro`. La card en reposo junta la imagen y el título, deja visibles la necesidad y el resumen, y cierra con las tecnologías en etiquetas, GitHub y «Ver producto». Cambiar la card actualiza todos los proyectos. `ProjectMedia.astro` reserva el espacio de la imagen y del diagrama cuando aún no hay archivo.

La arquitectura se abre en un panel sobre el interior de la card, con el diagrama o su espacio reservado, y una barra con el título y «Cerrar». El panel se cierra con ese control, con Escape o al cambiar de proyecto.

Los campos `image`, `githubUrl`, `productUrl` y `architectureDiagram` aceptan `null` mientras no tengas ese material. Se mantienen los espacios reservados y el texto de GitHub pendiente; no se crean imágenes rotas ni enlaces provisionales. El enlace «Ver producto» solo aparece cuando completas `productUrl` con una URL pública real y que puedas compartir.

Puedes dejar `results: []` mientras el proyecto esté en curso. Si hay contribuciones o resultados, siguen en el desplegable corto «Contribuciones y resultados». Si ambas listas están vacías, el desplegable no se muestra. Si al abrirlo el texto no cabe, la sección crece y no recorta el contenido.

### Añadir imágenes y enlaces a un proyecto

Crea una carpeta dentro de `public/projects/`, por ejemplo `public/projects/brota/`, y guarda allí una captura o foto y tu diagrama real de arquitectura. Después actualiza los campos del proyecto:

```ts
image: {
  src: '/projects/brota/captura.webp',
  alt: 'Descripción de lo que muestra la captura de Brota',
},
architectureDiagram: {
  src: '/projects/brota/arquitectura.svg',
  alt: 'Descripción de los componentes y conexiones del diagrama de Brota',
},
```

Usa los nombres y extensiones de tus archivos reales. La imagen se ve completa, sin recorte, en un marco 16:9 junto al título. El diagrama se abre en el panel de arquitectura y también se muestra completo, ocupando el interior de la card. Para diagramas complejos, describe sus relaciones principales en `alt`.

Para GitHub, sustituye `githubUrl: null` por `githubUrl: 'URL real del repositorio'`. Para la página, demo o producto, sustituye `productUrl: null` por `productUrl: 'URL pública real'`. Si no está disponible para el público, déjalo en `null`. No se han inventado URLs ni diagramas para los proyectos actuales.

### Añadir una tecnología o un hito

Para una tecnología, amplía la lista `items` del grupo correspondiente en `approach.technologies`. Para crear otra categoría, añade `{ category: 'Nombre del grupo', items: ['Herramienta'] }`.

Para experiencia, premios o cursos, añade un objeto a `trajectory.experience`, `trajectory.recognition` o `trajectory.education`, respectivamente:

```ts
{
  title: 'Nombre del cargo, reconocimiento o formación',
  organization: 'Organización',
  period: 'Mes y año',
  description: 'Qué hice, conseguí o estudié.',
}
```

La trayectoria se recorre por categoría (Experiencia, Reconocimientos o Formación) y solo una ficha está abierta. El orden de estas listas es manual; coloca el hito donde quieras que aparezca. Una entrada nueva se suma a la lista de su categoría y aparece como un renglón. Usa `period: ''` cuando no quieras mostrar una fecha.

### Añadir GitHub, LinkedIn, repositorios o el CV

Cada enlace tiene esta forma: `{ label: 'Texto del enlace', href: 'URL real' }`.

- Añade tus redes a `contact.links`.
- Añade el repositorio de un proyecto en `githubUrl` y su página o demo en `productUrl`.
- Para un CV descargable, coloca una copia revisada para publicación en `public/cv.pdf` y añade `{ label: 'Descargar CV', href: '/cv.pdf' }` a `hero.links` o `contact.links`.
- Usa rutas públicas como `/cv.pdf`, nunca rutas de tu ordenador como `C:/Users/...`.

No se ha copiado el CV adjunto al sitio. GitHub y LinkedIn no se muestran hasta que añadas sus URLs reales.

### Rehacer, reordenar o añadir una sección

Cada sección tiene un componente en `src/components/sections/`: `HeroSection`, `ProjectsSection`, `ApproachSection`, `TrajectorySection` y `ContactSection`. `AboutContent` es un componente interno de la portada, por lo que no debe añadirse otra vez a `index.astro`.

`src/pages/index.astro` solamente los importa y los coloca en orden. Para reordenar una sección, mueve su etiqueta dentro de `<main>`. Para ocultarla, retira su etiqueta; sus datos pueden quedarse guardados.

Para añadir una nueva sección, crea, por ejemplo, `src/components/sections/NotesSection.astro`:

```astro
---
import ContentSection from './ContentSection.astro';

interface Props {
  notes: string[];
}

const { notes } = Astro.props;
---

<ContentSection id="notas" title="Notas técnicas">
  <ul>
    {notes.map((note) => <li>{note}</li>)}
  </ul>
</ContentSection>
```

Después exporta `notes` desde el archivo de datos, importa ambos en `index.astro` y coloca `<NotesSection notes={notes} />` donde corresponda. Usa un `id` de sección único. `ContentSection` aporta el título, el ancla y la estructura compartida; también puedes sustituirlo al rediseñar.

Editar una etapa o un principio en `approach` actualiza el diagrama y la franja. Cada etapa tiene `id`, `number`, `name` (en inglés) y `description` (la línea viva, en español). Architect incluye `facets` para el desglose pequeño: Backend, Data, Cloud y Security. Cada principio tiene `title` y una frase corta en `description`. La banda inferior usa `aiLabel` y `aiNote`; la nota bajo la línea viva está en `practiceNote`.

### Comprobar un cambio

Con `npm run dev`, guarda el archivo y revisa el navegador: los cambios se recargan automáticamente. Después ejecuta:

```sh
npm run check
npm run build
```

TypeScript avisa si falta un campo requerido o tiene un tipo incorrecto. Revisa también que los enlaces sean reales y que el contenido describa tu trabajo con precisión.

## Alcance actual

La página tiene cinco secciones: portada con Sobre mí integrado, proyectos, enfoque técnico, trayectoria y contacto. El contenido inicial está basado en la hoja de vida facilitada. Se mantiene el tema existente, con estructura y espaciado básicos. Los proyectos se recorren de uno en uno en un carrusel de una pantalla; sus casos de estudio con rutas propias se podrán incorporar más adelante. La trayectoria se recorre por categoría y mantiene una sola ficha abierta.

El diagrama de Cómo diseño sistemas describe un proceso de trabajo, no una arquitectura desplegada ni certificaciones. Validar y evolucionar se presentan como prácticas en consolidación. Antes de publicar, revisa los textos, los periodos y los datos de contacto que quieras hacer públicos.

No requiere variables de entorno, base de datos ni servidor en producción. El despliegue en AWS se definirá en una etapa posterior; `dist/` es el resultado estático que se publicará.
