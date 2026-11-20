# Nido’z 3D — Web escaparate + Catálogo estático

Web estática (HTML, CSS y JavaScript sin frameworks ni build) para **Nido’z 3D**, en 4 idiomas (**Español**, **Català**, **Italiano** e **English**), pensada primero para móvil, accesible y sin cookies ni analítica.

## Estructura de archivos

```text
├── index.html                 # Página principal en Español (idioma por defecto)
├── ca/index.html              # Versión en Català (/ca/)
├── it/index.html              # Versión en Italiano (/it/)
├── en/index.html              # Versión en English (/en/)
├── aviso-legal.html           # Aviso legal (con campos [COMPLETAR])
├── privacidad.html            # Política de privacidad sin cookies (con campos [COMPLETAR])
├── data/
│   └── productos.json         # Catálogo único: categorías y productos en los 4 idiomas
├── css/
│   └── styles.css             # Paleta Terracota & Salvia + Mantequilla y estilos
├── js/
│   ├── config.js              # Número de WhatsApp global (un solo sitio para cambiarlo)
│   ├── main.js                # Menú móvil, año automático y enlaces de WhatsApp
│   └── catalogo.js            # Rejilla de categorías, filtros, ficha, carrusel y URLs
├── assets/
│   ├── favicon.svg            # Icono del nido (pestaña del navegador)
│   ├── logo-nidoz3d.svg       # Logo horizontal listo para usar
│   └── placeholders/          # Imágenes temporales (sustituir por fotos reales)
├── netlify.toml               # Configuración para Netlify
└── README.md                  # Esta guía
```

---

## 1. Cómo cambiar el número de WhatsApp (en toda la web a la vez)

Abre **[js/config.js](js/config.js)** y cambia los dos valores:

```js
window.NIDOZ_CONFIG = {
  WHATSAPP_NUMBER: '34612345678',   // Formato internacional sin + ni espacios
  WHATSAPP_DISPLAY: '612 345 678'   // Cómo se muestra en el pie de página
};
```

Con ese único cambio se actualizan automáticamente todos los botones de WhatsApp de los 4 idiomas y el botón **«Pedir por WhatsApp»** de cada ficha de producto.

---

## 2. Cómo añadir una categoría nueva (editando solo `data/productos.json`)

Abre **[data/productos.json](data/productos.json)** y añade un nuevo bloque dentro de la lista `"categorias"` (recuerda poner una coma `,` detrás de la categoría anterior):

```json
{
  "id": "bano",
  "nombre": {
    "es": "Baño y cambiador",
    "ca": "Bany i canviador",
    "en": "Bath & changing table",
    "it": "Bagno e fasciatoio"
  },
  "descripcion": {
    "es": "Cestas y soportes para toallitas, cremas y juguetes de baño.",
    "ca": "Cistelles i suports per a tovalloletes, cremes i joguines de bany.",
    "en": "Baskets and holders for wipes, creams, and bath toys.",
    "it": "Cestini e supporti per salviette, creme e giochi da bagno."
  },
  "imagen": "assets/fotos/cat-bano.webp",
  "orden": 6
}
```

- **`id`**: identificador único sin espacios ni tildes (se usa en la URL `#productos/bano`).
- **`orden`**: número para decidir en qué posición aparece la tarjeta.
- **`imagen`**: ruta de la foto desde la raíz del proyecto.

---

## 3. Cómo añadir un producto nuevo (editando solo `data/productos.json`)

En el mismo archivo **[data/productos.json](data/productos.json)**, añade un nuevo bloque dentro de la lista `"productos"` (con una coma `,` detrás del producto anterior):

