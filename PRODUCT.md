# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Quien contrata o lidera un equipo técnico llega primero y debe entender el rol, el trabajo y una prueba visual en menos de un minuto. Quien lee desde la academia sigue después, en el proceso, la investigación y la trayectoria. El primer pantallazo convence a quien contrata; el proceso queda más abajo.

## Product Purpose

Portafolio personal de Héctor Andrés León Pérez. Muestra trabajo de backend y criterio de arquitectura para que alguien pueda evaluar el perfil y escribirle. El éxito es que el inicio y los proyectos hagan legibles el rol y el trabajo antes de las secciones de proceso.

## Positioning

Un cuaderno de sistemas: piensa en sistemas y construye backend. La página enseña la evidencia del trabajo antes que la biografía larga o el método. El orden y los proyectos reales son lo que otro portafolio genérico no puede copiar.

## Operating Context

Una sola página estática en español. El contenido se edita en `src/data/portfolio.ts`. El recorrido es vertical: presentación, proyectos, enfoque, trayectoria y contacto. Quien evalúa suele llegar por un enlace y hacer scroll.

## Capabilities and Constraints

- El contenido factual, los textos y la identidad del cuaderno carbón con acento ámbar se conservan.
- La foto, las capturas y los diagramas siguen vacíos hasta que el autor coloque archivos reales. El diseño reserva huecos grandes y honestos. No se inventan imágenes, URLs, resultados ni testimonios.
- Proyectos actuales: Brota y REST APP. Foto, imágenes, diagramas, GitHub y producto están en `null`.
- Salida estática de Astro. Sin base de datos ni variables de entorno.
- El diagrama, el carrusel de proyectos y la trayectoria ya se usan con teclado.

## Brand Commitments

Nombre visible: Cuaderno de sistemas. Voz: español directo y frases cortas. Identidad a conservar: fondo carbón, tinta cálida, líneas finas y acento ámbar. Las etiquetas mono y el tono de cuaderno de arquitectura forman parte de esa identidad.

## Evidence on Hand

Los textos de `src/data/portfolio.ts` vienen de la hoja de vida. No hay retrato, capturas, diagramas de arquitectura, enlaces de GitHub o LinkedIn, ni CV público en el repositorio. Los espacios reservados deben seguir diciendo que el archivo aún no está.

## Product Principles

- Quien contrata entiende el rol y el trabajo antes de leer el método.
- La imagen manda en su región; si no hay archivo, el hueco sigue siendo grande y explícito.
- La identidad del cuaderno se mantiene; cambian la jerarquía, el peso de las imágenes y el movimiento.
- El movimiento explica el scroll y el cambio de estado.
- Los hechos viven en `src/data/portfolio.ts`. La página no fabrica pruebas.

## Accessibility & Inclusion

Idioma español. Enlace para saltar al contenido, foco visible y recorrido por teclado en el diagrama, el carrusel y la trayectoria. `prefers-reduced-motion` debe quitar el desplazamiento espacial y conservar la confirmación de estado por color u opacidad.
