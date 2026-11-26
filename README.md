# Portfolio

Base de un portafolio personal sobre backend, arquitectura de software y AWS. El diseño parte de un cuaderno negro de arquitectura: fondo carbón, líneas finas, blanco cálido y acentos ámbar.

## Stack

- **Astro** con salida estática para páginas y layouts.
- **React** mediante `@astrojs/react` para componentes interactivos. La página de inicio incluye un diagrama seleccionable como primera isla, hidratada con `client:load`.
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
2. Elegir Backend o AWS / Cloud cambia la descripción y el nodo seleccionado.
3. Con Tab y Enter/Espacio se pueden recorrer y activar los tres nodos.
4. La página cabe en una pantalla móvil sin desplazamiento horizontal.

## Cómo añadir y actualizar información

El contenido está en **`src/data/portfolio.ts`**. Los componentes reciben esos datos mediante propiedades y se encargan de generar el HTML. Puedes cambiar el diseño de una sección después sin mover sus datos.

| Información | Variable que debes editar |
| --- | --- |
| Título y descripción para buscadores | `site` |
| Nombre, presentación y enlaces del inicio | `hero` |
| Proyectos y sus contribuciones/resultados | `projects` |
| Enfoque técnico y tecnologías | `approach` |
| Experiencia, reconocimientos y formación | `trajectory` |
| Biografía e idiomas | `about` |
| Correo, redes y CV público | `contact` |
| Textos de los tres nodos del diagrama inicial | `focusAreas` |

### Añadir un proyecto

Dentro de `projects: Project[] = [ ... ]`, añade un objeto como este, separado del anterior por una coma. Sustituye el ejemplo por datos reales antes de publicar:

```ts
{
  id: 'mi-nuevo-proyecto',
  name: 'Mi nuevo proyecto',
  context: 'Proyecto personal',
  role: 'Desarrollador backend',
  period: '2027',
  summary: 'Qué problema resuelve y para quién.',
  technologies: ['Go', 'PostgreSQL'],
  contributions: [
    'Qué parte implementé personalmente.',
    'Qué decisión técnica tomé y por qué.',
  ],
  results: ['Un resultado real que puedo explicar o demostrar.'],
  // links es opcional. Añádelo cuando tengas una URL pública real.
}
```

El proyecto aparecerá automáticamente. Usa un `id` único, en minúsculas y con guiones. Se podrá enlazar directamente con `/#proyecto-mi-nuevo-proyecto`. El orden de los objetos determina el orden visible.

Puedes dejar `results: []` mientras el proyecto esté en curso. Las listas vacías de tecnologías, contribuciones, resultados y enlaces no muestran su bloque. No es necesario inventar resultados ni añadir enlaces provisionales.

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

El orden de estas listas también es manual; coloca los hitos nuevos donde quieras que aparezcan. Usa `period: ''` cuando no quieras mostrar una fecha.

### Añadir GitHub, LinkedIn, repositorios o el CV

Cada enlace tiene esta forma: `{ label: 'Texto del enlace', href: 'URL real' }`.

- Añade tus redes a `contact.links`.
- Añade repositorio o demo a la propiedad opcional `links` de un proyecto.
- Para un CV descargable, coloca una copia revisada para publicación en `public/cv.pdf` y añade `{ label: 'Descargar CV', href: '/cv.pdf' }` a `hero.links` o `contact.links`.
- Usa rutas públicas como `/cv.pdf`, nunca rutas de tu ordenador como `C:/Users/...`.

No se ha copiado el CV adjunto al sitio. GitHub y LinkedIn no se muestran hasta que añadas sus URLs reales.

### Rehacer, reordenar o añadir una sección

Cada sección tiene un componente en `src/components/sections/`: `HeroSection`, `ProjectsSection`, `ApproachSection`, `TrajectorySection`, `AboutSection` y `ContactSection`.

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

El diagrama React conserva sus tres posiciones actuales. Puedes editar los textos de `focusAreas` sin cambiar sus identificadores (`architecture`, `backend`, `cloud`). Añadir más nodos requerirá adaptar ese componente cuando se diseñe el diagrama definitivo.

### Comprobar un cambio

Con `npm run dev`, guarda el archivo y revisa el navegador: los cambios se recargan automáticamente. Después ejecuta:

```sh
npm run check
npm run build
```

TypeScript avisa si falta un campo requerido o tiene un tipo incorrecto. Revisa también que los enlaces sean reales y que el contenido describa tu trabajo con precisión.

## Alcance actual

La página tiene las seis secciones con contenido inicial basado en la hoja de vida facilitada. Se mantienen el tema y la portada existentes; las secciones nuevas solo tienen estructura semántica y espaciado básico, sin un diseño visual nuevo. Los proyectos se muestran dentro de la página; sus casos de estudio con rutas propias se podrán incorporar más adelante.

El diagrama representa áreas de interés, no una arquitectura desplegada ni certificaciones. Antes de publicar, revisa los textos, los periodos y los datos de contacto que quieras hacer públicos.

No requiere variables de entorno, base de datos ni servidor en producción. El despliegue en AWS se definirá en una etapa posterior; `dist/` es el resultado estático que se publicará.
