# Nido’z 3D — Web escaparate

Web estática (HTML, CSS y JavaScript mínimo) para **Nido’z 3D**, pensada primero para móvil, rápida, accesible y sin cookies ni analítica.

## Estructura de archivos

```text
├── index.html                 # Página principal en Español (idioma por defecto)
├── ca/index.html              # Versión en Català (/ca/)
├── it/index.html              # Versión en Italiano (/it/)
├── en/index.html              # Versión en English (/en/)
├── aviso-legal.html           # Aviso legal (con campos [COMPLETAR])
├── privacidad.html            # Política de privacidad sin cookies (con campos [COMPLETAR])
├── css/
│   └── styles.css             # Paleta Terracota & Salvia + Mantequilla y estilos
├── js/
│   └── main.js                # Menú móvil, año automático y visor de galería
├── assets/
│   ├── favicon.svg            # Icono del nido (pestaña del navegador)
│   ├── logo-nidoz3d.svg       # Logo horizontal listo para usar
│   └── placeholders/          # Imágenes temporales (sustituir por fotos reales)
├── netlify.toml               # Configuración básica para Netlify
└── README.md                  # Esta guía
```

> **Nota multilenguaje:** Cuando cambies el teléfono, Instagram o las fotos, recuerda actualizar también `ca/index.html`, `it/index.html` y `en/index.html` (o dímelo y lo actualizo en los 4 a la vez).

---

## 1. Cómo cambiar el número de WhatsApp

Ahora mismo hay un número ficticio (`600 000 000` / `34600000000`). Cuando tengas tu WhatsApp Business:

1. Abre `index.html`.
2. Busca `34600000000` (aparece 3 veces: Portada, Cómo encargar y Pie de página) y cámbialo por `34` seguido de tus 9 cifras (sin espacios, por ejemplo `34612345678`).
3. En el pie de página, cambia también el texto visible `600 000 000` por tu número con espacios.

---

## 2. Cómo activar tu enlace de Instagram

En el pie de página de `index.html`, busca el comentario `<!-- INSTAGRAM:`.
1. Borra el bloque `<span class="footer-social-soon">...</span>`.
2. Quita las marcas de comentario `<!--` y `-->` del enlace `<a class="btn btn--secondary" href="https://instagram.com/nidoz3d" ...>`.
3. Si tu usuario es distinto de `nidoz3d`, cámbialo tanto en `href` como en el texto `@nidoz3d`.

---

## 3. Cómo cambiar textos

Todos los textos están en `index.html` dentro de secciones bien separadas con comentarios (`<!-- 1. PORTADA -->`, `<!-- 2. QUÉ HAGO -->`, etc.). Solo tienes que editar el texto entre las etiquetas y guardar.

---

## 4. Cómo subir tus propias fotos

1. Crea una carpeta `assets/fotos/` (o guarda tus fotos dentro de `assets/`).
2. **Optimiza las imágenes antes de subirlas** para que la web cargue rápido en móvil:
   - Formato recomendado: **WebP** o **JPG**.
   - Ancho recomendado: **800 a 1200 px** (proporción **4:3**, por ejemplo `800×600` o `1200×900`).
   - Peso ideal: menos de **150–200 KB** por foto (puedes comprimirlas gratis en [squoosh.app](https://squoosh.app)).
3. En `index.html`, sustituye las rutas `assets/placeholders/...svg` por tus fotos reales (por ejemplo `assets/fotos/trofast.webp`) y actualiza el atributo `alt="..."` con una descripción corta de cada foto.
4. **Imagen al compartir por WhatsApp (`og:image`):** prepara una foto horizontal de **1200×630 px** en JPG o PNG (por ejemplo `assets/og-nidoz3d.jpg`) y actualiza la etiqueta `<meta property="og:image" ...>` al principio de `index.html` con tu dominio final.

---

## 5. Cómo completar los datos legales

Abre `aviso-legal.html` y `privacidad.html` y busca todos los huecos marcados como `[COMPLETAR: ...]`. Sustituye cada bloque `<span class="placeholder-field">[COMPLETAR: ...]</span>` por tus datos reales.

---

## 6. Cómo ver la web en tu ordenador

Puedes abrir directamente `index.html` haciendo doble clic sobre él en el explorador de archivos.

---

## 7. Cómo publicar en GitHub y desplegar en Netlify (gratis)

### Paso A: Subir a GitHub
1. Crea un repositorio nuevo en [github.com](https://github.com) llamado `nidoz3d` (público o privado).
2. Desde esta carpeta en tu terminal:
   ```bash
   git init
   git add .
   git commit -m "Primera versión web Nido'z 3D"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/nidoz3d.git
   git push -u origin main
   ```

### Paso B: Conectar con Netlify
1. Entra en [app.netlify.com](https://app.netlify.com) e inicia sesión con tu cuenta de GitHub.
2. Pulsa **Add new site → Import an existing project → GitHub** y elige tu repositorio `nidoz3d`.
3. Deja los campos de build vacíos (es una web estática; `Publish directory` será `.` gracias a `netlify.toml`) y pulsa **Deploy site**.
4. ¡Listo! Cada vez que hagas un `git push` con nuevas fotos o textos, Netlify actualizará la web automáticamente en unos segundos.
5. Cuando tengas tu URL final (o dominio propio como `nidoz3d.es`), actualiza `og:url` y `og:image` en `index.html`.
