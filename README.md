# TravelBol: optimización SEO, rendimiento y accesibilidad

Proyecto académico con React, TypeScript, React Router y react-helmet-async.
Se conserva la metodología del docente: componentes funcionales en pages,
HelmetProvider en main.tsx y un bloque Helmet directamente en cada página.

## Ejecutar y verificar

```bash
npm install
npm run dev
```

Para auditar la versión optimizada:

```bash
npm run build
npm run preview
```

Abre http://localhost:4173 y ejecuta Lighthouse en modo móvil. No uses el
servidor de desarrollo para evaluar el rendimiento de producción.
En PowerShell, si npm.ps1 está bloqueado, usa npm.cmd en los mismos comandos.

## Cambios

- Título, descripción, autor y Open Graph por página mediante Helmet.
- URL canónica, og:url e imagen absoluta tomando el origen del sitio abierto.
- Idioma español en index.html y archivo public/robots.txt válido.
- Un main por página; navegación de inicio con nav y nombre accesible.
- Textos alternativos descriptivos, dimensiones explícitas y prioridad alta
  para la imagen principal. No se aplica lazy loading a la imagen principal.
- Imágenes adaptables sin desbordamiento, reservando espacio para evitar CLS.
- CSS simplificado, contraste claro/oscuro, foco visible y enlaces de al menos
  48 píxeles de alto para facilitar el uso táctil.
- Compilación de producción minificada por Vite. No se agregaron dependencias.
- Reescrituras de Vercel para abrir o recargar /destino y /promociones.

## Resultados medidos

Auditorías locales móviles del 1 de diciembre de 2026:

| Página | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|---|---:|---:|---:|---:|
| Inicio (reporte original, desarrollo) | 49 | 74 | 96 | 75 |
| Inicio (producción) | 99 | 100 | 100 | 100 |
| Destino (producción) | 100 | 100 | 100 | 100 |
| Promociones (producción) | 99 | 100 | 100 | 100 |

En Inicio, FCP pasó de 15,3 s a 0,8 s, LCP de 29,4 s a 2,0 s y CLS de
0,145 a 0. El peso transferido medido pasó de 5263 KiB a 163 KiB.
Buena parte de la diferencia de rendimiento corresponde a evaluar producción
en lugar de desarrollo. No es una comparación bajo condiciones idénticas:
también pueden variar las versiones de Lighthouse, navegador y entorno.
Los puntajes no garantizan posicionamiento ni ausencia de toda barrera accesible.

Los reportes HTML y JSON están en auditorias/. Se verificaron además las tres
rutas, navegación SPA y retroceso, metadatos sin descripciones duplicadas,
carga de imágenes y ausencia de desbordamiento a 320, 412 y 1280 píxeles.
Se comprobó navegación por teclado y presentación en modo claro y oscuro.

## Despliegue manual en Vercel

1. Sube el proyecto a tu repositorio e impórtalo en Vercel.
2. Selecciona el framework Vite.
3. Build Command: npm run build.
4. Output Directory: dist.
5. Despliega y comprueba /, /destino, /promociones y /robots.txt.
6. Abre directamente cada ruta y recarga la página para verificar las reescrituras.
7. Repite Lighthouse móvil sobre la URL pública y guarda las evidencias.
8. Entrega tu nombre completo y la URL de Vercel al docente.

vercel.json ya contiene la configuración de compilación y las reescrituras.
No subas node_modules; Vercel instala las dependencias desde package-lock.json.

## Alcance SEO

Se mantiene una SPA como en el ejemplo de clase. Helmet actualiza el head con
JavaScript; no se implementó SSR ni prerenderizado. Las vistas previas sociales
no están garantizadas en robots que no ejecutan JavaScript. Un sitio público
que necesite esas vistas por ruta debe servir los metadatos en el HTML inicial.
Las URL canónicas usan el dominio visitado; si se utilizan varios dominios,
conviene fijar el dominio oficial una vez definido el despliegue.

Referencias: https://vite.dev/guide/static-deploy.html y
https://vercel.com/docs/frameworks/frontend/vite
