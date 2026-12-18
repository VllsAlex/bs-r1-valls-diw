# Portfolio personal d'Alejandro Valls

Aplicació web de pàgina única que presenta el perfil professional d'Alejandro Valls. El projecte mostra una capçalera de navegació, una secció de presentació, les habilitats, els projectes realitzats i les dades de contacte.

L'objectiu és disposar d'un portfolio senzill, accessible i adaptable a diferents dispositius, construït amb React, Vite i Bootstrap 5.

## Tecnologies

- **React 19** per a la construcció de la interfície mitjançant components.
- **Vite 8** com a entorn de desenvolupament i empaquetador.
- **Bootstrap 5.3** per al sistema de graella, els components i les utilitats CSS.
- **oxlint** per a la revisió estàtica del codi.

## Requisits previs

- Node.js 20 o superior.
- npm 10 o superior.

## Instal·lació i execució

1. Instal·la les dependències:

   ```bash
   npm install
   ```

2. Inicia el servidor de desenvolupament:

   ```bash
   npm run dev
   ```

   Vite mostrarà al terminal l'adreça local, normalment `http://localhost:5173`.

3. Per a generar la versió de producció:

   ```bash
   npm run build
   ```

4. Per a previsualitzar la versió de producció:

   ```bash
   npm run preview
   ```

5. Per a executar el lint:

   ```bash
   npm run lint
   ```

## Estructura del projecte

```text
.
├── docs/
│   ├── capturas/          # Captures del procés i del resultat final
│   ├── memoria.html       # Font de la memòria
│   └── memoria.pdf        # Memòria del projecte en PDF
├── public/
│   ├── favicon.svg
│   ├── fotoperfil.jpeg
│   └── icons.svg
├── src/
│   ├── App.jsx            # Components de la interfície
│   ├── data.js            # Dades del perfil, habilitats, projectes i contacte
│   ├── index.css          # Estils globals mínims
│   └── main.jsx           # Punt d'entrada i càrrega de Bootstrap
├── index.html
├── package.json
└── vite.config.js
```

## Estructura de components

Tots els components de la interfície es troben a `src/App.jsx` i es combinen dins del component principal `App`.

| Component | Responsabilitat |
| --- | --- |
| `Navbar` | Capçalera fixa amb el nom del perfil i el menú de navegació per ancores. En pantalles menudes es transforma en un menú desplegable gràcies a `navbar-expand-lg`. |
| `Hero` | Secció de presentació amb el nom, la descripció professional i la fotografia de perfil. Utilitza una graella de Bootstrap per a passar d'una columna en mòbil a dues columnes en tauleta i escriptori. |
| `Skills` | Llista les habilitats amb el nivell i una barra de progrés accessible. Les targetes ocupen tota l'amplada en mòbil i dues columnes a partir de `md`. |
| `Projects` | Mostra els projectes en targetes amb títol, descripció, tecnologies i any. La graella passa d'una columna a tres columnes en escriptori. |
| `Contacto` | Presenta el correu electrònic i l'enllaç al perfil de GitHub en dues targetes adaptatives. |
| `Footer` | Peu de pàgina amb l'any actual i el nom de l'autor. |

El component `App` organitza estes peces dins d'un `main` i manté la capçalera i el peu fora del contingut principal.

### Dades centralitzades

El fitxer `src/data.js` concentra el contingut que es mostra a la interfície:

- `perfil`: nom, rol, presentació, ubicació i informació personal.
- `habilidades`: nom, nivell i etiqueta de cada habilitat.
- `proyectos`: títol, descripció, tecnologies i any de cada projecte.
- `contacto`: correu electrònic i enllaç de GitHub.

D'esta manera, els components només s'encarreguen de la presentació i les dades es poden actualitzar sense modificar l'estructura JSX.

### Punt d'entrada

`src/main.jsx` renderitza l'aplicació dins de l'element `#root` i importa els estils i el JavaScript de Bootstrap. `src/index.css` només conté un reset bàsic del marge del `body`.

## Disseny responsive

La interfície segueix un enfocament mobile-first i utilitza les utilitats de Bootstrap:

- `container` per a limitar l'amplada del contingut.
- `row` i `col-12 col-md-*` per a adaptar la graella segons la mida de la pantalla.
- `navbar-expand-lg` per a mostrar el menú complet en escriptori i col·lapsat en mòbil i tauleta.
- `d-flex`, `gap-*`, `justify-content-*` i `text-center` per a l'alineació i l'espaiat.

Els punts de ruptura principals emprats són `md` (768 px) i `lg` (992 px).

## Accessibilitat

- Estructura semàntica amb `header`, `nav`, `main`, `section` i `footer`.
- `aria-label` al menú de navegació i al botó desplegable.
- `alt` descriptiu a la fotografia de perfil.
- Barres de progrés amb `role="progressbar"` i valors `aria-valuenow`, `aria-valuemin` i `aria-valuemax`.
- Enllaços de contacte amb textos comprensibles i obertura segura de l'enllaç de GitHub.

## Memòria del projecte

La memòria breu del projecte, amb les captures del procés de desenvolupament i del resultat en mòbil, tauleta i escriptori, es troba a [`docs/memoria.pdf`](docs/memoria.pdf).

## Autor

Alejandro Valls — [GitHub](https://github.com/VllsAlex)