```json
{
  "id": "soporte-cepillos-nube",
  "categoria": "bano",
  "nombre": {
    "es": "Soporte de cepillos con forma de nube",
    "ca": "Suport de raspalls en forma de núvol",
    "en": "Cloud toothbrush holder",
    "it": "Portaspazzolini a forma di nuvola"
  },
  "descripcion_corta": {
    "es": "Para 2 cepillos infantiles, con drenaje en la base.",
    "ca": "Per a 2 raspalls infantils, amb drenatge a la base.",
    "en": "Holds 2 kids' toothbrushes, with a drain hole at the bottom.",
    "it": "Per 2 spazzolini da bimbo, con foro di drenaggio sul fondo."
  },
  "descripcion": {
    "es": "Descripción completa del producto en español...",
    "ca": "Descripció completa del producte en català...",
    "en": "Full product description in English...",
    "it": "Descrizione completa del prodotto in italiano..."
  },
  "imagenes": [
    "assets/fotos/soporte-nube-1.webp",
    "assets/fotos/soporte-nube-2.webp"
  ],
  "precio": 12,
  "medidas": { "ancho": 110, "alto": 85, "fondo": 45 },
  "colores": ["crema", "salvia", "terracota", "mostaza"],
  "personalizable": true,
  "compatible": [],
  "plazo_dias": 7,
  "etiquetas": ["novedad"],
  "fecha_alta": "2026-11-25",
  "ejemplo": false
}
```

### Guía rápida de cada campo
- **`categoria`**: debe coincidir exactamente con el `id` de una categoría existente.
- **`imagenes`**: lista de rutas; la primera foto es la portada de la tarjeta y el resto aparecen en el carrusel de la ficha.
- **`precio`**: número (ej. `12` o `14.5`) o `null` para mostrar *«Precio a consultar»* automáticamente en cada idioma.
- **`colores`**: puedes usar los colores predefinidos con muestra de color (`"crema"`, `"blanco"`, `"terracota"`, `"salvia"`, `"mostaza"`, `"rosa-palo"`, `"azul-niebla"`) o cualquier texto libre.
- **`personalizable`**: `true` o `false` (activa el filtro y el icono de personalizable).
- **`compatible`**: lista como `["IKEA® TROFAST®"]` o `[]` si no aplica.
- **`etiquetas`**: `["destacado"]`, `["novedad"]`, ambas o `[]`.
- **`ejemplo`**: pon `"ejemplo": false` (o borra la línea) cuando sea un producto real para quitar la cinta **«Próximamente»**.

### Enlaces directos para compartir
- Categoría: `https://nidoz3d.es/#productos/cocina` (o `/ca/#productos/cocina`, `/en/...`, `/it/...`)
- Ficha concreta: `https://nidoz3d.es/#productos/cocina/organizador-especias`

---

## 4. Cómo optimizar y subir tus fotos reales

1. Guarda tus fotos en `assets/fotos/`.
2. **Recomendaciones para que cargue rápido en móvil:**
   - Formato: **WebP** o **JPG** (proporción **4:3**, entre `800×600` y `1200×900` px).
   - Peso ideal: menos de **150–200 KB** por imagen (puedes comprimirlas gratis en [squoosh.app](https://squoosh.app)).
3. Sustituye las rutas en `data/productos.json` (y las fotos de «Qué hago» / portada en los HTML).

---

## 5. Cómo activar Instagram y completar los datos legales

- **Instagram:** en el pie de `index.html`, `ca/index.html`, `it/index.html` y `en/index.html`, busca el comentario `<!-- INSTAGRAM:` para descomentar el enlace y borrar el texto «muy pronto».
- **Datos legales:** abre `aviso-legal.html` y `privacidad.html` y rellena los bloques marcados como `[COMPLETAR: ...]`.

---

## 6. Cómo probar en local y desplegar

Como el catálogo carga `data/productos.json` mediante `fetch()`, para probarlo en tu ordenador usa un servidor local sencillo (en lugar de abrir el HTML con doble clic):

```bash
npx serve .
```

Para publicar los cambios en GitHub y Netlify:

```bash
git add .
git commit -m "Actualización de productos"
git push
```
