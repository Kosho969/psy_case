# El árbol de M60

Presentación del caso M60 para la defensa del trabajo de graduación, Maestría en Consejería Psicológica con Énfasis en Intervenciones con Artes Expresivas (Universidad del Valle de Guatemala).

La presentación sigue la metáfora del árbol de mango que el propio M60 dibujó en la sesión 4:

| Parte | Contenido | Fondo |
|---|---|---|
| **Raíz** | Contexto del caso: datos, línea de vida, genograma, factores, creencias, Erikson y conceptualización | Tierra (oscuro) |
| **Tronco** | Intervenciones: alianza, competencias multiculturales, objetivos, 13 sesiones, técnicas, supervisión y ética | Corteza (verde salvia) |
| **Fruto** | Resultados: un mango por objetivo, estado al cierre y lecciones | Cielo (azul) |

## Ejecutar localmente

Requisitos: [Node.js](https://nodejs.org) 18 o superior.

```bash
npm install        # solo la primera vez
npm run dev        # abre la presentación en http://localhost:5173
```

Versión final, igual a la que se publica:

```bash
npm run build      # genera la carpeta dist/
npm run preview    # la sirve en http://localhost:4173
```

Las fuentes vienen incluidas en el proyecto, así que **funciona sin internet** el día de la defensa. Conviene llevar la carpeta `dist/` ya construida y correr `npm run preview`.

## Durante la presentación

| Tecla | Acción |
|---|---|
| `→` / `Espacio` | Siguiente diapositiva |
| `←` | Anterior |
| `S` | **Modo presentador**: notas, reloj y ritmo (total ≈ 28 min) |
| `O` / `Esc` | Vista general de todas las diapositivas |
| `F` | Pantalla completa |
| `B` | Pantalla en negro (pausa) |

- El **mini-árbol** de la esquina superior derecha muestra la parte actual. Sus botones llevan a la raíz, el tronco o el fruto.
- En **Resultados por objetivo**, haz clic en cada mango para mostrar su objetivo.
- **PDF de respaldo:** abre `http://localhost:4173/?print-pdf` en Chrome, elige Imprimir y guarda como PDF (horizontal, sin márgenes, con gráficos de fondo).
- En **celular** (≤ 760 px) se abre un modo lectura con scroll vertical y texto a tamaño normal.

## Pendiente antes de la defensa

- [ ] Confirmar la fecha de la portada (`src/slides/00-apertura.html`).

## Editar el contenido

| Archivo | Qué contiene |
|---|---|
| `src/slides/00-apertura.html` | Portada y mapa |
| `src/slides/01-raiz.html` | Parte 1 |
| `src/slides/02-tronco.html` | Parte 2 |
| `src/slides/03-fruto.html` | Parte 3 |
| `src/slides/04-preguntas.html` | Dudas y preguntas |
| `src/slides/05-referencias.html` | Referencias APA 7 (respaldo, después de las preguntas) |
| `src/styles/theme.css` | Colores, tipografía y diseño |
| `src/main.js` | Navegación y animaciones |
| `src/icons.js` | Íconos de [Lucide](https://lucide.dev/icons) usados |

Cada diapositiva tiene sus notas del orador en `<aside class="notes">` y su duración en `data-timing` (segundos).

### Reglas APA 7 aplicadas

- Citas en el texto (Autor, año), *et al.* desde tres autores y "y" entre autores (versión en español). Varias obras en un mismo paréntesis van en orden alfabético.
- Sigla definida en la primera cita: American Counseling Association [ACA], 2014. Después, ACA, 2014.
- Figuras y tablas: número en **negrita**, título en *cursiva* debajo y *Nota.* al pie.
- En las diapositivas con sustento teórico, el texto es del caso y la cita va al pie (`<p class="source">`). La explicación teórica está en las notas del orador.
- La lista de referencias va como respaldo después de *Dudas y preguntas*: no se presenta, pero está disponible si el comité la pide. Orden alfabético, sangría francesa de 1.27 cm, cursivas, DOI como URL.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y súbelo:
   ```bash
   git remote add origin https://github.com/Kosho969/psy_case.git
   git push -u origin main
   ```
2. En GitHub, ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
3. Cada `push` a `main` publica la presentación automáticamente (`.github/workflows/deploy.yml`).

> ⚠️ Una página de GitHub Pages es **pública**, aunque el repositorio sea privado. El caso está anonimizado (M60), pero incluye información clínica sensible. Decide con tu asesora si conviene publicarlo o usarlo solo en local.
