/* ==========================================================================
   Catálogo interactivo de Nido'z 3D (sin frameworks ni dependencias)
   - Carga /data/productos.json
   - Rejilla de categorías -> Ventana de categoría (filtros + orden) -> Ficha de producto (carrusel + WhatsApp + compartir)
   - Hash routing: #productos/<categoria> y #productos/<categoria>/<producto>
   - Accesible: focus trap, restauración de foco, aria-modal, teclado y swipe
   ========================================================================== */
(function () {
  'use strict';

  var gridEl = document.getElementById('productos-grid');
  if (!gridEl) return;

  var LANG = (document.documentElement.lang || 'es').slice(0, 2).toLowerCase();
  if (['es', 'ca', 'en', 'it'].indexOf(LANG) === -1) LANG = 'es';

  var BASE = gridEl.getAttribute('data-base-path') || '';

  // Textos de interfaz en los 4 idiomas
  var I18N = {
    es: {
      productsCount: function (n) { return n === 1 ? '1 producto' : n + ' productos'; },
      priceOnRequest: 'Precio a consultar',
      comingSoon: 'Próximamente',
      customizable: 'Personalizable',
      customizableYes: 'Sí, a medida / con nombre',
      customizableNo: 'Producto estándar',
      viewCategory: 'Ver productos',
      close: 'Cerrar',
      backToCategory: 'Volver a la categoría',
      filterColor: 'Color',
      filterAllColors: 'Todos los colores',
      filterCustomizable: 'Personalizable',
      filterAll: 'Todos',
      filterYes: 'Sí',
      filterNo: 'No',
      filterCompatible: 'Compatible con',
      filterAllCompatible: 'Cualquiera',
      filterPrice: 'Precio',
      priceAll: 'Cualquier precio',
      priceUnder10: 'Hasta 10 €',
      price10to20: '10 € – 20 €',
      priceOver20: 'Más de 20 €',
      priceConsult: 'A consultar',
      sortBy: 'Ordenar por',
      sortFeatured: 'Destacados',
      sortNewest: 'Novedades',
      sortPriceAsc: 'Precio ↑',
      sortPriceDesc: 'Precio ↓',
      sortNameAsc: 'Nombre A–Z',
      clearFilters: 'Limpiar filtros',
      noResultsTitle: 'Ningún producto encaja con esos filtros',
      noResultsDesc: 'Prueba a quitar algún filtro o escríbeme y lo diseñamos a medida para tu casa.',
      specsMeasures: 'Medidas',
      specsColors: 'Colores disponibles',
      specsCustomizable: 'Personalización',
      specsCompatible: 'Compatible con',
      specsLeadTime: 'Plazo estimado',
      readyInDays: function (d) { return 'Listo en ~' + d + ' días'; },
      orderWhatsApp: 'Pedir por WhatsApp',
      share: 'Compartir',
      linkCopied: '¡Enlace copiado!',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
      photoOf: function (i, total) { return 'Foto ' + i + ' de ' + total; },
      waMessage: function (name, url) {
        return '¡Hola! Me interesa «' + name + '» (' + url + '). ¿Me das más info?';
      },
      loadError: 'No se pudo cargar el catálogo en este momento. Inténtalo de nuevo en unos segundos.'
    },
    ca: {
      productsCount: function (n) { return n === 1 ? '1 producte' : n + ' productes'; },
      priceOnRequest: 'Preu a consultar',
      comingSoon: 'Ben aviat',
      customizable: 'Personalitzable',
      customizableYes: 'Sí, a mida / amb nom',
      customizableNo: 'Producte estàndard',
      viewCategory: 'Veure productes',
      close: 'Tancar',
      backToCategory: 'Tornar a la categoria',
      filterColor: 'Color',
      filterAllColors: 'Tots els colors',
      filterCustomizable: 'Personalitzable',
      filterAll: 'Tots',
      filterYes: 'Sí',
      filterNo: 'No',
      filterCompatible: 'Compatible amb',
      filterAllCompatible: 'Qualsevol',
      filterPrice: 'Preu',
      priceAll: 'Qualsevol preu',
      priceUnder10: 'Fins a 10 €',
      price10to20: '10 € – 20 €',
      priceOver20: 'Més de 20 €',
      priceConsult: 'A consultar',
      sortBy: 'Ordenar per',
      sortFeatured: 'Destacats',
      sortNewest: 'Novetats',
      sortPriceAsc: 'Preu ↑',
      sortPriceDesc: 'Preu ↓',
      sortNameAsc: 'Nom A–Z',
      clearFilters: 'Netejar filtres',
      noResultsTitle: 'Cap producte coincideix amb aquests filtres',
      noResultsDesc: 'Prova de treure algun filtre o escriu-me i ho dissenyem a mida per a casa teva.',
      specsMeasures: 'Mides',
      specsColors: 'Colors disponibles',
      specsCustomizable: 'Personalització',
      specsCompatible: 'Compatible amb',
      specsLeadTime: 'Termini estimat',
      readyInDays: function (d) { return 'Llest en ~' + d + ' dies'; },
      orderWhatsApp: 'Demanar per WhatsApp',
      share: 'Compartir',
      linkCopied: 'Enllaç copiat!',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto següent',
      photoOf: function (i, total) { return 'Foto ' + i + ' de ' + total; },
      waMessage: function (name, url) {
        return 'Hola! M’interessa «' + name + '» (' + url + '). Em pots donar més info?';
      },
      loadError: 'No s’ha pogut carregar el catàleg en aquest moment. Torna-ho a provar d’aquí a uns segons.'
    },
    en: {
      productsCount: function (n) { return n === 1 ? '1 product' : n + ' products'; },
      priceOnRequest: 'Price on request',
      comingSoon: 'Coming soon',
      customizable: 'Customizable',
      customizableYes: 'Yes, custom size / name',
      customizableNo: 'Standard item',
      viewCategory: 'View products',
      close: 'Close',
      backToCategory: 'Back to category',
      filterColor: 'Color',
      filterAllColors: 'All colors',
      filterCustomizable: 'Customizable',
      filterAll: 'All',
      filterYes: 'Yes',
      filterNo: 'No',
      filterCompatible: 'Compatible with',
      filterAllCompatible: 'Any',
      filterPrice: 'Price',
      priceAll: 'Any price',
      priceUnder10: 'Up to €10',
      price10to20: '€10 – €20',
      priceOver20: 'Over €20',
      priceConsult: 'On request',
      sortBy: 'Sort by',
      sortFeatured: 'Featured',
      sortNewest: 'Newest',
      sortPriceAsc: 'Price ↑',
      sortPriceDesc: 'Price ↓',
      sortNameAsc: 'Name A–Z',
      clearFilters: 'Clear filters',
      noResultsTitle: 'No products match those filters',
      noResultsDesc: 'Try clearing a filter or message me and we’ll design it to fit your home.',
      specsMeasures: 'Dimensions',
      specsColors: 'Available colors',
      specsCustomizable: 'Customization',
      specsCompatible: 'Compatible with',
      specsLeadTime: 'Estimated time',
      readyInDays: function (d) { return 'Ready in ~' + d + ' days'; },
      orderWhatsApp: 'Order via WhatsApp',
      share: 'Share',
      linkCopied: 'Link copied!',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      photoOf: function (i, total) { return 'Photo ' + i + ' of ' + total; },
      waMessage: function (name, url) {
        return 'Hi! I’m interested in "' + name + '" (' + url + '). Could you tell me more?';
      },
      loadError: 'Could not load the catalog right now. Please try again in a moment.'
    },
    it: {
      productsCount: function (n) { return n === 1 ? '1 prodotto' : n + ' prodotti'; },
      priceOnRequest: 'Prezzo su richiesta',
      comingSoon: 'In arrivo',
      customizable: 'Personalizzabile',
      customizableYes: 'Sì, su misura / con nome',
      customizableNo: 'Prodotto standard',
      viewCategory: 'Vedi prodotti',
      close: 'Chiudi',
      backToCategory: 'Torna alla categoria',
      filterColor: 'Colore',
      filterAllColors: 'Tutti i colori',
      filterCustomizable: 'Personalizzabile',
      filterAll: 'Tutti',
      filterYes: 'Sì',
      filterNo: 'No',
      filterCompatible: 'Compatibile con',
      filterAllCompatible: 'Qualsiasi',
      filterPrice: 'Prezzo',
      priceAll: 'Qualsiasi prezzo',
      priceUnder10: 'Fino a 10 €',
      price10to20: '10 € – 20 €',
      priceOver20: 'Oltre 20 €',
      priceConsult: 'Su richiesta',
      sortBy: 'Ordina per',
      sortFeatured: 'In evidenza',
      sortNewest: 'Novità',
      sortPriceAsc: 'Prezzo ↑',
      sortPriceDesc: 'Prezzo ↓',
      sortNameAsc: 'Nome A–Z',
      clearFilters: 'Cancella filtri',
      noResultsTitle: 'Nessun prodotto corrisponde a questi filtri',
      noResultsDesc: 'Prova a rimuovere qualche filtro oppure scrivimi e lo progettiamo su misura per casa tua.',
      specsMeasures: 'Misure',
      specsColors: 'Colori disponibili',
      specsCustomizable: 'Personalizzazione',
      specsCompatible: 'Compatibile con',
      specsLeadTime: 'Tempi stimati',
      readyInDays: function (d) { return 'Pronto in ~' + d + ' giorni'; },
      orderWhatsApp: 'Ordina su WhatsApp',
      share: 'Condividi',
      linkCopied: 'Link copiato!',
      prevPhoto: 'Foto precedente',
      nextPhoto: 'Foto successiva',
      photoOf: function (i, total) { return 'Foto ' + i + ' di ' + total; },
      waMessage: function (name, url) {
        return 'Ciao! Mi interessa «' + name + '» (' + url + '). Mi dai qualche info in più?';
      },
      loadError: 'Impossibile caricare il catalogo al momento. Riprova tra qualche secondo.'
    }
  };

  var t = I18N[LANG];

  // Diccionario de colores conocidos (con muestra visual y traducción)
  var COLOR_MAP = {
    crema: { hex: '#F3E9D8', es: 'Crema', ca: 'Crema', en: 'Cream', it: 'Crema' },
    blanco: { hex: '#FFFFFF', es: 'Blanco', ca: 'Blanc', en: 'White', it: 'Bianco' },
    terracota: { hex: '#C86D51', es: 'Terracota', ca: 'Terracota', en: 'Terracotta', it: 'Terracotta' },
    salvia: { hex: '#7E9A84', es: 'Verde salvia', ca: 'Verd sàlvia', en: 'Sage green', it: 'Verde salvia' },
    mostaza: { hex: '#EED39B', es: 'Amarillo mantequilla', ca: 'Groc mantega', en: 'Butter yellow', it: 'Giallo burro' },
    'rosa-palo': { hex: '#E5B8B2', es: 'Rosa palo', ca: 'Rosa pal', en: 'Dusty pink', it: 'Rosa antico' },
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

  function formatPrice(precio) {
    if (precio === null || typeof precio === 'undefined' || precio === '') {
      return t.priceOnRequest;
    }
    var num = Number(precio);
    if (isNaN(num)) return t.priceOnRequest;
    var formatted = Number.isInteger(num)
      ? String(num)
      : num.toFixed(2).replace('.', LANG === 'en' ? '.' : ',');
    return LANG === 'en' ? '€' + formatted : formatted + ' €';
  }

  function assetUrl(path) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path) || path.indexOf('/') === 0) return path;
    return BASE + path;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Estado del catálogo
  var catalog = { categorias: [], productos: [] };
  var state = {
    categoryId: null,
    productId: null,
    filters: { color: '', personalizable: '', compatible: '', precio: '' },
    sort: 'destacados',
    slideIndex: 0,
    navDepth: 0
  };

  var lastCategoryTrigger = null;
  var lastProductTrigger = null;

  // Crear contenedores de los 2 modales en el DOM
  var catBackdrop = document.createElement('div');
  catBackdrop.className = 'modal-backdrop modal-backdrop--category';
  catBackdrop.hidden = true;
  catBackdrop.innerHTML =
    '<div class="modal-dialog modal-dialog--category" role="dialog" aria-modal="true" aria-labelledby="cat-modal-title" tabindex="-1">' +
      '<div class="modal-header">' +
        '<div class="modal-header__text">' +
          '<h2 class="modal-title" id="cat-modal-title"></h2>' +
          '<p class="modal-subtitle" id="cat-modal-desc"></p>' +
        '</div>' +
        '<button class="modal-close" type="button" id="cat-modal-close" aria-label="' + escapeHtml(t.close) + '">&times;</button>' +
      '</div>' +
      '<div class="modal-toolbar" id="cat-modal-toolbar"></div>' +
      '<div class="modal-body" id="cat-modal-body">' +
        '<div class="catalog-products-grid" id="cat-products-grid"></div>' +
      '</div>' +
    '</div>';

  var prodBackdrop = document.createElement('div');
  prodBackdrop.className = 'modal-backdrop modal-backdrop--product';
  prodBackdrop.hidden = true;
  prodBackdrop.innerHTML =
    '<div class="modal-dialog modal-dialog--product" role="dialog" aria-modal="true" aria-labelledby="prod-modal-title" tabindex="-1">' +
      '<div class="modal-header modal-header--compact">' +
        '<button class="modal-back" type="button" id="prod-modal-back">← ' + escapeHtml(t.backToCategory) + '</button>' +
        '<button class="modal-close" type="button" id="prod-modal-close" aria-label="' + escapeHtml(t.close) + '">&times;</button>' +
      '</div>' +
      '<div class="modal-body modal-body--product" id="prod-modal-body"></div>' +
    '</div>';

  document.body.appendChild(catBackdrop);
  document.body.appendChild(prodBackdrop);

  var catDialog = catBackdrop.querySelector('.modal-dialog');
  var catTitleEl = document.getElementById('cat-modal-title');
  var catDescEl = document.getElementById('cat-modal-desc');
  var catToolbarEl = document.getElementById('cat-modal-toolbar');
  var catBodyEl = document.getElementById('cat-modal-body');
  var catProductsGridEl = document.getElementById('cat-products-grid');
  var catCloseBtn = document.getElementById('cat-modal-close');

  var prodDialog = prodBackdrop.querySelector('.modal-dialog');
  var prodBodyEl = document.getElementById('prod-modal-body');
  var prodBackBtn = document.getElementById('prod-modal-back');
  var prodCloseBtn = document.getElementById('prod-modal-close');

  // Iconos SVG reutilizables
  var ICON_SPARKLE =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z"></path>' +
    '</svg>';

  var ICON_WHATSAPP =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">' +
      '<path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.82 14.08c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.12.07.72-.18 1.42Z"/>' +
    '</svg>';

  var ICON_SHARE =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="18" cy="5" r="3"></circle>' +
      '<circle cx="6" cy="12" r="3"></circle>' +
      '<circle cx="18" cy="19" r="3"></circle>' +
      '<line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>' +
      '<line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>' +
    '</svg>';

  // =========================================================================
  // Utilidades de accesibilidad: focus trap y bloqueo de scroll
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

  function activeModalDialog() {
    if (!prodBackdrop.hidden) return prodDialog;
    if (!catBackdrop.hidden) return catDialog;
    return null;
  }

  function updateBodyScrollLock() {
    var anyOpen = !catBackdrop.hidden || !prodBackdrop.hidden;
    document.body.classList.toggle('modal-open', anyOpen);
  }

  document.addEventListener('keydown', function (event) {
    var dialog = activeModalDialog();
    if (!dialog) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      if (!prodBackdrop.hidden) {
        requestCloseProduct();
      } else if (!catBackdrop.hidden) {
        requestCloseCategory();
      }
      return;
    }

    if (event.key === 'Tab') {
      var focusables = getFocusableElements(dialog);
      if (focusables.length === 0) return;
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

    if (!prodBackdrop.hidden && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      var totalSlides = prodDialog.querySelectorAll('.carousel-slide').length;
      if (totalSlides > 1) {
        event.preventDefault();
        goToSlide(state.slideIndex + (event.key === 'ArrowRight' ? 1 : -1), totalSlides);
      }
    }
  });

  // =========================================================================
  // 1. Renderizar rejilla de categorías en #productos
  // =========================================================================
  function renderCategories() {
    var cats = catalog.categorias.slice().sort(function (a, b) {
      return (a.orden || 0) - (b.orden || 0);
    });

    var html = cats.map(function (cat) {
      var count = catalog.productos.filter(function (p) { return p.categoria === cat.id; }).length;
      var name = tr(cat.nombre);
      var desc = tr(cat.descripcion);
      return (
        '<article class="category-card">' +
          '<button class="category-card__btn" type="button" data-cat-id="' + escapeHtml(cat.id) + '">' +
            '<div class="category-card__media">' +
              '<img src="' + escapeHtml(assetUrl(cat.imagen)) + '" alt="' + escapeHtml(name) + '" width="800" height="600" loading="lazy">' +
              '<span class="category-card__count">' + escapeHtml(t.productsCount(count)) + '</span>' +
            '</div>' +
            '<div class="category-card__body">' +
              '<h3>' + escapeHtml(name) + '</h3>' +
              '<p>' + escapeHtml(desc) + '</p>' +
              '<span class="category-card__cta">' + escapeHtml(t.viewCategory) + ' →</span>' +
            '</div>' +
          '</button>' +
        '</article>'
      );
    }).join('');

    gridEl.innerHTML = html;

    gridEl.querySelectorAll('.category-card__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastCategoryTrigger = btn;
        navigateToHash('#productos/' + encodeURIComponent(btn.getAttribute('data-cat-id')));
      });
    });
  }

  // =========================================================================
  // 2. Ventana de categoría (filtros dinámicos + ordenación + tarjetas)
  // =========================================================================
  function getCategoryProducts(catId) {
    return catalog.productos.filter(function (p) { return p.categoria === catId; });
  }

  function hasActiveFilters() {
    return Boolean(
      state.filters.color ||
      state.filters.personalizable ||
      state.filters.compatible ||
      state.filters.precio
    );
  }

  function renderCategoryToolbar(catProducts) {
    // Determinar qué filtros aplican a esta categoría
    var colorSet = [];
    var compatSet = [];
    var hasCustomTrue = false;
    var hasCustomFalse = false;
    var hasPriced = false;
    var hasNullPrice = false;

    catProducts.forEach(function (p) {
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

    var filtersHtml = '';

    if (colorSet.length > 1) {
      filtersHtml +=
        '<label class="filter-field">' +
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
      filtersHtml +=
        '<label class="filter-field">' +
          '<span>' + escapeHtml(t.filterCustomizable) + '</span>' +
          '<select id="filter-custom">' +
            '<option value="">' + escapeHtml(t.filterAll) + '</option>' +
            '<option value="si"' + (state.filters.personalizable === 'si' ? ' selected' : '') + '>' + escapeHtml(t.filterYes) + '</option>' +
            '<option value="no"' + (state.filters.personalizable === 'no' ? ' selected' : '') + '>' + escapeHtml(t.filterNo) + '</option>' +
          '</select>' +
        '</label>';
    }

    if (compatSet.length > 0) {
      filtersHtml +=
        '<label class="filter-field">' +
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
      filtersHtml +=
        '<label class="filter-field">' +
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

    // Ordenar siempre visible
    filtersHtml +=
      '<label class="filter-field">' +
        '<span>' + escapeHtml(t.sortBy) + '</span>' +
        '<select id="filter-sort">' +
          '<option value="destacados"' + (state.sort === 'destacados' ? ' selected' : '') + '>' + escapeHtml(t.sortFeatured) + '</option>' +
          '<option value="novedades"' + (state.sort === 'novedades' ? ' selected' : '') + '>' + escapeHtml(t.sortNewest) + '</option>' +
          '<option value="precio-asc"' + (state.sort === 'precio-asc' ? ' selected' : '') + '>' + escapeHtml(t.sortPriceAsc) + '</option>' +
          '<option value="precio-desc"' + (state.sort === 'precio-desc' ? ' selected' : '') + '>' + escapeHtml(t.sortPriceDesc) + '</option>' +
          '<option value="nombre-asc"' + (state.sort === 'nombre-asc' ? ' selected' : '') + '>' + escapeHtml(t.sortNameAsc) + '</option>' +
        '</select>' +
      '</label>';

    catToolbarEl.innerHTML =
      '<div class="filters-row">' + filtersHtml + '</div>' +
      '<div class="toolbar-meta">' +
        '<span class="toolbar-count" id="cat-results-count" aria-live="polite"></span>' +
        '<button class="btn-clear-filters" type="button" id="btn-clear-filters"' + (hasActiveFilters() ? '' : ' hidden') + '>' + escapeHtml(t.clearFilters) + '</button>' +
      '</div>';

    var bind = function (id, handler) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('change', handler);
    };

    bind('filter-color', function (e) { state.filters.color = e.target.value; renderCategoryProducts(); });
    bind('filter-custom', function (e) { state.filters.personalizable = e.target.value; renderCategoryProducts(); });
    bind('filter-compat', function (e) { state.filters.compatible = e.target.value; renderCategoryProducts(); });
    bind('filter-price', function (e) { state.filters.precio = e.target.value; renderCategoryProducts(); });
    bind('filter-sort', function (e) { state.sort = e.target.value; renderCategoryProducts(); });

    var clearBtn = document.getElementById('btn-clear-filters');
    if (clearBtn) {
      clearBtn.addEventListener('click', resetFiltersAndRender);
    }
  }

  function resetFiltersAndRender() {
    state.filters = { color: '', personalizable: '', compatible: '', precio: '' };
    var catProducts = getCategoryProducts(state.categoryId);
    renderCategoryToolbar(catProducts);
    renderCategoryProducts();
  }

  function filterAndSortProducts(list) {
    var filtered = list.filter(function (p) {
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
        var aFeat = (a.etiquetas || []).indexOf('destacado') !== -1 ? 1 : 0;
        var bFeat = (b.etiquetas || []).indexOf('destacado') !== -1 ? 1 : 0;
        if (bFeat !== aFeat) return bFeat - aFeat;
        return String(b.fecha_alta || '').localeCompare(String(a.fecha_alta || ''));
      }
      if (state.sort === 'novedades') {
        var aNew = (a.etiquetas || []).indexOf('novedad') !== -1 ? 1 : 0;
        var bNew = (b.etiquetas || []).indexOf('novedad') !== -1 ? 1 : 0;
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

  function renderCategoryProducts() {
    var catProducts = getCategoryProducts(state.categoryId);
    var visible = filterAndSortProducts(catProducts);

    var countEl = document.getElementById('cat-results-count');
    if (countEl) countEl.textContent = t.productsCount(visible.length);

    var clearBtn = document.getElementById('btn-clear-filters');
    if (clearBtn) clearBtn.hidden = !hasActiveFilters();

    if (visible.length === 0) {
      catProductsGridEl.innerHTML =
        '<div class="empty-state">' +
          '<p class="empty-state__title">' + escapeHtml(t.noResultsTitle) + '</p>' +
          '<p class="empty-state__desc">' + escapeHtml(t.noResultsDesc) + '</p>' +
          '<button class="btn btn--secondary" type="button" id="empty-clear-btn">' + escapeHtml(t.clearFilters) + '</button>' +
        '</div>';
      var emptyBtn = document.getElementById('empty-clear-btn');
      if (emptyBtn) emptyBtn.addEventListener('click', resetFiltersAndRender);
      return;
    }

    catProductsGridEl.innerHTML = visible.map(function (p) {
      var name = tr(p.nombre);
      var shortDesc = tr(p.descripcion_corta);
      var cover = (p.imagenes && p.imagenes[0]) ? assetUrl(p.imagenes[0]) : '';
      var priceStr = formatPrice(p.precio);
      var isConsult = p.precio === null || typeof p.precio === 'undefined';

      return (
        '<article class="cat-product-card">' +
          '<button class="cat-product-card__btn" type="button" data-prod-id="' + escapeHtml(p.id) + '">' +
            '<div class="cat-product-card__media">' +
              '<img src="' + escapeHtml(cover) + '" alt="' + escapeHtml(name) + '" width="800" height="600" loading="lazy">' +
              (p.ejemplo ? '<span class="ribbon-soon">' + escapeHtml(t.comingSoon) + '</span>' : '') +
              (p.personalizable ? '<span class="badge-custom" title="' + escapeHtml(t.customizable) + '">' + ICON_SPARKLE + '<span>' + escapeHtml(t.customizable) + '</span></span>' : '') +
            '</div>' +
            '<div class="cat-product-card__body">' +
              '<h3>' + escapeHtml(name) + '</h3>' +
              '<p class="cat-product-card__desc">' + escapeHtml(shortDesc) + '</p>' +
              '<div class="cat-product-card__footer">' +
                '<span class="cat-product-card__price' + (isConsult ? ' is-consult' : '') + '">' + escapeHtml(priceStr) + '</span>' +
              '</div>' +
            '</div>' +
          '</button>' +
        '</article>'
      );
    }).join('');

    catProductsGridEl.querySelectorAll('.cat-product-card__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastProductTrigger = btn;
        var prodId = btn.getAttribute('data-prod-id');
        navigateToHash('#productos/' + encodeURIComponent(state.categoryId) + '/' + encodeURIComponent(prodId));
      });
    });
  }

  function openCategoryModal(catId, preserveFilters) {
    var cat = catalog.categorias.find(function (c) { return c.id === catId; });
    if (!cat) return false;

    var isSameCat = state.categoryId === catId && !catBackdrop.hidden;
    state.categoryId = catId;

    if (!isSameCat || !preserveFilters) {
      state.filters = { color: '', personalizable: '', compatible: '', precio: '' };
      state.sort = 'destacados';
      catTitleEl.textContent = tr(cat.nombre);
      catDescEl.textContent = tr(cat.descripcion);
      var catProducts = getCategoryProducts(catId);
      renderCategoryToolbar(catProducts);
      renderCategoryProducts();
      catBodyEl.scrollTop = 0;
    }

    catBackdrop.hidden = false;
    updateBodyScrollLock();

    if (!state.productId) {
      catDialog.focus();
    }
    return true;
  }

  function closeCategoryModal() {
    if (catBackdrop.hidden) return;
    catBackdrop.hidden = true;
    state.categoryId = null;
    updateBodyScrollLock();
    if (lastCategoryTrigger && document.body.contains(lastCategoryTrigger)) {
      lastCategoryTrigger.focus();
    }
  }

  // =========================================================================
  // 3. Ficha de producto (carrusel con swipe + detalles + WhatsApp + compartir)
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

  function openProductModal(catId, prodId) {
    var prod = catalog.productos.find(function (p) {
      return p.id === prodId && p.categoria === catId;
    });
    if (!prod) return false;

    // Asegurar que la categoría está abierta debajo sin resetear filtros si ya lo estaba
    openCategoryModal(catId, true);

    state.productId = prodId;
    state.slideIndex = 0;

    var name = tr(prod.nombre);
    var desc = tr(prod.descripcion);
    var priceStr = formatPrice(prod.precio);
    var isConsult = prod.precio === null || typeof prod.precio === 'undefined';
    var images = (prod.imagenes && prod.imagenes.length) ? prod.imagenes : ['assets/placeholders/prod-detalle.svg'];

    var slidesHtml = images.map(function (imgPath, idx) {
      return (
        '<div class="carousel-slide">' +
          '<img src="' + escapeHtml(assetUrl(imgPath)) + '" alt="' + escapeHtml(name + ' — ' + t.photoOf(idx + 1, images.length)) + '" width="800" height="600" loading="lazy">' +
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
        '<div class="product-detail__gallery">' +
          '<div class="carousel" id="product-carousel">' +
            (prod.ejemplo ? '<span class="ribbon-soon">' + escapeHtml(t.comingSoon) + '</span>' : '') +
            '<div class="carousel-viewport">' +
              '<div class="carousel-track">' + slidesHtml + '</div>' +
            '</div>' +
            carouselControls +
          '</div>' +
        '</div>' +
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

    // Controles del carrusel + swipe táctil
    if (images.length > 1) {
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

    // Botón compartir (Web Share API con fallback a portapapeles)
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
          }).catch(function () { /* cancelado por el usuario */ });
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
    updateBodyScrollLock();
    prodDialog.focus();
    return true;
  }

  function closeProductModal() {
    if (prodBackdrop.hidden) return;
    prodBackdrop.hidden = true;
    state.productId = null;
    updateBodyScrollLock();
    if (lastProductTrigger && document.body.contains(lastProductTrigger)) {
      lastProductTrigger.focus();
    } else if (!catBackdrop.hidden) {
      catDialog.focus();
    }
  }

  // =========================================================================
  // 4. Navegación por hash (#productos/<cat> y #productos/<cat>/<prod>)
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
      var target = '#productos/' + encodeURIComponent(state.categoryId || '');
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', target);
        syncFromHash();
      } else {
        window.location.hash = target;
      }
    }
  }

  function requestCloseCategory() {
    if (state.navDepth > 0) {
      state.navDepth -= 1;
      window.history.back();
    } else {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#productos');
        syncFromHash();
      } else {
        window.location.hash = '#productos';
      }
    }
  }

  function syncFromHash() {
    var raw = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));

    // Compatibilidad con anclas antiguas (#galeria, #gallery, #galleria)
    if (raw === 'galeria' || raw === 'gallery' || raw === 'galleria') {
      closeProductModal();
      closeCategoryModal();
      var sec = document.getElementById('productos');
      if (sec) sec.scrollIntoView();
      return;
    }

    if (raw.indexOf('productos/') === 0) {
      var parts = raw.split('/').filter(Boolean);
      var catId = parts[1] || null;
      var prodId = parts[2] || null;

      if (catId && prodId) {
        if (!openProductModal(catId, prodId)) {
          closeProductModal();
          if (!openCategoryModal(catId, true)) closeCategoryModal();
        }
        return;
      }

      if (catId) {
        closeProductModal();
        if (!openCategoryModal(catId, true)) closeCategoryModal();
        return;
      }
    }

    // Cualquier otro hash o vacío: cerrar ambos modales
    closeProductModal();
    closeCategoryModal();
  }

  // Eventos de cierre por botón y fondo
  catCloseBtn.addEventListener('click', requestCloseCategory);
  catBackdrop.addEventListener('click', function (e) {
    if (e.target === catBackdrop) requestCloseCategory();
  });

  prodCloseBtn.addEventListener('click', requestCloseProduct);
  prodBackBtn.addEventListener('click', requestCloseProduct);
  prodBackdrop.addEventListener('click', function (e) {
    if (e.target === prodBackdrop) requestCloseProduct();
  });

  window.addEventListener('hashchange', syncFromHash);

  // =========================================================================
  // 5. Carga inicial de /data/productos.json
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
      syncFromHash();
    })
    .catch(function () {
      gridEl.innerHTML = '<p class="catalog-error">' + escapeHtml(t.loadError) + '</p>';
    });
})();
