/* ==========================================================================
   Catálogo editorial de Nido'z 3D (sin frameworks ni dependencias)
   - Cuadrícula de categorías (imágenes grandes + nombre debajo)
   - Barra horizontal de filtros + ordenación encima de los productos
   - Cuadrícula de productos 4/3/2 columnas con ratio 4:5, hover 2ª foto,
     precio "Desde X €" si existe, muestras de color y marca "Con su nombre"
   - Ficha de producto en modal con carrusel swipe, WhatsApp y Compartir
   - Hash routing: #productos/<categoria> y #productos/<categoria>/<producto>
   ========================================================================== */
(function () {
  'use strict';

  var catsGridEl = document.getElementById('categorias-grid');
  var toolbarEl = document.getElementById('catalogo-toolbar');
  var productsGridEl = document.getElementById('productos-grid');
  if (!productsGridEl) return;

  var LANG = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
  if (['es', 'ca', 'en', 'it'].indexOf(LANG) === -1) LANG = 'es';

  var BASE = document.body.getAttribute('data-base-path') || productsGridEl.getAttribute('data-base-path') || '';
  var MEDIA = window.NIDOZ_MEDIA || {};

  var I18N = {
    es: {
      productsCount: function (n) { return n === 1 ? '1 pieza' : n + ' piezas'; },
      priceFrom: function (p) { return 'Desde ' + p; },
      priceOnRequest: 'Precio a consultar',
      comingSoon: 'Próximamente',
      withName: 'Con su nombre',
      customizableYes: 'Sí, a medida / con nombre',
      customizableNo: 'Pieza estándar',
      close: 'Cerrar',
      backToProducts: 'Volver a productos',
      filterCategory: 'Categoría',
      allCategories: 'Todas',
      filterColor: 'Color',
      filterAllColors: 'Todos',
      filterCustomizable: 'Personalizable',
      filterAll: 'Todos',
      filterYes: 'Sí',
      filterNo: 'No',
      filterCompatible: 'Compatible con',
      filterAllCompatible: 'Cualquiera',
      filterPrice: 'Precio',
      priceAll: 'Cualquiera',
      priceUnder10: 'Hasta 10 €',
      price10to20: '10 € – 20 €',
      priceOver20: 'Más de 20 €',
      priceConsult: 'A consultar',
      sortBy: 'Ordenar',
      sortFeatured: 'Destacados',
      sortNewest: 'Novedades',
      sortPriceAsc: 'Precio ↑',
      sortPriceDesc: 'Precio ↓',
      sortNameAsc: 'Nombre A–Z',
      clearFilters: 'Limpiar filtros',
      noResultsTitle: 'Ninguna pieza encaja con esos filtros',
      noResultsDesc: 'Prueba a quitar algún filtro o escríbeme y lo diseñamos a medida para tu casa.',
      filterOccasion: 'Ocasión',
      filterAllOccasions: 'Todas las ocasiones',
      comingSoonTitle: 'Muy pronto',
      comingSoonDesc: 'Estoy preparando los diseños. Si tienes una idea, escríbeme y lo hacemos a medida.',
      specsMeasures: 'Medidas',
      specsColors: 'Colores disponibles',
      specsCustomizable: 'Personalización',
      specsCompatible: 'Compatible con',
      specsLeadTime: 'Plazo estimado',
      readyInDays: function (d) { return 'Listo en un máximo de ' + d + ' días laborables'; },
      orderWhatsApp: 'Pedir por WhatsApp',
      share: 'Compartir',
      linkCopied: '¡Enlace copiado!',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      photoOf: function (i, total) { return 'Foto ' + i + ' de ' + total; },
      waMessage: function (name, url) {
        return '¡Hola! Me interesa «' + name + '» (' + url + '). ¿Me das más info?';
      },
      loadError: 'No se pudo cargar el catálogo en este momento. Inténtalo de nuevo en unos segundos.',
      custPreviewNote: 'Vista orientativa hecha con el modelo 3D. El color y el acabado reales pueden variar un poco.',
      custNameLabel: 'Nombre',
      custNamePlaceholder: 'Ej. Zoe',
      custNameRequired: 'Escribe un nombre para continuar.',
      custInvalidChars: function (chars) { return 'No podemos usar: ' + chars; },
      custLongNamePrompt: '¿Más de 10 letras?',
      custLongNameLink: 'Escríbenos y lo vemos',
      custLongNameWa: '¡Hola! Quiero un soporte de tarta con un nombre de más de 10 letras. ¿Lo vemos?',
      custFigureLegend: 'Figura',
      custFigures: { unicornio: 'Unicornio', castillo: 'Castillo', dragon: 'Dragón', osito: 'Osito', leon: 'León', balon: 'Balón', otra: 'Otra figura' },
      custOtherFigureLabel: '¿Qué figura te gustaría?',
      custOtherFigurePlaceholder: 'Ej. dinosaurio, estrella, mariposa…',
      custOtherFigureNote: 'Te enviamos el diseño y el precio antes de empezar.',
      custColorLegend: 'Color',
      custColors: { rosa: 'Rosa', azul: 'Azul', verde: 'Verde', blanco: 'Blanco' },
      custDateLabel: '¿Para cuándo lo necesitas? (opcional)',
      custDateHint: 'Solo sirve para avisarte si no llegamos a tiempo.',
      custDatePast: 'Esa fecha ya ha pasado.',
      custDateTight: 'Vamos justos: escríbenos y te decimos si llegamos.',
      custDateNone: 'sin fecha',
      custMoreViews: 'Más vistas',
      custViewsNote: 'Imágenes ambientadas a partir del modelo 3D.',
      custZoom: 'Ampliar imagen',
      custClose: 'Cerrar',
      custPrev: 'Anterior',
      custNext: 'Siguiente',
      custWaMessage: function (nombre, figura, color, fecha, precio, url) {
        return '¡Hola! Quiero un soporte de tarta con el nombre ' + nombre + ', figura ' + figura + ', color ' + color + '. Lo necesito para: ' + fecha + '. Precio en la web: ' + precio + '. ¿Me confirmas el diseño? ' + url;
      }
    },
    ca: {
      productsCount: function (n) { return n === 1 ? '1 peça' : n + ' peces'; },
      priceFrom: function (p) { return 'Des de ' + p; },
      priceOnRequest: 'Preu a consultar',
      comingSoon: 'Ben aviat',
      withName: 'Amb el seu nom',
      customizableYes: 'Sí, a mida / amb nom',
      customizableNo: 'Peça estàndard',
      close: 'Tancar',
      backToProducts: 'Tornar a productes',
      filterCategory: 'Categoria',
      allCategories: 'Totes',
      filterColor: 'Color',
      filterAllColors: 'Tots',
      filterCustomizable: 'Personalitzable',
      filterAll: 'Tots',
      filterYes: 'Sí',
      filterNo: 'No',
      filterCompatible: 'Compatible amb',
      filterAllCompatible: 'Qualsevol',
      filterPrice: 'Preu',
      priceAll: 'Qualsevol',
      priceUnder10: 'Fins a 10 €',
      price10to20: '10 € – 20 €',
      priceOver20: 'Més de 20 €',
      priceConsult: 'A consultar',
      sortBy: 'Ordenar',
      sortFeatured: 'Destacats',
      sortNewest: 'Novetats',
      sortPriceAsc: 'Preu ↑',
      sortPriceDesc: 'Preu ↓',
      sortNameAsc: 'Nom A–Z',
      clearFilters: 'Netejar filtres',
      noResultsTitle: 'Cap peça coincideix amb aquests filtres',
      noResultsDesc: 'Prova de treure algun filtre o escriu-me i ho dissenyem a mida per a casa teva.',
      filterOccasion: 'Ocasió',
      filterAllOccasions: 'Totes les ocasions',
      comingSoonTitle: 'Molt aviat',
      comingSoonDesc: 'Estic preparant els dissenys. Si tens una idea, escriu-me i ho fem a mida.',
      specsMeasures: 'Mides',
      specsColors: 'Colors disponibles',
      specsCustomizable: 'Personalització',
      specsCompatible: 'Compatible amb',
      specsLeadTime: 'Termini estimat',
      readyInDays: function (d) { return 'Llest en un màxim de ' + d + ' dies laborables'; },
      orderWhatsApp: 'Demanar per WhatsApp',
      share: 'Compartir',
      linkCopied: 'Enllaç copiat!',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto següent',
      photoOf: function (i, total) { return 'Foto ' + i + ' de ' + total; },
      waMessage: function (name, url) {
        return 'Hola! M’interessa «' + name + '» (' + url + '). Em pots donar més info?';
      },
      loadError: 'No s’ha pogut carregar el catàleg en aquest moment. Torna-ho a provar d’aquí a uns segons.',
      custPreviewNote: 'Vista orientativa feta amb el model 3D. El color i l’acabat reals poden variar una mica.',
      custNameLabel: 'Nom',
      custNamePlaceholder: 'Ex. Zoe',
      custNameRequired: 'Escriu un nom per continuar.',
      custInvalidChars: function (chars) { return 'No podem fer servir: ' + chars; },
      custLongNamePrompt: 'Més de 10 lletres?',
      custLongNameLink: 'Escriu-nos i ho mirem',
      custLongNameWa: 'Hola! Vull un suport de pastís amb un nom de més de 10 lletres. Ho mirem?',
      custFigureLegend: 'Figura',
      custFigures: { unicornio: 'Unicorn', castillo: 'Castell', dragon: 'Drac', osito: 'Osset', leon: 'Lleó', balon: 'Pilota', otra: 'Una altra figura' },
      custOtherFigureLabel: 'Quina figura t’agradaria?',
      custOtherFigurePlaceholder: 'Ex. dinosaure, estrella, papallona…',
      custOtherFigureNote: 'T’enviem el disseny i el preu abans de començar.',
      custColorLegend: 'Color',
      custColors: { rosa: 'Rosa', azul: 'Blau', verde: 'Verd', blanco: 'Blanc' },
      custDateLabel: 'Per a quan ho necessites? (opcional)',
      custDateHint: 'Només serveix per avisar-te si no hi arribem a temps.',
      custDatePast: 'Aquesta data ja ha passat.',
      custDateTight: 'Anem justos: escriu-nos i et diem si hi arribem.',
      custDateNone: 'sense data',
      custMoreViews: 'Més vistes',
      custViewsNote: 'Imatges ambientades a partir del model 3D.',
      custZoom: 'Amplia la imatge',
      custClose: 'Tanca',
      custPrev: 'Anterior',
      custNext: 'Següent',
      custWaMessage: function (nombre, figura, color, fecha, precio, url) {
        return 'Hola! Vull un suport de pastís amb el nom ' + nombre + ', figura ' + figura + ', color ' + color + '. Ho necessito per a: ' + fecha + '. Preu al web: ' + precio + '. Em confirmes el disseny? ' + url;
      }
    },
    en: {
      productsCount: function (n) { return n === 1 ? '1 piece' : n + ' pieces'; },
      priceFrom: function (p) { return 'From ' + p; },
      priceOnRequest: 'Price on request',
      comingSoon: 'Coming soon',
      withName: 'With their name',
      customizableYes: 'Yes, custom size / name',
      customizableNo: 'Standard piece',
      close: 'Close',
      backToProducts: 'Back to products',
      filterCategory: 'Category',
      allCategories: 'All',
      filterColor: 'Color',
      filterAllColors: 'All',
      filterCustomizable: 'Customizable',
      filterAll: 'All',
      filterYes: 'Yes',
      filterNo: 'No',
      filterCompatible: 'Compatible with',
      filterAllCompatible: 'Any',
      filterPrice: 'Price',
      priceAll: 'Any',
      priceUnder10: 'Up to €10',
      price10to20: '€10 – €20',
      priceOver20: 'Over €20',
      priceConsult: 'On request',
      sortBy: 'Sort',
      sortFeatured: 'Featured',
      sortNewest: 'Newest',
      sortPriceAsc: 'Price ↑',
      sortPriceDesc: 'Price ↓',
      sortNameAsc: 'Name A–Z',
      clearFilters: 'Clear filters',
      noResultsTitle: 'No pieces match those filters',
      noResultsDesc: 'Try clearing a filter or message me and we’ll design it to fit your home.',
      filterOccasion: 'Occasion',
      filterAllOccasions: 'All occasions',
      comingSoonTitle: 'Coming soon',
      comingSoonDesc: 'I\'m preparing the designs. If you have an idea, message me and we\'ll make it to order.',
      specsMeasures: 'Dimensions',
      specsColors: 'Available colors',
      specsCustomizable: 'Customization',
      specsCompatible: 'Compatible with',
      specsLeadTime: 'Estimated time',
      readyInDays: function (d) { return 'Ready within ' + d + ' working days'; },
      orderWhatsApp: 'Order via WhatsApp',
      share: 'Share',
      linkCopied: 'Link copied!',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photoOf: function (i, total) { return 'Photo ' + i + ' of ' + total; },
      waMessage: function (name, url) {
        return 'Hi! I’m interested in "' + name + '" (' + url + '). Could you tell me more?';
      },
      loadError: 'Could not load the catalog right now. Please try again in a moment.',
      custPreviewNote: 'Preview made with the 3D model. Actual color and finish may vary slightly.',
      custNameLabel: 'Name',
      custNamePlaceholder: 'e.g. Zoe',
      custNameRequired: 'Please enter a name to continue.',
      custInvalidChars: function (chars) { return 'Unsupported characters: ' + chars; },
      custLongNamePrompt: 'Over 10 letters?',
      custLongNameLink: 'Message us and we’ll work it out',
      custLongNameWa: 'Hi! I would like a cake stand with a name longer than 10 letters. Can we look at it?',
      custFigureLegend: 'Figure',
      custFigures: { unicornio: 'Unicorn', castillo: 'Castle', dragon: 'Dragon', osito: 'Teddy bear', leon: 'Lion', balon: 'Football', otra: 'Other figure' },
      custOtherFigureLabel: 'Which figure would you like?',
      custOtherFigurePlaceholder: 'e.g. dinosaur, star, butterfly…',
      custOtherFigureNote: 'We’ll send you the design and price before getting started.',
      custColorLegend: 'Color',
      custColors: { rosa: 'Pink', azul: 'Blue', verde: 'Green', blanco: 'White' },
      custDateLabel: 'When do you need it? (optional)',
      custDateHint: 'Only used to warn you if we can’t make it in time.',
      custDatePast: 'That date has already passed.',
      custDateTight: 'Tight timeline: message us and we’ll let you know if we can make it.',
      custDateNone: 'no date',
      custMoreViews: 'More views',
      custViewsNote: 'Styled images based on the 3D model.',
      custZoom: 'Enlarge image',
      custClose: 'Close',
      custPrev: 'Previous',
      custNext: 'Next',
      custWaMessage: function (nombre, figura, color, fecha, precio, url) {
        return 'Hi! I’d like a cake stand with the name ' + nombre + ', figure ' + figura + ', color ' + color + '. Needed by: ' + fecha + '. Website price: ' + precio + '. Could you confirm the design? ' + url;
      }
    },
    it: {
      productsCount: function (n) { return n === 1 ? '1 pezzo' : n + ' pezzi'; },
      priceFrom: function (p) { return 'Da ' + p; },
      priceOnRequest: 'Prezzo su richiesta',
      comingSoon: 'In arrivo',
      withName: 'Con il suo nome',
      customizableYes: 'Sì, su misura / con nome',
      customizableNo: 'Pezzo standard',
      close: 'Chiudi',
      backToProducts: 'Torna ai prodotti',
      filterCategory: 'Categoria',
      allCategories: 'Tutte',
      filterColor: 'Colore',
      filterAllColors: 'Tutti',
      filterCustomizable: 'Personalizzabile',
      filterAll: 'Tutti',
      filterYes: 'Sì',
      filterNo: 'No',
      filterCompatible: 'Compatibile con',
      filterAllCompatible: 'Qualsiasi',
      filterPrice: 'Prezzo',
      priceAll: 'Qualsiasi',
      priceUnder10: 'Fino a 10 €',
      price10to20: '10 € – 20 €',
      priceOver20: 'Oltre 20 €',
      priceConsult: 'Su richiesta',
      sortBy: 'Ordina',
      sortFeatured: 'In evidenza',
      sortNewest: 'Novità',
      sortPriceAsc: 'Prezzo ↑',
      sortPriceDesc: 'Prezzo ↓',
      sortNameAsc: 'Nome A–Z',
      clearFilters: 'Cancella filtri',
      noResultsTitle: 'Nessun pezzo corrisponde a questi filtri',
      noResultsDesc: 'Prova a rimuovere qualche filtro oppure scrivimi e lo progettiamo su misura per casa tua.',
      filterOccasion: 'Occasione',
      filterAllOccasions: 'Tutte le occasioni',
      comingSoonTitle: 'Molto presto',
      comingSoonDesc: 'Sto preparando i disegni. Se hai un’idea, scrivimi e la realizziamo su misura.',
      specsMeasures: 'Misure',
      specsColors: 'Colori disponibili',
      specsCustomizable: 'Personalizzazione',
      specsCompatible: 'Compatibile con',
      specsLeadTime: 'Tempi stimati',
      readyInDays: function (d) { return 'Pronto entro ' + d + ' giorni lavorativi'; },
      orderWhatsApp: 'Ordina su WhatsApp',
      share: 'Condividi',
      linkCopied: 'Link copiato!',
      prevPhoto: 'Foto precedente',
      nextPhoto: 'Foto successiva',
      photoOf: function (i, total) { return 'Foto ' + i + ' di ' + total; },
      waMessage: function (name, url) {
        return 'Ciao! Mi interessa «' + name + '» (' + url + '). Mi dai qualche info in più?';
      },
      loadError: 'Impossibile caricare il catalogo al momento. Riprova tra qualche secondo.',
      custPreviewNote: 'Anteprima realizzata con il modello 3D. Il colore e la finitura reali possono variare leggermente.',
      custNameLabel: 'Nome',
      custNamePlaceholder: 'Es. Zoe',
      custNameRequired: 'Scrivi un nome per continuare.',
      custInvalidChars: function (chars) { return 'Non possiamo usare: ' + chars; },
      custLongNamePrompt: 'Più di 10 lettere?',
      custLongNameLink: 'Scrivici e vediamo insieme',
      custLongNameWa: 'Ciao! Vorrei un’alzatina per torta con un nome di più di 10 lettere. Possiamo vederlo insieme?',
      custFigureLegend: 'Figura',
      custFigures: { unicornio: 'Unicorno', castillo: 'Castello', dragon: 'Drago', osito: 'Orsetto', leon: 'Leone', balon: 'Pallone', otra: 'Altra figura' },
      custOtherFigureLabel: 'Quale figura vorresti?',
      custOtherFigurePlaceholder: 'Es. dinosauro, stella, farfalla…',
      custOtherFigureNote: 'Ti inviamo il progetto e il prezzo prima di iniziare.',
      custColorLegend: 'Colore',
      custColors: { rosa: 'Rosa', azul: 'Azzurro', verde: 'Verde', blanco: 'Bianco' },
      custDateLabel: 'Per quando ti serve? (opzionale)',
      custDateHint: 'Serve solo ad avvisarti se non arriviamo in tempo.',
      custDatePast: 'Questa data è già passata.',
      custDateTight: 'Tempi stretti: scrivici e ti diciamo se riusciamo ad arrivare.',
      custDateNone: 'nessuna data',
      custMoreViews: 'Altre viste',
      custViewsNote: 'Immagini ambientate a partire dal modello 3D.',
      custZoom: 'Ingrandisci l’immagine',
      custClose: 'Chiudi',
      custPrev: 'Precedente',
      custNext: 'Successiva',
      custWaMessage: function (nombre, figura, color, fecha, precio, url) {
        return 'Ciao! Vorrei un’alzatina per torta con il nome ' + nombre + ', figura ' + figura + ', colore ' + color + '. Mi serve per: ' + fecha + '. Prezzo sul sito: ' + precio + '. Mi confermi il progetto? ' + url;
      }
    }
  };

  var t = I18N[LANG];

  var COLOR_MAP = {
    madera: { hex: '#C9A27A', es: 'Madera', ca: 'Fusta', en: 'Wood', it: 'Legno' },
    crema: { hex: '#F3E9D8', es: 'Crema', ca: 'Crema', en: 'Cream', it: 'Crema' },
    blanco: { hex: '#FFFFFF', es: 'Blanco', ca: 'Blanc', en: 'White', it: 'Bianco' },
    terracota: { hex: '#C86D51', es: 'Terracota', ca: 'Terracota', en: 'Terracotta', it: 'Terracotta' },
    salvia: { hex: '#7E9A84', es: 'Verde salvia', ca: 'Verd sàlvia', en: 'Sage green', it: 'Verde salvia' },
    mostaza: { hex: '#EED39B', es: 'Mostaza suave', ca: 'Mostassa suau', en: 'Soft mustard', it: 'Senape tenue' },
    'rosa-palo': { hex: '#E5B8B2', es: 'Rosa palo', ca: 'Rosa pal', en: 'Dusty pink', it: 'Rosa antico' },
    verde: { hex: '#4F7A45', es: 'Verde', ca: 'Verd', en: 'Green', it: 'Verde' },
    lila: { hex: '#B79FCB', es: 'Lila', ca: 'Lila', en: 'Lilac', it: 'Lilla' },
    'azul-niebla': { hex: '#9BB5BC', es: 'Azul niebla', ca: 'Blau boira', en: 'Mist blue', it: 'Azzurro polvere' }
  };

  function tr(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[LANG] || obj.es || obj.en || '';
  }

  function colorLabel(key) {
    var entry = COLOR_MAP[key];
    return entry ? (entry[LANG] || entry.es) : key;
  }

  function colorHex(key) {
    var entry = COLOR_MAP[key];
    return entry ? entry.hex : '#D8CFC2';
  }

  function formatBasePrice(precio) {
    var num = Number(precio);
    if (isNaN(num)) return '';
    var formatted = Number.isInteger(num)
      ? String(num)
      : num.toFixed(2).replace('.', LANG === 'en' ? '.' : ',');
    return LANG === 'en' ? '€' + formatted : formatted + ' €';
  }

  function formatCardPrice(precio, prod) {
    if (precio === null || typeof precio === 'undefined' || precio === '') {
      return t.priceOnRequest;
    }
    var base = formatBasePrice(precio);
    var variable = prod && prod.precios && Object.keys(prod.precios).length > 1;
    return base ? (variable ? t.priceFrom(base) : base) : t.priceOnRequest;
  }

  function assetUrl(path) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || path.indexOf('/') === 0) return path;
    return BASE + path;
  }

  function getCategoryImage(cat) {
    var override = MEDIA.categorias && MEDIA.categorias[cat.id];
    return assetUrl(override || cat.imagen);
  }

  function getProductImages(prod) {
    var override = MEDIA.productos && MEDIA.productos[prod.id];
    var list = (Array.isArray(override) && override.length) ? override : (prod.imagenes || []);
    if (!list.length) return [assetUrl('assets/placeholders/neutral-linen-4x5.svg')];
    return list.map(assetUrl);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Estado
  var catalog = { categorias: [], productos: [] };
  var state = {
    categoryId: '',
    productId: null,
    filters: { color: '', personalizable: '', compatible: '', precio: '', ocasion: '' },
    sort: 'destacados',
    slideIndex: 0,
    navDepth: 0
  };

  var lastProductTrigger = null;

  // Modal de ficha de producto
  var prodBackdrop = document.createElement('div');
  prodBackdrop.className = 'modal-backdrop modal-backdrop--product';
  prodBackdrop.hidden = true;
  prodBackdrop.innerHTML =
    '<div class="modal-dialog modal-dialog--product" role="dialog" aria-modal="true" aria-labelledby="prod-modal-title" tabindex="-1">' +
      '<div class="modal-header modal-header--compact">' +
        '<button class="modal-back" type="button" id="prod-modal-back">← ' + escapeHtml(t.backToProducts) + '</button>' +
        '<button class="modal-close" type="button" id="prod-modal-close" aria-label="' + escapeHtml(t.close) + '">&times;</button>' +
      '</div>' +
      '<div class="modal-body modal-body--product" id="prod-modal-body"></div>' +
    '</div>';

  document.body.appendChild(prodBackdrop);

  var prodDialog = prodBackdrop.querySelector('.modal-dialog');
  var prodBodyEl = document.getElementById('prod-modal-body');
  var prodBackBtn = document.getElementById('prod-modal-back');
  var prodCloseBtn = document.getElementById('prod-modal-close');

  var ICON_WHATSAPP =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">' +
      '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.08c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.72-.18 1.42Z"/>' +
    '</svg>';

  var ICON_SHARE =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="18" cy="5" r="3"></circle>' +
      '<circle cx="6" cy="12" r="3"></circle>' +
      '<circle cx="18" cy="19" r="3"></circle>' +
      '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>' +
      '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>' +
    '</svg>';

  // =========================================================================
  // Accesibilidad: focus trap y scroll lock
  // =========================================================================
  function getFocusableElements(container) {
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return el.offsetParent !== null;
    });
  }

  document.addEventListener('keydown', function (event) {
    if (prodBackdrop.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      requestCloseProduct();
      return;
    }

    if (event.key === 'Tab') {
      var focusables = getFocusableElements(prodDialog);
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && event.target && event.target.tagName !== 'INPUT' && event.target.tagName !== 'TEXTAREA') {
      var carouselEl = prodDialog.querySelector('#product-carousel');
      var totalSlides = carouselEl && carouselEl.offsetParent !== null ? carouselEl.querySelectorAll('.carousel-slide').length : 0;
      if (totalSlides > 1) {
        event.preventDefault();
        goToSlide(state.slideIndex + (event.key === 'ArrowRight' ? 1 : -1), totalSlides);
      }
    }
  });

  // =========================================================================
  // 1. Cuadrícula de categorías (imágenes grandes con nombre debajo)
  // =========================================================================
  function renderCategories() {
    if (!catsGridEl) return;
    var cats = catalog.categorias.slice().sort(function (a, b) {
      return (a.orden || 0) - (b.orden || 0);
    });

    catsGridEl.innerHTML = cats.map(function (cat) {
      var name = tr(cat.nombre);
      var isActive = state.categoryId === cat.id;
      return (
        '<article class="cat-tile' + (isActive ? ' is-active' : '') + '">' +
          '<button class="cat-tile__btn" type="button" data-cat-id="' + escapeHtml(cat.id) + '" aria-pressed="' + (isActive ? 'true' : 'false') + '">' +
            '<div class="cat-tile__media">' +
              '<img src="' + escapeHtml(getCategoryImage(cat)) + '" alt="' + escapeHtml(name) + '" width="800" height="1000" sizes="(max-width: 679px) 50vw, (max-width: 1023px) 33vw, 20vw" loading="lazy">' +
            '</div>' +
            '<h3 class="cat-tile__name">' + escapeHtml(name) + '</h3>' +
          '</button>' +
        '</article>'
      );
    }).join('');

    catsGridEl.querySelectorAll('.cat-tile__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var clickedId = btn.getAttribute('data-cat-id');
        var nextCat = (state.categoryId === clickedId) ? '' : clickedId;
        selectCategory(nextCat, true);
      });
    });
  }

  function selectCategory(catId, shouldScroll) {
    state.categoryId = catId || '';
    state.filters = { color: '', personalizable: '', compatible: '', precio: '', ocasion: '' };
    renderCategories();
    renderToolbar();
    renderProducts();

    var newHash = state.categoryId ? '#productos/' + encodeURIComponent(state.categoryId) : '#productos';
    if (window.location.hash !== newHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', newHash);
    }

    if (shouldScroll && toolbarEl) {
      toolbarEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // =========================================================================
  // 2. Barra horizontal de filtros + ordenación
  // =========================================================================
  function enCategoria(p, catId) {
    return p.categoria === catId || (p.categorias_extra || []).indexOf(catId) !== -1;
  }

  function getScopedProducts() {
    if (!state.categoryId) return catalog.productos.slice();
    return catalog.productos.filter(function (p) { return enCategoria(p, state.categoryId); });
  }

  function hasActiveFilters() {
    return Boolean(
      state.categoryId ||
      state.filters.color ||
      state.filters.ocasion ||
      state.filters.personalizable ||
      state.filters.compatible ||
      state.filters.precio
    );
  }

  function renderToolbar() {
    if (!toolbarEl) return;
    var scoped = getScopedProducts();
    var cats = catalog.categorias.slice().sort(function (a, b) {
      return (a.orden || 0) - (b.orden || 0);
    });

    var colorSet = [];
    var compatSet = [];
    var hasCustomTrue = false;
    var hasCustomFalse = false;
    var hasPriced = false;
    var hasNullPrice = false;

    scoped.forEach(function (p) {
      (p.colores || []).forEach(function (c) {
        if (colorSet.indexOf(c) === -1) colorSet.push(c);
      });
      (p.compatible || []).forEach(function (comp) {
        if (compatSet.indexOf(comp) === -1) compatSet.push(comp);
      });
      if (p.personalizable) hasCustomTrue = true;
      else hasCustomFalse = true;
      if (p.precio === null || typeof p.precio === 'undefined') hasNullPrice = true;
      else hasPriced = true;
    });

    var controlsHtml =
      '<label class="filter-item">' +
        '<span>' + escapeHtml(t.filterCategory) + '</span>' +
        '<select id="filter-category">' +
          '<option value="">' + escapeHtml(t.allCategories) + '</option>' +
          cats.map(function (c) {
            return '<option value="' + escapeHtml(c.id) + '"' + (state.categoryId === c.id ? ' selected' : '') + '>' + escapeHtml(tr(c.nombre)) + '</option>';
          }).join('') +
        '</select>' +
      '</label>';

    var curCat = catalog.categorias.filter(function (c) { return c.id === state.categoryId; })[0];
    if (curCat && curCat.ocasiones && curCat.ocasiones.length) {
      controlsHtml +=
        '<label class="filter-item">' +
          '<span>' + escapeHtml(t.filterOccasion) + '</span>' +
          '<select id="filter-ocasion">' +
            '<option value="">' + escapeHtml(t.filterAllOccasions) + '</option>' +
            curCat.ocasiones.map(function (o) {
              return '<option value="' + escapeHtml(o.id) + '"' + (state.filters.ocasion === o.id ? ' selected' : '') + '>' + escapeHtml(tr(o.nombre)) + '</option>';
            }).join('') +
          '</select>' +
        '</label>';
    }

    if (colorSet.length > 1) {
      controlsHtml +=
        '<label class="filter-item">' +
          '<span>' + escapeHtml(t.filterColor) + '</span>' +
          '<select id="filter-color">' +
            '<option value="">' + escapeHtml(t.filterAllColors) + '</option>' +
            colorSet.map(function (c) {
              return '<option value="' + escapeHtml(c) + '"' + (state.filters.color === c ? ' selected' : '') + '>' + escapeHtml(colorLabel(c)) + '</option>';
            }).join('') +
          '</select>' +
        '</label>';
    }

    if (hasCustomTrue && hasCustomFalse) {
      controlsHtml +=
        '<label class="filter-item">' +
          '<span>' + escapeHtml(t.filterCustomizable) + '</span>' +
          '<select id="filter-custom">' +
            '<option value="">' + escapeHtml(t.filterAll) + '</option>' +
            '<option value="si"' + (state.filters.personalizable === 'si' ? ' selected' : '') + '>' + escapeHtml(t.filterYes) + '</option>' +
            '<option value="no"' + (state.filters.personalizable === 'no' ? ' selected' : '') + '>' + escapeHtml(t.filterNo) + '</option>' +
          '</select>' +
        '</label>';
    }

    if (compatSet.length > 0) {
      controlsHtml +=
        '<label class="filter-item">' +
          '<span>' + escapeHtml(t.filterCompatible) + '</span>' +
          '<select id="filter-compat">' +
            '<option value="">' + escapeHtml(t.filterAllCompatible) + '</option>' +
            compatSet.map(function (c) {
              return '<option value="' + escapeHtml(c) + '"' + (state.filters.compatible === c ? ' selected' : '') + '>' + escapeHtml(c) + '</option>';
            }).join('') +
          '</select>' +
        '</label>';
    }

    if (hasPriced) {
      controlsHtml +=
        '<label class="filter-item">' +
          '<span>' + escapeHtml(t.filterPrice) + '</span>' +
          '<select id="filter-price">' +
            '<option value="">' + escapeHtml(t.priceAll) + '</option>' +
            '<option value="under10"' + (state.filters.precio === 'under10' ? ' selected' : '') + '>' + escapeHtml(t.priceUnder10) + '</option>' +
            '<option value="10to20"' + (state.filters.precio === '10to20' ? ' selected' : '') + '>' + escapeHtml(t.price10to20) + '</option>' +
            '<option value="over20"' + (state.filters.precio === 'over20' ? ' selected' : '') + '>' + escapeHtml(t.priceOver20) + '</option>' +
            (hasNullPrice ? '<option value="consult"' + (state.filters.precio === 'consult' ? ' selected' : '') + '>' + escapeHtml(t.priceConsult) + '</option>' : '') +
          '</select>' +
        '</label>';
    }

    controlsHtml +=
      '<label class="filter-item filter-item--sort">' +
        '<span>' + escapeHtml(t.sortBy) + '</span>' +
        '<select id="filter-sort">' +
          '<option value="destacados"' + (state.sort === 'destacados' ? ' selected' : '') + '>' + escapeHtml(t.sortFeatured) + '</option>' +
          '<option value="novedades"' + (state.sort === 'novedades' ? ' selected' : '') + '>' + escapeHtml(t.sortNewest) + '</option>' +
          '<option value="precio-asc"' + (state.sort === 'precio-asc' ? ' selected' : '') + '>' + escapeHtml(t.sortPriceAsc) + '</option>' +
          '<option value="precio-desc"' + (state.sort === 'precio-desc' ? ' selected' : '') + '>' + escapeHtml(t.sortPriceDesc) + '</option>' +
          '<option value="nombre-asc"' + (state.sort === 'nombre-asc' ? ' selected' : '') + '>' + escapeHtml(t.sortNameAsc) + '</option>' +
        '</select>' +
      '</label>';

    toolbarEl.innerHTML =
      '<div class="filter-bar__controls">' + controlsHtml + '</div>' +
      '<div class="filter-bar__meta">' +
        '<span class="filter-bar__count" id="cat-results-count" aria-live="polite"></span>' +
        '<button class="btn-clear-filters" type="button" id="btn-clear-filters"' + (hasActiveFilters() ? '' : ' hidden') + '>' + escapeHtml(t.clearFilters) + '</button>' +
      '</div>';

    var bind = function (id, handler) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', handler);
    };

    bind('filter-category', function (e) { selectCategory(e.target.value, false); });
    bind('filter-ocasion', function (e) { state.filters.ocasion = e.target.value; renderProducts(); });
    bind('filter-color', function (e) { state.filters.color = e.target.value; renderProducts(); });
    bind('filter-custom', function (e) { state.filters.personalizable = e.target.value; renderProducts(); });
    bind('filter-compat', function (e) { state.filters.compatible = e.target.value; renderProducts(); });
    bind('filter-price', function (e) { state.filters.precio = e.target.value; renderProducts(); });
    bind('filter-sort', function (e) { state.sort = e.target.value; renderProducts(); });

    var clearBtn = document.getElementById('btn-clear-filters');
    if (clearBtn) clearBtn.addEventListener('click', resetAllFilters);
  }

  function resetAllFilters() {
    state.categoryId = '';
    state.filters = { color: '', personalizable: '', compatible: '', precio: '', ocasion: '' };
    renderCategories();
    renderToolbar();
    renderProducts();
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#productos');
    }
  }

  // =========================================================================
  // 3. Cuadrícula de productos (4 desktop / 3 tablet / 2 móvil, 4:5)
  // =========================================================================
  function filterAndSortProducts(list) {
    var filtered = list.filter(function (p) {
      if (state.filters.ocasion && p.ocasion !== state.filters.ocasion) return false;
      if (state.filters.color && (p.colores || []).indexOf(state.filters.color) === -1) return false;
      if (state.filters.personalizable === 'si' && !p.personalizable) return false;
      if (state.filters.personalizable === 'no' && p.personalizable) return false;
      if (state.filters.compatible && (p.compatible || []).indexOf(state.filters.compatible) === -1) return false;
      if (state.filters.precio) {
        var pr = p.precio;
        if (state.filters.precio === 'consult' && pr !== null && typeof pr !== 'undefined') return false;
        if (state.filters.precio === 'under10' && (pr === null || typeof pr === 'undefined' || pr > 10)) return false;
        if (state.filters.precio === '10to20' && (pr === null || typeof pr === 'undefined' || pr < 10 || pr > 20)) return false;
        if (state.filters.precio === 'over20' && (pr === null || typeof pr === 'undefined' || pr <= 20)) return false;
      }
      return true;
    });

    filtered.sort(function (a, b) {
      if (state.sort === 'destacados') {
        var aFeat = (a.marcas || []).indexOf('destacado') !== -1 ? 1 : 0;
        var bFeat = (b.marcas || []).indexOf('destacado') !== -1 ? 1 : 0;
        if (bFeat !== aFeat) return bFeat - aFeat;
        return String(b.fecha_alta || '').localeCompare(String(a.fecha_alta || ''));
      }
      if (state.sort === 'novedades') {
        var aNew = (a.marcas || []).indexOf('novedad') !== -1 ? 1 : 0;
        var bNew = (b.marcas || []).indexOf('novedad') !== -1 ? 1 : 0;
        if (bNew !== aNew) return bNew - aNew;
        return String(b.fecha_alta || '').localeCompare(String(a.fecha_alta || ''));
      }
      if (state.sort === 'precio-asc') {
        var pa = (a.precio === null || typeof a.precio === 'undefined') ? Infinity : a.precio;
        var pb = (b.precio === null || typeof b.precio === 'undefined') ? Infinity : b.precio;
        return pa - pb;
      }
      if (state.sort === 'precio-desc') {
        var pa2 = (a.precio === null || typeof a.precio === 'undefined') ? -Infinity : a.precio;
        var pb2 = (b.precio === null || typeof b.precio === 'undefined') ? -Infinity : b.precio;
        return pb2 - pa2;
      }
      if (state.sort === 'nombre-asc') {
        return tr(a.nombre).localeCompare(tr(b.nombre), LANG);
      }
      return 0;
    });

    return filtered;
  }

  function renderProducts() {
    var visible = filterAndSortProducts(getScopedProducts());

    var countEl = document.getElementById('cat-results-count');
    if (countEl) countEl.textContent = t.productsCount(visible.length);

    var clearBtn = document.getElementById('btn-clear-filters');
    if (clearBtn) clearBtn.hidden = !hasActiveFilters();

    if (visible.length === 0 && state.filters.ocasion && !getScopedProducts().some(function (p) { return p.ocasion === state.filters.ocasion; })) {
      productsGridEl.innerHTML =
        '<div class="empty-state">' +
          '<p class="empty-state__title">' + escapeHtml(t.comingSoonTitle) + '</p>' +
          '<p class="empty-state__desc">' + escapeHtml(t.comingSoonDesc) + '</p>' +
        '</div>';
      return;
    }

    if (visible.length === 0) {
      productsGridEl.innerHTML =
        '<div class="empty-state">' +
          '<p class="empty-state__title">' + escapeHtml(t.noResultsTitle) + '</p>' +
          '<p class="empty-state__desc">' + escapeHtml(t.noResultsDesc) + '</p>' +
          '<button class="btn btn--secondary" type="button" id="empty-clear-btn">' + escapeHtml(t.clearFilters) + '</button>' +
        '</div>';
      var emptyBtn = document.getElementById('empty-clear-btn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetAllFilters);
      return;
    }

    productsGridEl.innerHTML = visible.map(function (p) {
      var name = tr(p.nombre);
      var imgs = getProductImages(p);
      var primaryImg = imgs[0];
      var secondaryImg = imgs.length > 1 ? imgs[1] : '';
      var priceStr = formatCardPrice(p.precio, p);
      var isConsult = p.precio === null || typeof p.precio === 'undefined';

      var swatchesHtml = (p.colores || []).map(function (c) {
        return '<span class="swatch-dot" style="background-color:' + escapeHtml(colorHex(c)) + ';" title="' + escapeHtml(colorLabel(c)) + '"></span>';
      }).join('');

      return (
        '<article class="shop-card' + (secondaryImg ? ' has-alt-img' : '') + '">' +
          '<button class="shop-card__btn" type="button" data-cat-id="' + escapeHtml(state.categoryId && enCategoria(p, state.categoryId) ? state.categoryId : p.categoria) + '" data-prod-id="' + escapeHtml(p.id) + '">' +
            '<div class="shop-card__media">' +
              '<img class="shop-card__img shop-card__img--primary" src="' + escapeHtml(primaryImg) + '" alt="' + escapeHtml(name) + '" width="800" height="1000" sizes="(max-width: 679px) 50vw, (max-width: 1023px) 33vw, 25vw" loading="lazy">' +
              (secondaryImg ? '<img class="shop-card__img shop-card__img--secondary" src="' + escapeHtml(secondaryImg) + '" alt="" width="800" height="1000" sizes="(max-width: 679px) 50vw, (max-width: 1023px) 33vw, 25vw" loading="lazy" aria-hidden="true">' : '') +
              (p.ejemplo ? '<span class="shop-card__soon">' + escapeHtml(t.comingSoon) + '</span>' : '') +
            '</div>' +
            '<div class="shop-card__info">' +
              '<h3 class="shop-card__name">' + escapeHtml(name) + '</h3>' +
              '<p class="shop-card__price' + (isConsult ? ' is-consult' : '') + '">' + escapeHtml(priceStr) + '</p>' +
              '<div class="shop-card__meta">' +
                (swatchesHtml ? '<div class="shop-card__swatches" aria-label="' + escapeHtml(t.specsColors) + '">' + swatchesHtml + '</div>' : '') +
                (p.personalizable ? '<span class="shop-card__custom">' + escapeHtml(t.withName) + '</span>' : '') +
              '</div>' +
            '</div>' +
          '</button>' +
        '</article>'
      );
    }).join('');

    productsGridEl.querySelectorAll('.shop-card__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastProductTrigger = btn;
        var cId = btn.getAttribute('data-cat-id');
        var pId = btn.getAttribute('data-prod-id');
        navigateToHash('#productos/' + encodeURIComponent(cId) + '/' + encodeURIComponent(pId));
      });
    });
  }

  // =========================================================================
  // 4. Ficha de producto (carrusel swipe + detalles + WhatsApp + compartir)
  // =========================================================================
  function goToSlide(index, total) {
    if (total <= 1) return;
    state.slideIndex = (index + total) % total;
    var track = prodBodyEl.querySelector('.carousel-track');
    if (track) {
      track.style.transform = 'translateX(-' + (state.slideIndex * 100) + '%)';
    }
    prodBodyEl.querySelectorAll('.carousel-dot').forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === state.slideIndex);
      dot.setAttribute('aria-current', i === state.slideIndex ? 'true' : 'false');
    });
    var counter = prodBodyEl.querySelector('.carousel-counter');
    if (counter) {
      counter.textContent = t.photoOf(state.slideIndex + 1, total);
    }
  }

  var customizerDataCache = null;
  var customizerDataPromise = null;
  var customizerPreloaded = false;

  var CUST_FIGURES = ['unicornio', 'castillo', 'dragon', 'osito', 'leon', 'balon', 'otra'];
  var CUST_VALID_PREVIEW_FIGURES = ['unicornio', 'castillo', 'dragon', 'osito', 'leon', 'balon'];
  var CUST_COLORS = [
    { id: 'rosa', hex: '#eeb0bb' },
    { id: 'azul', hex: '#a5c8e4' },
    { id: 'verde', hex: '#b0d9bb' },
    { id: 'blanco', hex: '#f7f5f2' }
  ];

  function loadCustomizerData() {
    if (customizerDataCache) return Promise.resolve(customizerDataCache);
    if (customizerDataPromise) return customizerDataPromise;
    var dataPath = (MEDIA.personalizador && MEDIA.personalizador.datos) || 'assets/personalizador/nombre-posicion.json';
    customizerDataPromise = fetch(assetUrl(dataPath))
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (json) {
        customizerDataCache = json;
        return json;
      });
    return customizerDataPromise;
  }

  function getCustomizerImage(color, figure) {
    var key = color + '-' + figure;
    var map = MEDIA.personalizador && MEDIA.personalizador.imagenes;
    var rel = (map && map[key]) || ('assets/personalizador/soporte-' + color + '-' + figure + '.webp');
    return assetUrl(rel);
  }

  function scheduleCustomizerPreload(excludeKey) {
    if (customizerPreloaded) return;
    customizerPreloaded = true;
    var run = function () {
      CUST_COLORS.forEach(function (c) {
        CUST_VALID_PREVIEW_FIGURES.forEach(function (f) {
          var k = c.id + '-' + f;
          if (k === excludeKey) return;
          var img = new Image();
          img.decoding = 'async';
          img.src = getCustomizerImage(c.id, f);
        });
      });
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      window.setTimeout(run, 1500);
    }
  }

  function countWorkingDaysFromTomorrow(dateStr) {
    if (!dateStr) return null;
    var parts = dateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    var target = new Date(parts[0], parts[1] - 1, parts[2]);
    var now = new Date();
    var cur = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    cur.setDate(cur.getDate() + 1);
    if (target < cur) return 0;
    var count = 0;
    while (cur <= target) {
      var day = cur.getDay();
      if (day !== 0 && day !== 6) count += 1;
      cur.setDate(cur.getDate() + 1);
    }
    return count;
  }

  function todayIso() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  // Visor de imagen ampliada: <dialog> nativo por encima de la ficha
  function openImageViewer(images, start, label) {
    var index = start;
    var many = images.length > 1;
    var dlg = document.createElement('dialog');
    dlg.className = 'img-viewer';
    dlg.setAttribute('aria-label', label);
    dlg.innerHTML =
      '<img class="img-viewer__img" alt="">' +
      '<button class="img-viewer__btn img-viewer__close" type="button" aria-label="' + escapeHtml(t.custClose) + '">×</button>' +
      (many
        ? '<button class="img-viewer__btn img-viewer__prev" type="button" aria-label="' + escapeHtml(t.custPrev) + '">‹</button>' +
          '<button class="img-viewer__btn img-viewer__next" type="button" aria-label="' + escapeHtml(t.custNext) + '">›</button>'
        : '');
    var img = dlg.querySelector('img');
    function show(i) {
      index = (i + images.length) % images.length;
      img.src = images[index];
      img.alt = label + ' — ' + (index + 1) + '/' + images.length;
    }
    dlg.querySelector('.img-viewer__close').addEventListener('click', function () { dlg.close(); });
    if (many) {
      dlg.querySelector('.img-viewer__prev').addEventListener('click', function () { show(index - 1); });
      dlg.querySelector('.img-viewer__next').addEventListener('click', function () { show(index + 1); });
    }
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    // Sin propagar: Escape y Tab no deben llegar a la ficha que queda debajo
    dlg.addEventListener('keydown', function (e) {
      e.stopPropagation();
      if (many && e.key === 'ArrowLeft') show(index - 1);
      if (many && e.key === 'ArrowRight') show(index + 1);
    });
    dlg.addEventListener('close', function () { dlg.remove(); });
    document.body.appendChild(dlg);
    show(start);
    dlg.showModal();
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return t.custDateNone;
    var parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  function updateCustomizerUrl(nombre, figura, color) {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams(window.location.search);
    if (nombre) params.set('nombre', nombre);
    else params.delete('nombre');
    params.set('figura', figura);
    params.set('color', color);
    var qs = params.toString();
    var next = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
    window.history.replaceState(null, '', next);
  }

  function clearCustomizerUrlParams() {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams(window.location.search);
    if (!params.has('nombre') && !params.has('figura') && !params.has('color') && !params.has('letra')) return;
    ['nombre', 'figura', 'color', 'letra', 'tam', 'nube'].forEach(function (k) { params.delete(k); });
    var qs = params.toString();
    var next = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
    window.history.replaceState(null, '', next);
  }

  function mountSvgSafely(container, svgMarkup) {
    while (container.firstChild) container.removeChild(container.firstChild);
    if (!svgMarkup) return;
    var parsed = new DOMParser().parseFromString(svgMarkup, 'image/svg+xml');
    var svgNode = parsed.documentElement;
    if (svgNode && svgNode.nodeName.toLowerCase() === 'svg') {
      container.appendChild(document.importNode(svgNode, true));
    }
  }

  function openCakeStandCustomizer(prod) {
    var name = tr(prod.nombre);
    var desc = tr(prod.descripcion);
    var basePrice = formatBasePrice(prod.precio);
    var waNumber = (window.NIDOZ_CONFIG && window.NIDOZ_CONFIG.WHATSAPP_NUMBER) || '34600000000';
    var longNameWaHref = 'https://wa.me/' + encodeURIComponent(waNumber) + '?text=' + encodeURIComponent(t.custLongNameWa);

    // Leer y validar parámetros de la URL (?nombre=...&figura=...&color=...)
    var urlParams = new URLSearchParams(window.location.search);
    var rawColor = (urlParams.get('color') || '').toLowerCase();
    var initColor = CUST_COLORS.some(function (c) { return c.id === rawColor; }) ? rawColor : 'rosa';

    var rawFigure = (urlParams.get('figura') || '').toLowerCase();
    var initFigure = CUST_FIGURES.indexOf(rawFigure) !== -1 ? rawFigure : 'unicornio';

    var initName = urlParams.has('nombre') ? String(urlParams.get('nombre') || '').slice(0, 10) : 'Zoe';

    var cState = {
      nombre: initName,
      figura: initFigure,
      lastPreviewFigure: CUST_VALID_PREVIEW_FIGURES.indexOf(initFigure) !== -1 ? initFigure : 'unicornio',
      otraFigura: '',
      color: initColor,
      fecha: ''
    };

    var figureRadiosHtml = CUST_FIGURES.map(function (f) {
      return (
        '<label class="cust-radio">' +
          '<input type="radio" name="cust-figura" value="' + escapeHtml(f) + '"' + (cState.figura === f ? ' checked' : '') + '>' +
          '<span>' + escapeHtml(t.custFigures[f]) + '</span>' +
        '</label>'
      );
    }).join('');

    var colorRadiosHtml = CUST_COLORS.map(function (c) {
      return (
        '<label class="cust-radio cust-radio--color">' +
          '<input type="radio" name="cust-color" value="' + escapeHtml(c.id) + '"' + (cState.color === c.id ? ' checked' : '') + '>' +
          '<span class="cust-swatch" style="background-color:' + escapeHtml(c.hex) + ';" aria-hidden="true"></span>' +
          '<span>' + escapeHtml(t.custColors[c.id]) + '</span>' +
        '</label>'
      );
    }).join('');

    var moreViews = getProductImages(prod);
    var moreViewsHtml = moreViews.length
      ? '<div class="cust-views">' +
          '<p class="cust-views__title">' + escapeHtml(t.custMoreViews) + '</p>' +
          '<div class="cust-views__grid">' +
            moreViews.map(function (src, idx) {
              return '<button class="cust-views__btn" type="button" data-view="' + idx + '" aria-label="' + escapeHtml(t.custZoom + ' ' + (idx + 1)) + '">' +
                '<img src="' + escapeHtml(src) + '" alt="" width="400" height="500" loading="lazy"></button>';
            }).join('') +
          '</div>' +
          '<p class="cust-hint cust-views__note">' + escapeHtml(t.custViewsNote) + '</p>' +
        '</div>'
      : '';

    prodBodyEl.innerHTML =
      '<div class="customizer">' +
        '<div class="customizer__preview-col">' +
          '<div class="customizer__stage">' +
            '<img class="customizer__img" id="cust-img" src="' + escapeHtml(getCustomizerImage(cState.color, cState.lastPreviewFigure)) + '" alt="" width="1000" height="1250">' +
            '<div class="customizer__svg" id="cust-svg-layer"></div>' +
          '</div>' +
          '<p class="customizer__disclaimer">' + escapeHtml(t.custPreviewNote) + '</p>' +
        '</div>' +
        '<form class="customizer__form" id="cust-form" novalidate>' +
          '<div class="customizer__head">' +
            '<h2 class="product-detail__title" id="prod-modal-title">' + escapeHtml(name) + '</h2>' +
            '<p class="product-detail__price" id="cust-price"></p>' +
            '<p class="product-detail__desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
          '<div class="cust-field">' +
            '<div class="cust-field__top">' +
              '<label class="cust-label" for="cust-name">' + escapeHtml(t.custNameLabel) + ' <span aria-hidden="true">*</span></label>' +
              '<span class="cust-counter" id="cust-counter">0/10</span>' +
            '</div>' +
            '<input class="cust-input" type="text" id="cust-name" maxlength="10" required autocomplete="off" placeholder="' + escapeHtml(t.custNamePlaceholder) + '" aria-describedby="cust-name-error cust-long-name">' +
            '<p class="cust-error" id="cust-name-error" aria-live="polite"></p>' +
            '<p class="cust-hint" id="cust-long-name">' + escapeHtml(t.custLongNamePrompt) + ' <a href="' + escapeHtml(longNameWaHref) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t.custLongNameLink) + '</a></p>' +
          '</div>' +
          '<fieldset class="cust-fieldset">' +
            '<legend class="cust-label">' + escapeHtml(t.custFigureLegend) + '</legend>' +
            '<div class="cust-options">' + figureRadiosHtml + '</div>' +
            '<div class="cust-other-wrap" id="cust-other-wrap" hidden>' +
              '<label class="cust-label cust-label--sub" for="cust-other-figure">' + escapeHtml(t.custOtherFigureLabel) + '</label>' +
              '<input class="cust-input" type="text" id="cust-other-figure" maxlength="60" autocomplete="off" placeholder="' + escapeHtml(t.custOtherFigurePlaceholder) + '">' +
              '<p class="cust-note" id="cust-other-note">' + escapeHtml(t.custOtherFigureNote) + '</p>' +
            '</div>' +
          '</fieldset>' +
          '<fieldset class="cust-fieldset">' +
            '<legend class="cust-label">' + escapeHtml(t.custColorLegend) + '</legend>' +
            '<div class="cust-options">' + colorRadiosHtml + '</div>' +
          '</fieldset>' +
          '<div class="cust-field">' +
            '<label class="cust-label" for="cust-date">' + escapeHtml(t.custDateLabel) + '</label>' +
            '<input class="cust-input cust-input--date" type="date" id="cust-date" aria-describedby="cust-date-hint">' +
            '<p class="cust-hint" id="cust-date-hint">' + escapeHtml(t.readyInDays(prod.plazo_dias || 5) + '. ' + t.custDateHint) + '</p>' +
            '<p class="cust-warning" id="cust-date-warning" aria-live="polite"></p>' +
          '</div>' +
          '<div class="product-detail__actions">' +
            '<a class="btn btn--primary" id="cust-wa-btn" href="#" target="_blank" rel="noopener noreferrer">' +
              ICON_WHATSAPP +
              '<span>' + escapeHtml(t.orderWhatsApp) + '</span>' +
            '</a>' +
            '<button class="btn btn--secondary" type="button" id="btn-share-product">' +
              ICON_SHARE +
              '<span id="share-btn-label">' + escapeHtml(t.share) + '</span>' +
            '</button>' +
          '</div>' +
          moreViewsHtml +
        '</form>' +
      '</div>';

    var imgEl = document.getElementById('cust-img');
    var svgLayerEl = document.getElementById('cust-svg-layer');
    var nameInput = document.getElementById('cust-name');
    var counterEl = document.getElementById('cust-counter');
    var nameErrorEl = document.getElementById('cust-name-error');
    var otherWrapEl = document.getElementById('cust-other-wrap');
    var otherInputEl = document.getElementById('cust-other-figure');
    var dateInputEl = document.getElementById('cust-date');
    var dateWarningEl = document.getElementById('cust-date-warning');
    var priceEl = document.getElementById('cust-price');
    var waBtn = document.getElementById('cust-wa-btn');
    var formEl = document.getElementById('cust-form');

    // Insertar valor inicial del usuario de forma segura (nunca innerHTML)
    nameInput.value = cState.nombre;

    var customizerDatos = null;

    function getCurrentPriceLabel() {
      if (!basePrice) return t.priceOnRequest;
      return cState.figura === 'otra' ? t.priceFrom(basePrice) : basePrice;
    }

    function updateCustomizerUI() {
      var raw = nameInput.value;
      cState.nombre = raw;
      counterEl.textContent = raw.length + '/10';

      // Imagen y alt
      var previewSrc = getCustomizerImage(cState.color, cState.lastPreviewFigure);
      if (imgEl.getAttribute('src') !== previewSrc) {
        imgEl.setAttribute('src', previewSrc);
      }
      imgEl.alt = name + ' — ' + t.custColors[cState.color] + ', ' + t.custFigures[cState.lastPreviewFigure];

      // Otra figura
      var isOther = cState.figura === 'otra';
      otherWrapEl.hidden = !isOther;

      // Precio
      var priceLabel = getCurrentPriceLabel();
      priceEl.textContent = priceLabel;

      // SVG y validación de caracteres con capaNombre
      var limpioName = '';
      if (customizerDatos && typeof window.capaNombre === 'function') {
        var result = window.capaNombre(customizerDatos, raw, cState.color);
        limpioName = result.limpio;
        mountSvgSafely(svgLayerEl, result.svg);

        var normalizedUpper = raw.normalize('NFC').toLocaleUpperCase('es').trim();
        var unsupported = [];
        Array.from(normalizedUpper).forEach(function (ch) {
          if (ch !== ' ' && !customizerDatos.letras.glifos[ch] && unsupported.indexOf(ch) === -1) {
            unsupported.push(ch);
          }
        });

        if (unsupported.length > 0 && result.limpio !== normalizedUpper) {
          nameErrorEl.textContent = t.custInvalidChars(unsupported.join(' '));
        } else {
          nameErrorEl.textContent = '';
        }
      } else {
        limpioName = raw.trim().toLocaleUpperCase('es');
      }

      // Fecha cumpleaños (días laborables lunes a viernes desde mañana)
      var workingDays = countWorkingDaysFromTomorrow(cState.fecha);
      var requiredDays = (prod.plazo_dias || 5) + 2;
      if (cState.fecha && cState.fecha < todayIso()) {
        dateWarningEl.textContent = t.custDatePast;
      } else if (workingDays !== null && workingDays < requiredDays) {
        dateWarningEl.textContent = t.custDateTight;
      } else {
        dateWarningEl.textContent = '';
      }

      // Actualizar URL compartible
      updateCustomizerUrl(raw.trim(), cState.figura, cState.color);

      // Enlace WhatsApp
      var figuraText = isOther
        ? (cState.otraFigura.trim() ? t.custFigures.otra + ' (' + cState.otraFigura.trim() + ')' : t.custFigures.otra)
        : t.custFigures[cState.figura];
      var colorText = t.custColors[cState.color];
      var fechaText = formatDisplayDate(cState.fecha);
      var nombreParaMsg = limpioName || raw.trim() || '…';
      var msg = t.custWaMessage(nombreParaMsg, figuraText, colorText, fechaText, priceLabel, window.location.href);
      waBtn.setAttribute('href', 'https://wa.me/' + encodeURIComponent(waNumber) + '?text=' + encodeURIComponent(msg));
    }

    formEl.addEventListener('submit', function (e) { e.preventDefault(); });

    dateInputEl.min = todayIso();

    formEl.querySelectorAll('[data-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openImageViewer(moreViews, Number(btn.getAttribute('data-view')), name);
      });
    });

    nameInput.addEventListener('input', updateCustomizerUI);
    otherInputEl.addEventListener('input', function () {
      cState.otraFigura = otherInputEl.value;
      updateCustomizerUI();
    });
    dateInputEl.addEventListener('change', function () {
      cState.fecha = dateInputEl.value;
      updateCustomizerUI();
    });

    formEl.querySelectorAll('input[name="cust-figura"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        cState.figura = radio.value;
        if (CUST_VALID_PREVIEW_FIGURES.indexOf(radio.value) !== -1) {
          cState.lastPreviewFigure = radio.value;
        }
        updateCustomizerUI();
        if (radio.value === 'otra') {
          otherInputEl.focus();
        }
      });
    });

    formEl.querySelectorAll('input[name="cust-color"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        cState.color = radio.value;
        updateCustomizerUI();
      });
    });

    waBtn.addEventListener('click', function (e) {
      var usable = customizerDatos && typeof window.capaNombre === 'function'
        ? window.capaNombre(customizerDatos, nameInput.value, cState.color).limpio
        : nameInput.value.trim();
      if (!usable) {
        e.preventDefault();
        nameErrorEl.textContent = t.custNameRequired;
        nameInput.focus();
      }
    });

    // Compartir
    var shareBtn = document.getElementById('btn-share-product');
    var shareLabel = document.getElementById('share-btn-label');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var urlToShare = window.location.href;
        if (navigator.share) {
          navigator.share({
            title: name + ' — Nido’z 3D',
            text: tr(prod.descripcion_corta),
            url: urlToShare
          }).catch(function () {});
          return;
        }
        var showCopied = function () {
          if (!shareLabel) return;
          shareLabel.textContent = t.linkCopied;
          window.setTimeout(function () {
            shareLabel.textContent = t.share;
          }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlToShare).then(showCopied).catch(showCopied);
        } else {
          var tmp = document.createElement('input');
          tmp.value = urlToShare;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (err) {}
          document.body.removeChild(tmp);
          showCopied();
        }
      });
    }

    prodDialog.classList.add('modal-dialog--customizer');
    prodBackdrop.hidden = false;
    prodBodyEl.scrollTop = 0;
    document.body.classList.add('modal-open');
    updateCustomizerUI();
    prodDialog.focus();

    loadCustomizerData().then(function (datos) {
      customizerDatos = datos;
      updateCustomizerUI();
      scheduleCustomizerPreload(cState.color + '-' + cState.lastPreviewFigure);
    }).catch(function () {});

    return true;
  }

  // ---- Nube con nombre: galería inicial + simulador 3D bajo demanda ----
  var nubeCat = null, nubeLib = null, nubeVista = null, nube3d = null;
  var NUBE_GROSOR = { 150: 10, 200: 12, 250: 14 };
  function cierraNubeVista() { if (nubeVista) { try { nubeVista.destruye(); } catch (e) {} nubeVista = null; } }
  function loadScriptOnce(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function loadNubeCatalogo() {
    if (nubeCat) return nubeCat;
    var base = assetUrl('assets/nube/');
    nubeCat = loadScriptOnce(base + 'catalogo-nube.js').then(function () {
      var css = window.NUBE.fuentes.map(function (f) { return '@font-face{font-family:"nube-' + f + '";src:url(' + base + 'fonts/' + f + '.ttf);font-display:swap}'; }).join('');
      var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
      return base;
    });
    nubeCat.catch(function () { nubeCat = null; });
    return nubeCat;
  }
  var nubeFontBufs = {};
  function prefetchNubeFont(base, id) {
    if (!id) return Promise.resolve(null);
    if (nubeFontBufs[id]) return nubeFontBufs[id];
    nubeFontBufs[id] = fetch(base + 'fonts/' + id + '.ttf').then(function (r) { return r.arrayBuffer(); });
    nubeFontBufs[id].catch(function () { delete nubeFontBufs[id]; });
    return nubeFontBufs[id];
  }
  function loadNubeLib(fuenteInicial) {
    var base = assetUrl('assets/nube/');
    if (fuenteInicial) prefetchNubeFont(base, fuenteInicial);
    if (nubeLib) return nubeLib;
    var pManifold = import(new URL(base + 'manifold.js', document.baseURI).href)
      .then(function (m) { return m.default(); })
      .then(function (M) { M.setup(); return M; });
    if (!nube3d) {
      nube3d = import(new URL(base + 'nube-3d.js', document.baseURI).href);
      nube3d.catch(function () { nube3d = null; });
    }
    nubeLib = Promise.all([
      loadNubeCatalogo(),
      loadScriptOnce(base + 'opentype.min.js'),
      loadScriptOnce(base + 'nube-geo.js'),
      pManifold
    ]).then(function (res) {
      return { M: res[3], base: base, fonts: {} };
    });
    nubeLib.catch(function () { nubeLib = null; });
    return nubeLib;
  }
  function nubeFont(lib, id) {
    if (lib.fonts[id]) return Promise.resolve(lib.fonts[id]);
    return prefetchNubeFont(lib.base, id).then(function (b) { lib.fonts[id] = window.opentype.parse(b); return lib.fonts[id]; });
  }

  function renderCarouselHtml(images, name, isExample) {
    var slidesHtml = images.map(function (imgUrl, idx) {
      return (
        '<div class="carousel-slide">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(name + ' — ' + t.photoOf(idx + 1, images.length)) + '" width="800" height="1000" loading="lazy">' +
        '</div>'
      );
    }).join('');

    var carouselControls = images.length > 1
      ? '<button class="carousel-nav carousel-nav--prev" type="button" aria-label="' + escapeHtml(t.prevPhoto) + '">‹</button>' +
        '<button class="carousel-nav carousel-nav--next" type="button" aria-label="' + escapeHtml(t.nextPhoto) + '">›</button>' +
        '<div class="carousel-dots">' +
          images.map(function (_, idx) {
            return '<button class="carousel-dot' + (idx === 0 ? ' is-active' : '') + '" type="button" data-slide="' + idx + '" aria-label="' + escapeHtml(t.photoOf(idx + 1, images.length)) + '" aria-current="' + (idx === 0 ? 'true' : 'false') + '"></button>';
          }).join('') +
        '</div>' +
        '<span class="carousel-counter" aria-live="polite">' + escapeHtml(t.photoOf(1, images.length)) + '</span>'
      : '';

    return (
      '<div class="product-detail__gallery">' +
        '<div class="carousel" id="product-carousel">' +
          (isExample ? '<span class="shop-card__soon">' + escapeHtml(t.comingSoon) + '</span>' : '') +
          '<div class="carousel-viewport">' +
            '<div class="carousel-track">' + slidesHtml + '</div>' +
          '</div>' +
          carouselControls +
        '</div>' +
      '</div>'
    );
  }

  function bindCarouselEvents(images) {
    if (images.length <= 1) return;
    var prevBtn = prodBodyEl.querySelector('.carousel-nav--prev');
    var nextBtn = prodBodyEl.querySelector('.carousel-nav--next');
    if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(state.slideIndex - 1, images.length); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(state.slideIndex + 1, images.length); });

    prodBodyEl.querySelectorAll('.carousel-dot').forEach(function (dot) {
      dot.addEventListener('click', function () {
        goToSlide(Number(dot.getAttribute('data-slide')), images.length);
      });
    });

    var viewport = prodBodyEl.querySelector('.carousel-viewport');
    if (viewport) {
      var touchStartX = 0;
      var touchStartY = 0;
      viewport.addEventListener('touchstart', function (e) {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      viewport.addEventListener('touchend', function (e) {
        if (!e.changedTouches || e.changedTouches.length !== 1) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          goToSlide(state.slideIndex + (dx < 0 ? 1 : -1), images.length);
        }
      }, { passive: true });
    }
  }

  function openNubeCustomizer(prod) {
    var AUTO_PASAR_A_3D = true;

    cierraNubeVista();
    var name = tr(prod.nombre);
    var desc = tr(prod.descripcion);
    var images = getProductImages(prod);
    var waNumber = (window.NIDOZ_CONFIG && window.NIDOZ_CONFIG.WHATSAPP_NUMBER) || '34600000000';
    var urlParams = new URLSearchParams(window.location.search);
    var tieneParams = urlParams.has('nombre') || urlParams.has('letra') || urlParams.has('tam') || urlParams.has('nube') || urlParams.has('color');
    var precios = prod.precios || {};
    var nState = {
      nombre: urlParams.has('nombre') ? String(urlParams.get('nombre') || '').slice(0, 10) : 'Martina',
      fuente: urlParams.get('letra') || 'pacifico',
      tam: Number(urlParams.get('tam')) || 200,
      marco: urlParams.get('nube') || 'madera',
      color: urlParams.get('color') || 'beige',
      fecha: ''
    };

    prodBodyEl.innerHTML =
      '<div class="customizer">' +
        '<div class="customizer__preview-col">' +
          '<div class="nube-gallery-wrap" id="nube-gallery-wrap"' + (tieneParams ? ' hidden' : '') + '>' +
            renderCarouselHtml(images, name, prod.ejemplo) +
          '</div>' +
          '<div class="nube-3d-wrap" id="nube-3d-wrap"' + (tieneParams ? '' : ' hidden') + '>' +
            '<div class="customizer__stage nube-stage" id="nube-stage"><p class="nube-wait">…</p></div>' +
            '<p class="nube-medida" id="nube-medida"></p>' +
            '<p class="customizer__disclaimer" id="nube-note"></p>' +
          '</div>' +
          '<div class="nube-mode-bar">' +
            '<button class="btn btn--primary btn--sm nube-toggle-btn" type="button" id="nube-toggle-3d" hidden></button>' +
          '</div>' +
        '</div>' +
        '<form class="customizer__form" id="cust-form" novalidate>' +
          '<div class="customizer__head">' +
            '<h2 class="product-detail__title" id="prod-modal-title">' + escapeHtml(name) + '</h2>' +
            '<p class="product-detail__price" id="cust-price"></p>' +
            '<p class="product-detail__desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
          '<div class="cust-field">' +
            '<div class="cust-field__top">' +
              '<label class="cust-label" for="cust-name">' + escapeHtml(t.custNameLabel) + ' <span aria-hidden="true">*</span></label>' +
              '<span class="cust-counter" id="cust-counter">0/10</span>' +
            '</div>' +
            '<input class="cust-input" type="text" id="cust-name" maxlength="10" required autocomplete="off" placeholder="' + escapeHtml(t.custNamePlaceholder) + '" aria-describedby="cust-name-error">' +
            '<p class="cust-error" id="cust-name-error" aria-live="polite"></p>' +
          '</div>' +
          '<fieldset class="cust-fieldset"><legend class="cust-label" id="nube-l-fuente"></legend><div class="cust-options nube-fuentes" id="nube-fuentes"></div></fieldset>' +
          '<fieldset class="cust-fieldset"><legend class="cust-label" id="nube-l-tam"></legend><div class="cust-options" id="nube-tams"></div></fieldset>' +
          '<fieldset class="cust-fieldset"><legend class="cust-label"><span id="nube-l-marco"></span>: <span class="nube-cname" id="nube-n-marco"></span></legend><div class="nube-sw" id="nube-marco"></div></fieldset>' +
          '<fieldset class="cust-fieldset"><legend class="cust-label"><span id="nube-l-color"></span>: <span class="nube-cname" id="nube-n-color"></span></legend><div class="nube-sw" id="nube-color"></div></fieldset>' +
          '<div class="cust-field">' +
            '<label class="cust-label" for="cust-date">' + escapeHtml(t.custDateLabel) + '</label>' +
            '<input class="cust-input cust-input--date" type="date" id="cust-date" aria-describedby="cust-date-hint">' +
            '<p class="cust-hint" id="cust-date-hint">' + escapeHtml(t.readyInDays(prod.plazo_dias || 5) + '. ' + t.custDateHint) + '</p>' +
            '<p class="cust-warning" id="cust-date-warning" aria-live="polite"></p>' +
          '</div>' +
          '<div class="product-detail__actions">' +
            '<a class="btn btn--primary" id="cust-wa-btn" href="#" target="_blank" rel="noopener noreferrer">' + ICON_WHATSAPP + '<span>' + escapeHtml(t.orderWhatsApp) + '</span></a>' +
            '<button class="btn btn--secondary" type="button" id="btn-share-product">' + ICON_SHARE + '<span id="share-btn-label">' + escapeHtml(t.share) + '</span></button>' +
          '</div>' +
        '</form>' +
      '</div>';

    bindCarouselEvents(images);

    var $ = function (id) { return document.getElementById(id); };
    var nameInput = $('cust-name'), stage = $('nube-stage'), waBtn = $('cust-wa-btn');
    var galleryWrap = $('nube-gallery-wrap'), wrap3d = $('nube-3d-wrap'), toggleBtn = $('nube-toggle-3d');
    nameInput.value = nState.nombre;
    var lib = null, NT = null, tmr = 0, ultimo = null, seq = 0, en3d = false, cargando3d = false;

    function cInfo(id) { return window.NUBE.colores.filter(function (c) { return c.id === id; })[0] || window.NUBE.colores[0]; }
    function cName(id) { var c = cInfo(id); return c[LANG] || c.es; }
    function priceLabel() { var p = precios[String(nState.tam)]; return p ? formatBasePrice(p) : t.priceOnRequest; }

    function actualizaToggleBtn() {
      if (!NT || !toggleBtn) return;
      toggleBtn.hidden = false;
      toggleBtn.textContent = en3d ? NT.verFotos : NT.ver3d;
      toggleBtn.className = 'btn btn--sm nube-toggle-btn ' + (en3d ? 'btn--secondary' : 'btn--primary');
    }

    function mostrarFotos() {
      en3d = false;
      cierraNubeVista();
      wrap3d.hidden = true;
      galleryWrap.hidden = false;
      actualizaToggleBtn();
    }

    function mostrar3D() {
      if (en3d) return;
      en3d = true;
      galleryWrap.hidden = true;
      wrap3d.hidden = false;
      actualizaToggleBtn();
      if (cargando3d) return;
      cargando3d = true;
      while (stage.firstChild) stage.removeChild(stage.firstChild);
      var waitP = document.createElement('p');
      waitP.className = 'nube-wait';
      waitP.textContent = (NT && NT.cargando) ? NT.cargando : '…';
      stage.appendChild(waitP);

      loadNubeLib(nState.fuente).then(function (L) {
        lib = L;
        return (nube3d || (nube3d = import(new URL(L.base + 'nube-3d.js', document.baseURI).href))).then(function (m3) {
          cargando3d = false;
          if (!en3d || !document.body.contains(stage)) return;
          while (stage.firstChild) stage.removeChild(stage.firstChild);
          try { nubeVista = m3.crearVista(stage); } catch (e) { nubeVista = null; }
          dibuja();
        }).catch(function () {
          cargando3d = false;
          nube3d = null;
          if (!en3d || !document.body.contains(stage)) return;
          dibuja();
        });
      }).catch(function () {
        cargando3d = false;
        if (document.body.contains(stage)) {
          while (stage.firstChild) stage.removeChild(stage.firstChild);
        }
      });
    }

    function pintaOpciones() {
      var N = window.NUBE, vis = escapeHtml(nState.nombre.trim() || 'Nombre');
      $('nube-fuentes').innerHTML = N.fuentes.map(function (f, i) {
        return '<label class="cust-radio nube-fu"><input type="radio" name="nube-fuente" value="' + f + '"' + (f === nState.fuente ? ' checked' : '') + '><span style="font-family:\'nube-' + f + '\'" aria-label="' + escapeHtml(NT.fuente + ' ' + (i + 1)) + '">' + vis + '</span></label>';
      }).join('');
      $('nube-tams').innerHTML = N.tamanos.map(function (w) {
        return '<label class="cust-radio"><input type="radio" name="nube-tam" value="' + w + '"' + (w === nState.tam ? ' checked' : '') + '><span>' + (w / 10) + ' cm</span></label>';
      }).join('');
      ['marco', 'color'].forEach(function (k) {
        $('nube-' + k).innerHTML = N.colores.map(function (c) {
          return '<label class="nube-dot" title="' + escapeHtml(c[LANG] || c.es) + '"><input type="radio" name="nube-' + k + '" value="' + c.id + '"' + (c.id === nState[k] ? ' checked' : '') + ' aria-label="' + escapeHtml(c[LANG] || c.es) + '"><span style="background:' + c.hex + '"></span></label>';
        }).join('');
      });
    }

    function escena(r) {
      // pared, balda y la nube de pie encima, a escala real respecto a la balda
      var b = r.marco.bounds(), w = b.max[0] - b.min[0], h = b.max[1] - b.min[1];
      var W = 400, H = 500, esc = 300 / 250, cx = W / 2, by = 360;
      var X = function (x) { return (cx + x * esc).toFixed(1); }, Y = function (y) { return (by - (y - b.min[1]) * esc).toFixed(1); };
      var d = function (cs) { return cs.toPolygons().map(function (c) { return 'M' + c.map(function (q) { return X(q[0]) + ',' + Y(q[1]); }).join('L') + 'Z'; }).join(''); };
      var cm = cInfo(nState.marco).hex, cn = cInfo(nState.color).hex;
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + escapeHtml(name + ' — ' + nState.nombre) + '">' +
        '<defs><linearGradient id="nw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6dc"/><stop offset="1" stop-color="#e4d8cb"/></linearGradient>' +
        '<filter id="ns" x="-10%" y="-10%" width="130%" height="130%"><feDropShadow dx="5" dy="4" stdDeviation="4" flood-color="#5a4636" flood-opacity=".28"/></filter></defs>' +
        '<rect width="' + W + '" height="' + H + '" fill="url(#nw)"/>' +
        '<rect x="0" y="' + by + '" width="' + W + '" height="16" fill="#c9a983"/><rect x="0" y="' + (by + 16) + '" width="' + W + '" height="6" fill="#a98763"/>' +
        '<rect x="0" y="' + (by + 22) + '" width="' + W + '" height="' + (H - by - 22) + '" fill="#d9ccbd"/>' +
        '<g filter="url(#ns)"><path fill-rule="evenodd" fill="' + cm + '" d="' + d(r.marco) + '"/><path fill-rule="evenodd" fill="' + cn + '" d="' + d(r.nombre) + '"/></g>' +
        '<text x="' + (W - 12) + '" y="' + (H - 14) + '" text-anchor="end" font-size="13" fill="#7a6a5c" font-family="system-ui,sans-serif">' + escapeHtml(NT.medida((w / 10).toFixed(1), (h / 10).toFixed(1))) + '</text>' +
        '</svg>';
    }

    function dibuja() {
      if (!en3d || !lib) return;
      var my = ++seq, nom = nState.nombre.trim();
      if (!nom) { ultimo = null; return; }
      nubeFont(lib, nState.fuente).then(function (font) {
        if (my !== seq || !en3d || !document.body.contains(stage)) return;
        var falta = [];
        Array.from(nom).forEach(function (ch) { if (ch !== ' ' && font.charToGlyph(ch).index === 0 && falta.indexOf(ch) === -1) falta.push(ch); });
        $('cust-name-error').textContent = falta.length ? NT.falta(falta.join(' ')) : '';
        try {
          ultimo = window.NubeGeo.build(lib.M, font, { nombre: nom, ancho: nState.tam });
          var ib = ultimo.info; $('nube-medida').textContent = NT.medida((ib.ancho / 10).toFixed(1), (ib.alto / 10).toFixed(1));
          if (nubeVista) nubeVista.actualiza(ultimo, cInfo(nState.marco).hex, cInfo(nState.color).hex, NUBE_GROSOR[nState.tam] || 12);
          else mountSvgSafely(stage, escena(ultimo));
        } catch (e) { }
      });
    }

    function actualiza() {
      nState.nombre = nameInput.value;
      $('cust-counter').textContent = nState.nombre.length + '/10';
      $('cust-price').textContent = priceLabel();
      if (NT) {
        $('nube-n-marco').textContent = cName(nState.marco);
        $('nube-n-color').textContent = cName(nState.color);
        var vis = nState.nombre.trim() || 'Nombre';
        document.querySelectorAll('#nube-fuentes .nube-fu span').forEach(function (sp) { sp.textContent = vis; });
      }
      // fecha
      var wd = countWorkingDaysFromTomorrow(nState.fecha), req = (prod.plazo_dias || 5) + 2, warn = $('cust-date-warning');
      warn.textContent = nState.fecha && nState.fecha < todayIso() ? t.custDatePast : (wd !== null && wd < req ? t.custDateTight : '');
      // URL compartible
      if (window.history && window.history.replaceState) {
        var ps = new URLSearchParams(window.location.search), nom = nState.nombre.trim();
        if (nom) ps.set('nombre', nom); else ps.delete('nombre');
        ps.set('letra', nState.fuente); ps.set('tam', nState.tam); ps.set('nube', nState.marco); ps.set('color', nState.color);
        window.history.replaceState(null, '', window.location.pathname + '?' + ps.toString() + window.location.hash);
      }
      if (NT) {
        var n = window.NUBE.fuentes.indexOf(nState.fuente) + 1;
        var msg = NT.wa(nState.nombre.trim() || '…', String(n), (nState.tam / 10) + ' cm', cName(nState.marco), cName(nState.color), formatDisplayDate(nState.fecha), priceLabel(), window.location.href);
        waBtn.setAttribute('href', 'https://wa.me/' + encodeURIComponent(waNumber) + '?text=' + encodeURIComponent(msg));
      }
      if (en3d) {
        clearTimeout(tmr);
        tmr = setTimeout(dibuja, 90);
      }
    }

    toggleBtn.addEventListener('click', function () {
      if (en3d) mostrarFotos();
      else mostrar3D();
    });

    $('cust-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $('cust-form').addEventListener('change', function (e) {
      var el = e.target;
      var cambioDiseno = false;
      if (el.name === 'nube-fuente') { nState.fuente = el.value; cambioDiseno = true; }
      else if (el.name === 'nube-tam') { nState.tam = Number(el.value); cambioDiseno = true; }
      else if (el.name === 'nube-marco') { nState.marco = el.value; cambioDiseno = true; }
      else if (el.name === 'nube-color') { nState.color = el.value; cambioDiseno = true; }
      else if (el.id === 'cust-date') nState.fecha = el.value;
      if (cambioDiseno && AUTO_PASAR_A_3D && !en3d) mostrar3D();
      actualiza();
    });
    nameInput.addEventListener('input', function () {
      if (AUTO_PASAR_A_3D && !en3d) mostrar3D();
      actualiza();
    });
    $('cust-date').min = todayIso();
    waBtn.addEventListener('click', function (e) {
      if (!nameInput.value.trim()) { e.preventDefault(); $('cust-name-error').textContent = t.custNameRequired; nameInput.focus(); }
    });
    var shareBtn = $('btn-share-product'), shareLabel = $('share-btn-label');
    shareBtn.addEventListener('click', function () {
      var u = window.location.href;
      if (navigator.share) { navigator.share({ title: name + ' — Nido’z 3D', text: tr(prod.descripcion_corta), url: u }).catch(function () {}); return; }
      var ok = function () { shareLabel.textContent = t.linkCopied; setTimeout(function () { shareLabel.textContent = t.share; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok).catch(ok); else ok();
    });

    prodDialog.classList.add('modal-dialog--customizer');
    prodBackdrop.hidden = false;
    prodBodyEl.scrollTop = 0;
    document.body.classList.add('modal-open');
    actualiza();
    prodDialog.focus();

    loadNubeCatalogo().then(function () {
      if (!document.body.contains(stage)) return;
      var N = window.NUBE; NT = N.textos[LANG] || N.textos.es;
      if (N.fuentes.indexOf(nState.fuente) === -1) nState.fuente = N.fuentes[0];
      if (N.tamanos.indexOf(nState.tam) === -1) nState.tam = 200;
      if (!N.colores.some(function (c) { return c.id === nState.marco; })) nState.marco = 'madera';
      if (!N.colores.some(function (c) { return c.id === nState.color; })) nState.color = 'beige';
      $('nube-l-fuente').textContent = NT.fuente; $('nube-l-tam').textContent = NT.tamano;
      $('nube-l-marco').textContent = NT.marco; $('nube-l-color').textContent = NT.nombre;
      $('nube-note').textContent = NT.exacta;
      pintaOpciones();
      actualizaToggleBtn();
      actualiza();
      if (tieneParams) {
        mostrar3D();
      } else {
        var ahorroDatos = navigator.connection && navigator.connection.saveData;
        if (!ahorroDatos) {
          var precarga = function () {
            if (document.body.contains(stage)) loadNubeLib(nState.fuente);
          };
          if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(precarga, { timeout: 1500 });
          else window.setTimeout(precarga, 900);
        }
      }
    }).catch(function () {});
    return true;
  }

  // ---------- Letra decorada con nombre y osito ----------
  var LETRA_T = {
    es: { color: 'Color de la letra', inicial: function (l) { return 'La letra grande es la inicial del nombre: ' + l + '. Las nubes, las estrellas y el nombre van en blanco.'; }, ver3d: 'Ver con tu nombre en 3D', verFotos: 'Ver fotos', cargando: 'Preparando la vista…', exacta: 'Vista exacta: la letra, el nombre y los adornos son los que se imprimen. El osito y el color real pueden variar un poco.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, noLetra: 'El nombre tiene que empezar por una letra.',
      wa: function (tipo, n, l, c, fecha, precio, url) { return '¡Hola! Quiero una letra decorada ' + l + ' con el nombre ' + n + ', letra en ' + c + '. Lo necesito para: ' + fecha + '. Precio en la web: ' + precio + '. ¿Me confirmas el diseño? ' + url; } },
    ca: { color: 'Color de la lletra', inicial: function (l) { return 'La lletra gran és la inicial del nom: ' + l + '. Els núvols, les estrelles i el nom van en blanc.'; }, ver3d: 'Veure amb el teu nom en 3D', verFotos: 'Veure fotos', cargando: 'Preparant la vista…', exacta: 'Vista exacta: la lletra, el nom i els adorns són els que s’imprimeixen. L’osset i el color real poden variar una mica.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, noLetra: 'El nom ha de començar per una lletra.',
      wa: function (tipo, n, l, c, fecha, precio, url) { return 'Hola! Vull una lletra decorada ' + l + ' amb el nom ' + n + ', lletra en ' + c + '. Ho necessito per a: ' + fecha + '. Preu al web: ' + precio + '. Em confirmes el disseny? ' + url; } },
    en: { color: 'Letter color', inicial: function (l) { return 'The big letter is the initial of the name: ' + l + '. Clouds, stars and the name are white.'; }, ver3d: 'See it with your name in 3D', verFotos: 'See photos', cargando: 'Preparing the preview…', exacta: 'Exact preview: the letter, name and decorations are what gets printed. The teddy bear and actual color may vary slightly.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, noLetra: 'The name must start with a letter.',
      wa: function (tipo, n, l, c, fecha, precio, url) { return 'Hi! I’d like a decorated letter ' + l + ' with the name ' + n + ', letter in ' + c + '. Needed by: ' + fecha + '. Website price: ' + precio + '. Could you confirm the design? ' + url; } },
    it: { color: 'Colore della lettera', inicial: function (l) { return 'La lettera grande è l’iniziale del nome: ' + l + '. Nuvole, stelle e nome sono bianchi.'; }, ver3d: 'Guardala con il tuo nome in 3D', verFotos: 'Vedi le foto', cargando: 'Preparo l’anteprima…', exacta: 'Anteprima esatta: lettera, nome e decorazioni sono quelli che si stampano. L’orsetto e il colore reale possono variare un po’.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, noLetra: 'Il nome deve iniziare con una lettera.',
      wa: function (tipo, n, l, c, fecha, precio, url) { return 'Ciao! Vorrei una lettera decorata ' + l + ' con il nome ' + n + ', lettera ' + c + '. Mi serve per: ' + fecha + '. Prezzo sul sito: ' + precio + '. Mi confermi il progetto? ' + url; } }
  };
  var letraLib = null, letra3d = null;
  function loadLetraLib() {
    if (letraLib) return letraLib;
    var base = assetUrl('assets/letra/'), nb = assetUrl('assets/nube/');
    var fuente = function (u) { return fetch(u).then(function (r) { return r.arrayBuffer(); }); };
    var pManifold = import(new URL(nb + 'manifold.js', document.baseURI).href)
      .then(function (m) { return m.default(); })
      .then(function (M) { M.setup(); return M; });
    if (!letra3d) { letra3d = import(new URL(base + 'letra-3d.js', document.baseURI).href); letra3d.catch(function () { letra3d = null; }); }
    letraLib = Promise.all([
      loadScriptOnce(nb + 'opentype.min.js'),
      loadScriptOnce(base + 'letra-geo.js'),
      pManifold, fuente(base + 'fredoka700.ttf'), fuente(nb + 'fonts/pacifico.ttf')
    ]).then(function (r) {
      return { M: r[2], base: base, fLetra: window.opentype.parse(r[3]), fNombre: window.opentype.parse(r[4]) };
    });
    letraLib.catch(function () { letraLib = null; });
    return letraLib;
  }
  function inicialDe(nom) {
    var c = Array.from(nom.trim())[0] || '';
    return c.toLocaleUpperCase() !== c.toLocaleLowerCase() ? c.toLocaleUpperCase() : '';
  }

  function openLetraCustomizer(prod) {
    var AUTO_PASAR_A_3D = true;
    cierraNubeVista();
    var name = tr(prod.nombre), desc = tr(prod.descripcion), images = getProductImages(prod);
    var waNumber = (window.NIDOZ_CONFIG && window.NIDOZ_CONFIG.WHATSAPP_NUMBER) || '34600000000';
    var urlParams = new URLSearchParams(window.location.search);
    var tieneParams = urlParams.has('nombre') || urlParams.has('color');
    var LT = LETRA_T[LANG] || LETRA_T.es;
    var lState = { nombre: urlParams.has('nombre') ? String(urlParams.get('nombre') || '').slice(0, 10) : 'Martina', color: urlParams.get('color') || 'lavanda', fecha: '' };

    prodBodyEl.innerHTML =
      '<div class="customizer">' +
        '<div class="customizer__preview-col">' +
          '<div class="nube-gallery-wrap" id="nube-gallery-wrap"' + (tieneParams ? ' hidden' : '') + '>' + renderCarouselHtml(images, name, prod.ejemplo) + '</div>' +
          '<div class="nube-3d-wrap" id="nube-3d-wrap"' + (tieneParams ? '' : ' hidden') + '>' +
            '<div class="customizer__stage nube-stage" id="nube-stage"><p class="nube-wait">…</p></div>' +
            '<p class="nube-medida" id="nube-medida"></p>' +
            '<p class="customizer__disclaimer">' + escapeHtml(LT.exacta) + '</p>' +
          '</div>' +
          '<div class="nube-mode-bar"><button class="btn btn--primary btn--sm nube-toggle-btn" type="button" id="nube-toggle-3d">' + escapeHtml(LT.ver3d) + '</button></div>' +
        '</div>' +
        '<form class="customizer__form" id="cust-form" novalidate>' +
          '<div class="customizer__head">' +
            '<h2 class="product-detail__title" id="prod-modal-title">' + escapeHtml(name) + '</h2>' +
            '<p class="product-detail__price" id="cust-price"></p>' +
            '<p class="product-detail__desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
          '<div class="cust-field">' +
            '<div class="cust-field__top">' +
              '<label class="cust-label" for="cust-name">' + escapeHtml(t.custNameLabel) + ' <span aria-hidden="true">*</span></label>' +
              '<span class="cust-counter" id="cust-counter">0/10</span>' +
            '</div>' +
            '<input class="cust-input" type="text" id="cust-name" maxlength="10" required autocomplete="off" placeholder="' + escapeHtml(t.custNamePlaceholder) + '" aria-describedby="cust-name-error letra-hint">' +
            '<p class="cust-hint" id="letra-hint"></p>' +
            '<p class="cust-error" id="cust-name-error" aria-live="polite"></p>' +
          '</div>' +
          '<fieldset class="cust-fieldset"><legend class="cust-label">' + escapeHtml(LT.color) + ': <span class="nube-cname" id="nube-n-color"></span></legend><div class="nube-sw" id="nube-color"></div></fieldset>' +
          '<div class="cust-field">' +
            '<label class="cust-label" for="cust-date">' + escapeHtml(t.custDateLabel) + '</label>' +
            '<input class="cust-input cust-input--date" type="date" id="cust-date" aria-describedby="cust-date-hint">' +
            '<p class="cust-hint" id="cust-date-hint">' + escapeHtml(t.readyInDays(prod.plazo_dias || 5) + '. ' + t.custDateHint) + '</p>' +
            '<p class="cust-warning" id="cust-date-warning" aria-live="polite"></p>' +
          '</div>' +
          '<div class="product-detail__actions">' +
            '<a class="btn btn--primary" id="cust-wa-btn" href="#" target="_blank" rel="noopener noreferrer">' + ICON_WHATSAPP + '<span>' + escapeHtml(t.orderWhatsApp) + '</span></a>' +
            '<button class="btn btn--secondary" type="button" id="btn-share-product">' + ICON_SHARE + '<span id="share-btn-label">' + escapeHtml(t.share) + '</span></button>' +
          '</div>' +
        '</form>' +
      '</div>';

    bindCarouselEvents(images);
    var $ = function (id) { return document.getElementById(id); };
    var nameInput = $('cust-name'), stage = $('nube-stage'), waBtn = $('cust-wa-btn');
    var galleryWrap = $('nube-gallery-wrap'), wrap3d = $('nube-3d-wrap'), toggleBtn = $('nube-toggle-3d');
    nameInput.value = lState.nombre;
    var lib = null, tmr = 0, en3d = false, cargando3d = false, ultimaClave = '';

    function colores() { return (window.NUBE && window.NUBE.colores) || []; }
    function cInfo(id) { var cs = colores(); return cs.filter(function (c) { return c.id === id; })[0] || cs[0] || { hex: '#ADB4E6', es: '' }; }
    function cName(id) { var c = cInfo(id); return c[LANG] || c.es; }
    function priceLabel() { return prod.precio ? formatBasePrice(prod.precio) : t.priceOnRequest; }
    function marcaBtn() { toggleBtn.textContent = en3d ? LT.verFotos : LT.ver3d; toggleBtn.className = 'btn btn--sm nube-toggle-btn ' + (en3d ? 'btn--secondary' : 'btn--primary'); }
    function espera(txt) { while (stage.firstChild) stage.removeChild(stage.firstChild); var p = document.createElement('p'); p.className = 'nube-wait'; p.textContent = txt; stage.appendChild(p); }

    function mostrarFotos() { en3d = false; cierraNubeVista(); ultimaClave = ''; wrap3d.hidden = true; galleryWrap.hidden = false; marcaBtn(); }
    function mostrar3D() {
      if (en3d) return;
      en3d = true; galleryWrap.hidden = true; wrap3d.hidden = false; marcaBtn();
      if (cargando3d) return;
      cargando3d = true; espera(LT.cargando);
      loadLetraLib().then(function (L) {
        lib = L;
        return letra3d.then(function (m3) {
          cargando3d = false;
          if (!en3d || !document.body.contains(stage)) return;
          espera(LT.cargando);
          try { nubeVista = m3.crearVista(stage, L.base); } catch (e) { nubeVista = null; }
          stage.querySelectorAll('.nube-wait').forEach(function (p) { p.remove(); });
          dibuja();
        });
      }).catch(function () { cargando3d = false; });
    }

    function dibuja() {
      if (!en3d || !lib || !nubeVista) return;
      var nom = lState.nombre.trim(), ini = inicialDe(nom);
      if (!nom || !ini) return;
      var clave = nom + '|' + lState.color;
      if (clave === ultimaClave) return;
      ultimaClave = clave;
      // la geometría tarda un par de segundos: se calcula fuera del evento de teclado
      setTimeout(function () {
        if (ultimaClave !== clave || !nubeVista) return;
        try {
          var r = window.LetraGeo.build(lib.M, lib.fLetra, lib.fNombre, { letra: ini, nombre: nom });
          if (ultimaClave !== clave || !nubeVista) return;
          var lb = r.letra.boundingBox();
          $('nube-medida').textContent = LT.medida(((lb.max[0] - lb.min[0]) / 10).toFixed(0), ((lb.max[1] - lb.min[1]) / 10).toFixed(0));
          nubeVista.actualiza(r, cInfo(lState.color).hex);
          ['letra', 'decoracion', 'nombre'].forEach(function (k) { if (r[k].delete) r[k].delete(); });
        } catch (e) { }
      }, 30);
    }

    function pintaColores() {
      $('nube-color').innerHTML = colores().map(function (c) {
        return '<label class="nube-dot" title="' + escapeHtml(c[LANG] || c.es) + '"><input type="radio" name="letra-color" value="' + c.id + '"' + (c.id === lState.color ? ' checked' : '') + ' aria-label="' + escapeHtml(c[LANG] || c.es) + '"><span style="background:' + c.hex + '"></span></label>';
      }).join('');
    }

    function actualiza() {
      lState.nombre = nameInput.value;
      var nom = lState.nombre.trim(), ini = inicialDe(nom);
      $('cust-counter').textContent = lState.nombre.length + '/10';
      $('cust-price').textContent = priceLabel();
      $('nube-n-color').textContent = cName(lState.color);
      $('letra-hint').textContent = ini ? LT.inicial(ini) : '';
      $('cust-name-error').textContent = nom && !ini ? LT.noLetra : '';
      var wd = countWorkingDaysFromTomorrow(lState.fecha), req = (prod.plazo_dias || 5) + 2, warn = $('cust-date-warning');
      warn.textContent = lState.fecha && lState.fecha < todayIso() ? t.custDatePast : (wd !== null && wd < req ? t.custDateTight : '');
      if (window.history && window.history.replaceState) {
        var ps = new URLSearchParams(window.location.search);
        if (nom) ps.set('nombre', nom); else ps.delete('nombre');
        ps.set('color', lState.color);
        window.history.replaceState(null, '', window.location.pathname + '?' + ps.toString() + window.location.hash);
      }
      var msg = LT.wa(nom || '…', ini || '…', cName(lState.color), formatDisplayDate(lState.fecha), priceLabel(), window.location.href);
      waBtn.setAttribute('href', 'https://wa.me/' + encodeURIComponent(waNumber) + '?text=' + encodeURIComponent(msg));
      if (en3d) { clearTimeout(tmr); tmr = setTimeout(dibuja, 450); }
    }

    toggleBtn.addEventListener('click', function () { if (en3d) mostrarFotos(); else mostrar3D(); });
    $('cust-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $('cust-form').addEventListener('change', function (e) {
      var el = e.target, cambio = false;
      if (el.name === 'letra-color') { lState.color = el.value; cambio = true; }
      else if (el.id === 'cust-date') lState.fecha = el.value;
      if (cambio && AUTO_PASAR_A_3D && !en3d) mostrar3D();
      actualiza();
    });
    nameInput.addEventListener('input', function () { if (AUTO_PASAR_A_3D && !en3d) mostrar3D(); actualiza(); });
    $('cust-date').min = todayIso();
    waBtn.addEventListener('click', function (e) {
      if (!inicialDe(nameInput.value)) { e.preventDefault(); $('cust-name-error').textContent = nameInput.value.trim() ? LT.noLetra : t.custNameRequired; nameInput.focus(); }
    });
    var shareBtn = $('btn-share-product'), shareLabel = $('share-btn-label');
    shareBtn.addEventListener('click', function () {
      var u = window.location.href;
      if (navigator.share) { navigator.share({ title: name + ' — Nido’z 3D', text: tr(prod.descripcion_corta), url: u }).catch(function () {}); return; }
      var ok = function () { shareLabel.textContent = t.linkCopied; setTimeout(function () { shareLabel.textContent = t.share; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok).catch(ok); else ok();
    });

    prodDialog.classList.add('modal-dialog--customizer');
    prodBackdrop.hidden = false;
    prodBodyEl.scrollTop = 0;
    document.body.classList.add('modal-open');
    actualiza();
    prodDialog.focus();

    loadNubeCatalogo().then(function () {
      if (!document.body.contains(stage)) return;
      if (!colores().some(function (c) { return c.id === lState.color; })) lState.color = 'lavanda';
      pintaColores(); actualiza();
      if (tieneParams) mostrar3D();
      else if (!(navigator.connection && navigator.connection.saveData)) {
        var precarga = function () { if (document.body.contains(stage)) loadLetraLib(); };
        if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(precarga, { timeout: 1500 }); else window.setTimeout(precarga, 900);
      }
    }).catch(function () {});
    return true;
  }

  // ---------- Letra floral (sin simulador: fotos + formulario) ----------
  var FLORAL_T = {
    es: { coment: 'Comentarios (opcional)', comentPh: 'Por ejemplo: otro color de fondo, una letra distinta a la inicial…', inicial: function (l) { return 'La letra grande es la inicial del nombre: ' + l + '.'; },
      wa: function (tipo, n, l, c, fecha, precio, url) { return '¡Hola! Quiero una ' + tipo + ' ' + l + ' con el nombre ' + n + '.' + (c ? ' Comentarios: ' + c + '.' : '') + ' Lo necesito para: ' + fecha + '. Precio en la web: ' + precio + '. ' + url; } },
    ca: { coment: 'Comentaris (opcional)', comentPh: 'Per exemple: un altre color de fons, una lletra diferent de la inicial…', inicial: function (l) { return 'La lletra gran és la inicial del nom: ' + l + '.'; },
      wa: function (tipo, n, l, c, fecha, precio, url) { return 'Hola! Vull una ' + tipo + ' ' + l + ' amb el nom ' + n + '.' + (c ? ' Comentaris: ' + c + '.' : '') + ' Ho necessito per a: ' + fecha + '. Preu al web: ' + precio + '. ' + url; } },
    en: { coment: 'Comments (optional)', comentPh: 'For example: another background color, a letter other than the initial…', inicial: function (l) { return 'The big letter is the initial of the name: ' + l + '.'; },
      wa: function (tipo, n, l, c, fecha, precio, url) { return 'Hi! I’d like a ' + tipo + ' ' + l + ' with the name ' + n + '.' + (c ? ' Comments: ' + c + '.' : '') + ' Needed by: ' + fecha + '. Website price: ' + precio + '. ' + url; } },
    it: { coment: 'Commenti (facoltativo)', comentPh: 'Per esempio: un altro colore di fondo, una lettera diversa dall’iniziale…', inicial: function (l) { return 'La lettera grande è l’iniziale del nome: ' + l + '.'; },
      wa: function (tipo, n, l, c, fecha, precio, url) { return 'Ciao! Vorrei una ' + tipo + ' ' + l + ' con il nome ' + n + '.' + (c ? ' Commenti: ' + c + '.' : '') + ' Mi serve per: ' + fecha + '. Prezzo sul sito: ' + precio + '. ' + url; } }
  };
  var FLORAL_T2 = {
    es: { ph: 'Por ejemplo: el color que prefieres, o cualquier detalle que quieras contarnos…', opc: 'Nombre (opcional)', plu: 'Nombres', pluPh: 'Ej. Ana ♥ Leo', pluReq: 'Escribe los nombres para continuar.', con1: ' con el nombre ', conN: ' con los nombres ',
      wa: function (tipo, n, c, fecha, precio, url, k) { return '¡Hola! Quiero ' + tipo + (n ? (k || ' ') + n : '') + '.' + (c ? ' Comentarios: ' + c + '.' : '') + ' Lo necesito para: ' + fecha + '. Precio en la web: ' + precio + '. ' + url; } },
    ca: { ph: 'Per exemple: el color que prefereixes, o qualsevol detall que ens vulguis explicar…', opc: 'Nom (opcional)', plu: 'Noms', pluPh: 'Ex. Anna ♥ Leo', pluReq: 'Escriu els noms per continuar.', con1: ' amb el nom ', conN: ' amb els noms ',
      wa: function (tipo, n, c, fecha, precio, url, k) { return 'Hola! Vull ' + tipo + (n ? (k || ' ') + n : '') + '.' + (c ? ' Comentaris: ' + c + '.' : '') + ' Ho necessito per a: ' + fecha + '. Preu al web: ' + precio + '. ' + url; } },
    en: { ph: 'For example: the colour you prefer, or any detail you would like to tell us…', opc: 'Name (optional)', plu: 'Names', pluPh: 'e.g. Ana ♥ Leo', pluReq: 'Please enter the names to continue.', con1: ' with the name ', conN: ' with the names ',
      wa: function (tipo, n, c, fecha, precio, url, k) { return 'Hi! I’d like ' + tipo + (n ? (k || ' ') + n : '') + '.' + (c ? ' Comments: ' + c + '.' : '') + ' Needed by: ' + fecha + '. Website price: ' + precio + '. ' + url; } },
    it: { ph: 'Per esempio: il colore che preferisci, o qualsiasi dettaglio che vuoi raccontarci…', opc: 'Nome (facoltativo)', plu: 'Nomi', pluPh: 'Es. Anna ♥ Leo', pluReq: 'Scrivi i nomi per continuare.', con1: ' con il nome ', conN: ' con i nomi ',
      wa: function (tipo, n, c, fecha, precio, url, k) { return 'Ciao! Vorrei ' + tipo + (n ? (k || ' ') + n : '') + '.' + (c ? ' Commenti: ' + c + '.' : '') + ' Mi serve per: ' + fecha + '. Prezzo sul sito: ' + precio + '. ' + url; } }
  };
  function openFloralCustomizer(prod) {
    cierraNubeVista();
    var name = tr(prod.nombre), desc = tr(prod.descripcion), images = getProductImages(prod);
    var waNumber = (window.NIDOZ_CONFIG && window.NIDOZ_CONFIG.WHATSAPP_NUMBER) || '34600000000';
    var FT = FLORAL_T[LANG] || FLORAL_T.es, FT2 = FLORAL_T2[LANG] || FLORAL_T2.es;
    var esLetra = prod.id.indexOf('letra-') === 0, sinNombre = !!prod.sin_nombre, modo = prod.nombre_modo || '', opcional = modo === 'opcional', plural = modo === 'plural', maxN = plural ? 24 : 12;
    var st = { nombre: '', coment: '', fecha: '' };
    prodBodyEl.innerHTML =
      '<div class="customizer">' +
        '<div class="customizer__preview-col">' + renderCarouselHtml(images, name, prod.ejemplo) + '</div>' +
        '<form class="customizer__form" id="cust-form" novalidate>' +
          '<div class="customizer__head">' +
            '<h2 class="product-detail__title" id="prod-modal-title">' + escapeHtml(name) + '</h2>' +
            '<p class="product-detail__price" id="cust-price"></p>' +
            '<p class="product-detail__desc">' + escapeHtml(desc) + '</p>' +
          '</div>' +
          '<div class="cust-field"' + (sinNombre ? ' hidden' : '') + '>' +
            '<div class="cust-field__top"><label class="cust-label" for="cust-name">' + escapeHtml(opcional ? FT2.opc : (plural ? FT2.plu : t.custNameLabel)) + (opcional ? '' : ' <span aria-hidden="true">*</span>') + '</label><span class="cust-counter" id="cust-counter">0/' + maxN + '</span></div>' +
            '<input class="cust-input" type="text" id="cust-name" maxlength="' + maxN + '"' + (sinNombre || opcional ? '' : ' required') + ' autocomplete="off" placeholder="' + escapeHtml(plural ? FT2.pluPh : t.custNamePlaceholder) + '" aria-describedby="cust-name-error floral-hint">' +
            '<p class="cust-hint" id="floral-hint"></p>' +
            '<p class="cust-error" id="cust-name-error" aria-live="polite"></p>' +
          '</div>' +
          '<div class="cust-field">' +
            '<label class="cust-label" for="cust-coment">' + escapeHtml(FT.coment) + '</label>' +
            '<textarea class="cust-input" id="cust-coment" rows="3" maxlength="300" placeholder="' + escapeHtml(esLetra ? FT.comentPh : FT2.ph) + '"></textarea>' +
          '</div>' +
          '<div class="cust-field">' +
            '<label class="cust-label" for="cust-date">' + escapeHtml(t.custDateLabel) + '</label>' +
            '<input class="cust-input cust-input--date" type="date" id="cust-date" aria-describedby="cust-date-hint">' +
            '<p class="cust-hint" id="cust-date-hint">' + escapeHtml(t.readyInDays(prod.plazo_dias || 5) + '. ' + t.custDateHint) + '</p>' +
            '<p class="cust-warning" id="cust-date-warning" aria-live="polite"></p>' +
          '</div>' +
          '<div class="product-detail__actions">' +
            '<a class="btn btn--primary" id="cust-wa-btn" href="#" target="_blank" rel="noopener noreferrer">' + ICON_WHATSAPP + '<span>' + escapeHtml(t.orderWhatsApp) + '</span></a>' +
            '<button class="btn btn--secondary" type="button" id="btn-share-product">' + ICON_SHARE + '<span id="share-btn-label">' + escapeHtml(t.share) + '</span></button>' +
          '</div>' +
        '</form>' +
      '</div>';
    bindCarouselEvents(images);
    var $ = function (id) { return document.getElementById(id); };
    var nameInput = $('cust-name'), waBtn = $('cust-wa-btn');
    function priceLabel() { return prod.precio ? formatBasePrice(prod.precio) : t.priceOnRequest; }
    function actualiza() {
      st.nombre = nameInput.value; st.coment = $('cust-coment').value.trim();
      var nom = st.nombre.trim(), ini = inicialDe(nom);
      $('cust-counter').textContent = st.nombre.length + '/' + maxN;
      $('cust-price').textContent = priceLabel();
      $('floral-hint').textContent = (ini && esLetra) ? FT.inicial(ini) : '';
      var wd = countWorkingDaysFromTomorrow(st.fecha), req = (prod.plazo_dias || 5) + 2, warn = $('cust-date-warning');
      warn.textContent = st.fecha && st.fecha < todayIso() ? t.custDatePast : (wd !== null && wd < req ? t.custDateTight : '');
      var tipo = (tr(prod.tipo_wa) || name).toLowerCase();
      var msg = esLetra ? FT.wa(tipo, nom || '…', ini || '…', st.coment, formatDisplayDate(st.fecha), priceLabel(), window.location.href)
        : FT2.wa(tipo, sinNombre ? '' : (opcional ? nom : (nom || '…')), st.coment, formatDisplayDate(st.fecha), priceLabel(), window.location.href, plural ? FT2.conN : FT2.con1);
      waBtn.setAttribute('href', 'https://wa.me/' + encodeURIComponent(waNumber) + '?text=' + encodeURIComponent(msg));
    }
    $('cust-form').addEventListener('submit', function (e) { e.preventDefault(); });
    $('cust-form').addEventListener('input', function (e) { if (e.target.id === 'cust-date') st.fecha = e.target.value; actualiza(); });
    $('cust-form').addEventListener('change', function (e) { if (e.target.id === 'cust-date') { st.fecha = e.target.value; actualiza(); } });
    $('cust-date').min = todayIso();
    waBtn.addEventListener('click', function (e) {
      if (!sinNombre && !opcional && !nameInput.value.trim()) { e.preventDefault(); $('cust-name-error').textContent = plural ? FT2.pluReq : t.custNameRequired; nameInput.focus(); }
      else $('cust-name-error').textContent = '';
    });
    var shareBtn = $('btn-share-product'), shareLabel = $('share-btn-label');
    shareBtn.addEventListener('click', function () {
      var u = window.location.href;
      if (navigator.share) { navigator.share({ title: name + ' — Nido’z 3D', text: tr(prod.descripcion_corta), url: u }).catch(function () {}); return; }
      var ok = function () { shareLabel.textContent = t.linkCopied; setTimeout(function () { shareLabel.textContent = t.share; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(ok).catch(ok); else ok();
    });
    prodDialog.classList.add('modal-dialog--customizer');
    prodBackdrop.hidden = false; prodBodyEl.scrollTop = 0;
    document.body.classList.add('modal-open');
    actualiza(); prodDialog.focus();
    return true;
  }

  function openProductModal(catId, prodId) {
    var prod = catalog.productos.find(function (p) {
      return p.id === prodId && (!catId || enCategoria(p, catId));
    });
    if (!prod) return false;

    state.productId = prod.id;
    state.slideIndex = 0;

    if (prod.id === 'soporte-tarta-nombre') {
      return openCakeStandCustomizer(prod);
    }
    if (prod.id === 'nube-nombre') {
      return openNubeCustomizer(prod);
    }
    if (prod.id === 'letra-decorada') {
      return openLetraCustomizer(prod);
    }
    if (prod.id === 'letra-floral' || prod.id === 'letra-unicornio' || prod.id === 'letra-futbol' || prod.id === 'letra-ratan' || prod.id === 'letra-corazones' || prod.id === 'letra-nube' || prod.id === 'placa-puerta' || prod.id === 'corazones-iniciales' || prod.id === 'corazon-acanalado' || prod.id === 'set-jarron' || prod.id === 'jarron-decorativo' || prod.id === 'soporte-castillo' || prod.id === 'soporte-ondulado' || prod.id === 'llavero-nombre' || prod.id === 'marcapaginas-nombre' || prod.id === 'colgante-mochila' || prod.id === 'jarron-origami' || prod.id === 'jarron-ondulado' || prod.id === 'jarron-cilindro' || prod.id === 'jarron-espiral' || prod.id === 'cubremaceta-nombre') {
      return openFloralCustomizer(prod);
    }

    prodDialog.classList.remove('modal-dialog--customizer');

    var name = tr(prod.nombre);
    var desc = tr(prod.descripcion);
    var priceStr = formatCardPrice(prod.precio, prod);
    var isConsult = prod.precio === null || typeof prod.precio === 'undefined';
    var images = getProductImages(prod);

    var measuresText = prod.medidas
      ? prod.medidas.ancho + ' × ' + prod.medidas.alto + ' × ' + prod.medidas.fondo + ' mm'
      : '';

    var colorsHtml = (prod.colores || []).map(function (c) {
      return (
        '<span class="color-chip">' +
          '<span class="color-chip__dot" style="background-color:' + escapeHtml(colorHex(c)) + ';" aria-hidden="true"></span>' +
          escapeHtml(colorLabel(c)) +
        '</span>'
      );
    }).join('');

    var waNumber = (window.NIDOZ_CONFIG && window.NIDOZ_CONFIG.WHATSAPP_NUMBER) || '34600000000';
    var shareUrl = window.location.href;
    var waHref = 'https://wa.me/' + encodeURIComponent(waNumber) + '?text=' + encodeURIComponent(t.waMessage(name, shareUrl));

    prodBodyEl.innerHTML =
      '<div class="product-detail">' +
        renderCarouselHtml(images, name, prod.ejemplo) +
        '<div class="product-detail__info">' +
          '<h2 class="product-detail__title" id="prod-modal-title">' + escapeHtml(name) + '</h2>' +
          '<p class="product-detail__price' + (isConsult ? ' is-consult' : '') + '">' + escapeHtml(priceStr) + '</p>' +
          '<p class="product-detail__desc">' + escapeHtml(desc) + '</p>' +
          '<dl class="product-specs">' +
            (measuresText ? '<div><dt>' + escapeHtml(t.specsMeasures) + '</dt><dd>' + escapeHtml(measuresText) + '</dd></div>' : '') +
            (colorsHtml ? '<div><dt>' + escapeHtml(t.specsColors) + '</dt><dd class="color-chips">' + colorsHtml + '</dd></div>' : '') +
            '<div><dt>' + escapeHtml(t.specsCustomizable) + '</dt><dd>' + escapeHtml(prod.personalizable ? t.customizableYes : t.customizableNo) + '</dd></div>' +
            ((prod.compatible && prod.compatible.length) ? '<div><dt>' + escapeHtml(t.specsCompatible) + '</dt><dd>' + escapeHtml(prod.compatible.join(', ')) + '</dd></div>' : '') +
            (prod.plazo_dias ? '<div><dt>' + escapeHtml(t.specsLeadTime) + '</dt><dd>' + escapeHtml(t.readyInDays(prod.plazo_dias)) + '</dd></div>' : '') +
          '</dl>' +
          '<div class="product-detail__actions">' +
            '<a class="btn btn--primary" href="' + escapeHtml(waHref) + '" target="_blank" rel="noopener noreferrer">' +
              ICON_WHATSAPP +
              '<span>' + escapeHtml(t.orderWhatsApp) + '</span>' +
            '</a>' +
            '<button class="btn btn--secondary" type="button" id="btn-share-product">' +
              ICON_SHARE +
              '<span id="share-btn-label">' + escapeHtml(t.share) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    bindCarouselEvents(images);

    var shareBtn = document.getElementById('btn-share-product');
    var shareLabel = document.getElementById('share-btn-label');
    if (shareBtn) {
      shareBtn.addEventListener('click', function () {
        var urlToShare = window.location.href;
        if (navigator.share) {
          navigator.share({
            title: name + ' — Nido’z 3D',
            text: tr(prod.descripcion_corta),
            url: urlToShare
          }).catch(function () {});
          return;
        }
        var showCopied = function () {
          if (!shareLabel) return;
          shareLabel.textContent = t.linkCopied;
          window.setTimeout(function () {
            shareLabel.textContent = t.share;
          }, 2200);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(urlToShare).then(showCopied).catch(showCopied);
        } else {
          var tmp = document.createElement('input');
          tmp.value = urlToShare;
          document.body.appendChild(tmp);
          tmp.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(tmp);
          showCopied();
        }
      });
    }

    prodBackdrop.hidden = false;
    prodBodyEl.scrollTop = 0;
    document.body.classList.add('modal-open');
    prodDialog.focus();
    return true;
  }

  function closeProductModal() {
    if (prodBackdrop.hidden) return;
    cierraNubeVista();
    prodBackdrop.hidden = true;
    prodDialog.classList.remove('modal-dialog--customizer');
    state.productId = null;
    clearCustomizerUrlParams();
    document.body.classList.remove('modal-open');
    if (lastProductTrigger && document.body.contains(lastProductTrigger)) {
      lastProductTrigger.focus();
    }
  }

  // =========================================================================
  // 5. Navegación por hash (#productos/<cat> y #productos/<cat>/<prod>)
  // =========================================================================
  function navigateToHash(newHash) {
    if (window.location.hash === newHash) {
      syncFromHash();
      return;
    }
    state.navDepth += 1;
    window.location.hash = newHash;
  }

  function requestCloseProduct() {
    if (state.navDepth > 0) {
      state.navDepth -= 1;
      window.history.back();
    } else {
      var target = state.categoryId ? '#productos/' + encodeURIComponent(state.categoryId) : '#productos';
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', target);
        syncFromHash();
      } else {
        window.location.hash = target;
      }
    }
  }

  function syncFromHash() {
    var raw = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));

    if (raw === 'galeria' || raw === 'gallery' || raw === 'galleria') {
      closeProductModal();
      var sec = document.getElementById('productos');
      if (sec) sec.scrollIntoView();
      return;
    }

    if (raw.indexOf('productos/') === 0) {
      var parts = raw.split('/').filter(Boolean);
      var catId = parts[1] || '';
      if (catId === 'cumpleanos') catId = 'celebraciones';
      var prodId = parts[2] || '';

      var validCat = catalog.categorias.some(function (c) { return c.id === catId; });
      if (validCat && state.categoryId !== catId) {
        state.categoryId = catId;
        state.filters = { color: '', personalizable: '', compatible: '', precio: '', ocasion: '' };
        renderCategories();
        renderToolbar();
        renderProducts();
      }

      if (catId && prodId) {
        if (!openProductModal(catId, prodId)) {
          closeProductModal();
        }
        return;
      }

      closeProductModal();
      if (validCat && toolbarEl) {
        toolbarEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    closeProductModal();
  }

  prodCloseBtn.addEventListener('click', requestCloseProduct);
  prodBackBtn.addEventListener('click', requestCloseProduct);
  prodBackdrop.addEventListener('click', function (e) {
    if (e.target === prodBackdrop) requestCloseProduct();
  });

  window.addEventListener('hashchange', syncFromHash);

  // =========================================================================
  // 6. Carga inicial de /data/productos.json
  // =========================================================================
  fetch(assetUrl('data/productos.json'))
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(function (data) {
      catalog.categorias = Array.isArray(data.categorias) ? data.categorias : [];
      catalog.productos = Array.isArray(data.productos) ? data.productos : [];
      renderCategories();
      renderToolbar();
      renderProducts();
      syncFromHash();
    })
    .catch(function () {
      productsGridEl.innerHTML = '<p class="catalog-error">' + escapeHtml(t.loadError) + '</p>';
    });
})();
