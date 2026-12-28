// Datos de la nube con nombre: colores (Polymaker Panchroma Matte), tipografías y textos
window.NUBE = {
  tamanos: [150, 200, 250],
  maxLetras: 10,
  colores: [
    { id: 'blanco', hex: '#F4EFEB', es: 'Blanco', ca: 'Blanc', en: 'White', it: 'Bianco' },
    { id: 'rosa-palo', hex: '#F0D6D9', es: 'Rosa palo', ca: 'Rosa pal', en: 'Blush pink', it: 'Rosa cipria' },
    { id: 'rosa', hex: '#EAADBD', es: 'Rosa', ca: 'Rosa', en: 'Pink', it: 'Rosa' },
    { id: 'melocoton', hex: '#F6BF8B', es: 'Melocotón', ca: 'Préssec', en: 'Peach', it: 'Pesca' },
    { id: 'amarillo', hex: '#F7D475', es: 'Amarillo', ca: 'Groc', en: 'Yellow', it: 'Giallo' },
    { id: 'menta', hex: '#D2DEBB', es: 'Verde menta', ca: 'Verd menta', en: 'Mint', it: 'Verde menta' },
    { id: 'azul-hielo', hex: '#A4D0DF', es: 'Azul hielo', ca: 'Blau gel', en: 'Ice blue', it: 'Azzurro ghiaccio' },
    { id: 'lavanda', hex: '#ADB4E6', es: 'Lavanda', ca: 'Lavanda', en: 'Lavender', it: 'Lavanda' },
    { id: 'beige', hex: '#DBBAA5', es: 'Beige', ca: 'Beix', en: 'Beige', it: 'Beige' },
    { id: 'lila', hex: '#9572BF', es: 'Lila', ca: 'Lila', en: 'Lilac', it: 'Lilla' },
    { id: 'verde', hex: '#60AD70', es: 'Verde', ca: 'Verd', en: 'Green', it: 'Verde' },
    { id: 'azul-cielo', hex: '#1AC5FC', es: 'Azul cielo', ca: 'Blau cel', en: 'Sky blue', it: 'Azzurro cielo' },
    { id: 'avellana', hex: '#BF9573', es: 'Avellana', ca: 'Avellana', en: 'Hazel', it: 'Nocciola' },
    { id: 'madera', hex: '#AB7449', es: 'Madera', ca: 'Fusta', en: 'Wood', it: 'Legno' },
    { id: 'negro', hex: '#2F2E30', es: 'Negro', ca: 'Negre', en: 'Black', it: 'Nero' }
  ],
  fuentes: ['pacifico', 'lobster', 'leckerli-one', 'damion', 'kaushan-script', 'yellowtail', 'dancing-script'],
  textos: {
    es: { fuente: 'Letra', tamano: 'Tamaño', marco: 'Color de la nube', nombre: 'Color del nombre', ver3d: 'Ver con tu nombre en 3D', verFotos: 'Ver fotos', cargando: 'Preparando la vista…', exacta: 'Vista exacta: la forma, el nombre y la letra son los que se imprimen. El color real puede variar un poco.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, falta: function (l) { return 'Esta letra no tiene: ' + l + '. Prueba con otra.'; },
      wa: function (n, f, tam, cm, cn, fecha, precio, url) { return '¡Hola! Quiero una nube con el nombre ' + n + ', letra ' + f + ', de ' + tam + ', nube en ' + cm + ' y nombre en ' + cn + '. Lo necesito para: ' + fecha + '. Precio en la web: ' + precio + '. ¿Me confirmas el diseño? ' + url; } },
    ca: { fuente: 'Lletra', tamano: 'Mida', marco: 'Color del núvol', nombre: 'Color del nom', ver3d: 'Veure amb el teu nom en 3D', verFotos: 'Veure fotos', cargando: 'Preparant la vista…', exacta: 'Vista exacta: la forma, el nom i la lletra són els que s’imprimeixen. El color real pot variar una mica.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, falta: function (l) { return 'Aquesta lletra no té: ' + l + '. Prova’n una altra.'; },
      wa: function (n, f, tam, cm, cn, fecha, precio, url) { return 'Hola! Vull un núvol amb el nom ' + n + ', lletra ' + f + ', de ' + tam + ', núvol en ' + cm + ' i nom en ' + cn + '. Ho necessito per a: ' + fecha + '. Preu al web: ' + precio + '. Em confirmes el disseny? ' + url; } },
    en: { fuente: 'Lettering', tamano: 'Size', marco: 'Cloud color', nombre: 'Name color', ver3d: 'See it with your name in 3D', verFotos: 'See photos', cargando: 'Preparing the preview…', exacta: 'Exact preview: the shape, name and lettering are what gets printed. Actual color may vary slightly.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, falta: function (l) { return 'This lettering has no: ' + l + '. Try another one.'; },
      wa: function (n, f, tam, cm, cn, fecha, precio, url) { return 'Hi! I’d like a cloud with the name ' + n + ', lettering ' + f + ', ' + tam + ', cloud in ' + cm + ' and name in ' + cn + '. Needed by: ' + fecha + '. Website price: ' + precio + '. Could you confirm the design? ' + url; } },
    it: { fuente: 'Scritta', tamano: 'Misura', marco: 'Colore della nuvola', nombre: 'Colore del nome', ver3d: 'Guardalo con il tuo nome in 3D', verFotos: 'Vedi le foto', cargando: 'Preparo l’anteprima…', exacta: 'Anteprima esatta: forma, nome e scritta sono quelli che si stampano. Il colore reale può variare un po’.', medida: function (a, b) { return a + ' × ' + b + ' cm'; }, falta: function (l) { return 'Questa scritta non ha: ' + l + '. Provane un’altra.'; },
      wa: function (n, f, tam, cm, cn, fecha, precio, url) { return 'Ciao! Vorrei una nuvola con il nome ' + n + ', scritta ' + f + ', da ' + tam + ', nuvola ' + cm + ' e nome ' + cn + '. Mi serve per: ' + fecha + '. Prezzo sul sito: ' + precio + '. Mi confermi il progetto? ' + url; } }
  }
};
