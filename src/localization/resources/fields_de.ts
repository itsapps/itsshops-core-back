/* eslint-disable @typescript-eslint/naming-convention, camelcase */
export default {
  constants: {
    bottleVolume: {
      '100': 'Zehntel Liter',
      '187': 'Quarter Litre-Split',
      '200': 'Piccolo',
      '250': 'Quarter Litre',
      '375': 'Halbflasche',
      '500': 'Halbliter',
      '750': 'Standard Flasche',
      '1000': 'Liter',
      '1500': 'Magnum',
      '2000': 'Doppler',
      '2250': 'Marie-Jeanne',
      '3000': 'Doppelmagnum',
      '4500': 'Rehoboam',
      '5000': 'Jeroboam',
      '6000': 'Imperial / Methuselah',
      '9000': 'Salmanazar',
      '12000': 'Balthazar',
      '15000': 'Nebuchadnezzar',
    },
  },
  global: {
    linkTypes: {
      internal: 'Interne Verlinkung',
      external: 'Externe Verlinkung',
      submenu: 'Untermenü',
      system: 'Systemseite',
    },
  },
  groups: {
    product: 'Produkt',
    description: 'Beschreibung',
    stock: 'Lagerstand',
    pricing: 'Preise',
    media: 'Medien',
    seo: 'SEO',
    filters: 'Produktfilter',
    variants: 'Varianten',
    wine: 'Wein',
    variant: 'Variante',
    bundle: 'Pakete',
    general: 'Allgemeines',
    address: 'Adresse',
    vinofact: 'Vinofact',
    content: 'Inhalt',
    images: 'Bilder',
    settings: 'Einstellungen',
    vat: 'Steuer',
    order: 'Bestellung',
    orderPayment: 'Zahlung',
    orderItems: 'Produkte',
    orderCustomer: 'Kundendaten',
    orderTotals: 'Kosten',
    orderVouchers: 'Gutscheine',
    orderDiscounts: 'Rabatte',
    orderFreeProducts: 'Goodies',
    infos: 'Informationen',
  },
  fieldsets: {},
  fields: {
    specifications: {
      title: 'Produktdetails',
      description:
        'Eigenschaften wie Material oder Schnitt, auf der Produktseite als Liste angezeigt (z. B. „Material: 100% Baumwolle“).',
    },
    kind: {
      title: 'Produktart',
      options: {
        wine: 'Wein',
        physical: 'Waren',
        digital: 'Digital',
        bundle: 'Paket',
      },
    },
    disabled: {
      title: 'Inaktiv',
    },
    theme: {
      title: 'Hintergrund',
      description: 'Farbfläche des Moduls.',
      options: {
        light: 'Hell (Seitenhintergrund)',
        dark: 'Dunkel',
        accent: 'Akzent',
      },
    },
    internalLinkTitle: {
      title: 'Titel',
    },
    internalLinkReference: {
      title: 'Referenz',
    },
    externalLinkTitle: {
      title: 'Titel',
    },
    externalLinkUrl: {
      title: 'Link',
      description:
        'Für Emails "mailto:hallo@beispiel.com", für Telefonnummern "tel:+4365012345678"',
    },
    externalLinkBlank: {
      title: 'In neuem Fenster öffnen',
    },
    url: {
      title: 'URL',
    },
    internalLinkSystemPage: {
      title: 'Systemseite',
      description: 'Alternativ zur Referenz: eine feste Shop-Seite, z. B. das Widerrufsformular.',
      options: {
        orderWithdraw: 'Widerruf',
      },
    },
    internalLinkDisplayType: {
      title: 'Anzeigetyp',
      options: {
        link: 'Link',
        button: 'Button',
        ghost: 'Ghost',
      },
    },
    locale: {
      title: 'Sprache',
    },
    contactEmail: {
      title: 'Kontakt-Email',
    },
    email: {
      title: 'Email',
    },
    supabaseId: {
      title: 'Externe User-ID (Supabase)',
    },
    prename: {
      title: 'Vorname',
    },
    lastname: {
      title: 'Nachname',
    },
    phone: {
      title: 'Telefonnummer',
    },
    line1: {
      title: 'Addresszeile 1',
    },
    line2: {
      title: 'Addresszeile 2',
    },
    city: {
      title: 'Stadt',
    },
    zip: {
      title: 'Postleitzahl',
    },
    country: {
      title: 'Land',
    },
    state: {
      title: 'Bundesland',
    },
    countries: {
      title: 'Länder',
    },
    address: {
      title: 'Adresse',
    },
    enabled: {
      title: 'Aktiviert',
    },
    countryCode: {
      title: 'Land',
    },
    freeShippingThreshold: {
      title: 'Gratisversand',
      description:
        'Für Bestellungen mit einem Wert oberhalb dieses Brutto-Betrags ist der Versand gratis.',
    },
    freeShippingCalculation: {
      title: 'Gratis-Versand Berechnung',
      description: 'Soll der Gratis Versand vor oder nach der Rabattierung berechnet werden?',
    },
    title: {
      title: 'Titel',
    },
    description: {
      title: 'Beschreibung',
    },
    image: {
      title: 'Bild',
    },
    alt: {
      title: 'Alternativer Text',
    },
    slug: {
      title: 'URL-Name',
      description:
        'Kleinbuchstaben, keine Leerzeichen. "/" für verschachtelte Pfade, z. B. infos/firma',
      validation: 'Erlaubte Zeichen: "a-z" "A-Z" "0-9" "-" "_"',
    },
    modules: {
      title: 'Inhalte',
    },
    sku: {
      title: 'SKU',
    },
    weight: {
      title: 'Gewicht (g)',
    },
    taxCategory: {
      title: 'Steuerklasse',
    },
    manufacturers: {
      title: 'Hersteller',
    },
    categories: {
      title: 'Kategorien',
    },
    tags: {
      title: 'Tags',
    },
    seo: {
      title: 'SEO',
    },
    stock: {
      title: 'Lagerstand',
    },
    stockThreshold: {
      title: 'Unteres Limit für Benachrichtigungen über den Lagerbestand',
      description:
        'Erhalte eine Benachrichtigung, wenn der Lagerbestand des Produktes unter diesem Limit liegt.',
    },
    price: {
      title: 'Preis',
    },
    images: {
      title: 'Bilder',
    },
    vinofactWineId: {
      title: 'Wein',
      description: 'Verbindet dieses Produkt mit einem Vinofact Wein',
    },
    content: {
      title: 'Inhalt',
    },
    paymentIntentId: {
      title: 'Stripe Payment Intent ID',
    },
    totals: {
      title: 'Kostenübersicht',
    },
    customer: {
      title: 'Kundendaten',
    },
    orderItems: {
      title: 'Produkte',
    },
    billingAddress: {
      title: 'Rechnungsadresse',
    },
    shippingAddress: {
      title: 'Versandadresse',
    },
    vouchers: {
      title: 'Gutscheine',
    },
    appliedDiscounts: {
      title: 'Angewendete Rabatte',
    },
    freeProducts: {
      title: 'Geschenke',
    },
  },
  block: {
    styles: {
      normal: 'Normal',
      h1: 'Überschrift 1',
      h2: 'Überschrift 2',
      h3: 'Überschrift 3',
      h4: 'Überschrift 4',
      h5: 'Überschrift 5',
      h6: 'Überschrift 6',
    },
    marks: {
      decorators: {
        strong: 'Fett',
        em: 'Kursiv',
        underline: 'Unterstrichen',
        'strike-through': 'Durchgestrichen',
        code: 'Code',
        internalLink: 'Interne Verlinkung',
        externalLink: 'Externe Verlinkung',
        highlight: 'Hervorheben',
      },
      annotations: {
        underline: 'Unterstrichen',
        strikethrough: 'Durchgestrichen',
        code: 'Code',
        link: 'Link',
        highlight: 'Hervorheben',
        internalLink: 'Interne Verlinkung',
        externalLink: 'Externe Verlinkung',
      },
    },
  },
  orderings: {
    sortOrder: 'Reihenfolge',
    titleAsc: 'Titel (A–Z)',
    asc: 'Aufsteigend',
    desc: 'Absteigend',
  },
  validation: {
    assetRequired: 'Bild ist erforderlich',
    maxLength: 'Wert darf nicht mehr als {{max}} Zeichen enthalten',
    minLength: 'Wert muss mindestens {{min}} Zeichen enthalten',
    oneFieldMustExist: 'Mindestens eines erforderlich',
    requiredField: 'Erforderlich',
    recommendedField: 'Empfohlen',
    gtmEnvironmentPair: 'gtm_auth und gtm_preview gehören zusammen: beide ausfüllen oder beide leer lassen',
    companyDetailsRecommended:
      'Empfohlen – wird für Rechnungen und rechtliche Angaben in E-Mails verwendet',
    countryCodeNoDuplicates: 'Für {{countryCode}} gibt es bereits eine Konfiguration.',
    duplicateVolume: 'Jedes Volumen darf nur einmal vorkommen.',
    duplicatePlaces: 'Jede Kartongröße darf nur einmal vorkommen.',
    volumeInOneGroup: 'Jede Flaschengröße darf nur in einer Kartonart vorkommen.',
    pickupCountryNotTaxCountry: 'Das Land muss ein aktiviertes Steuerland sein.',
    trackingUrlFormat: 'Muss mit https:// beginnen und {code} enthalten.',
    slugFormat:
      'Nur Kleinbuchstaben, Zahlen und "-" ("/" für verschachtelte Pfade). Leerzeichen und Großbuchstaben werden in der URL automatisch entfernt.',
    requiredDefault: 'Pflicht in {{locale}}',
    requiredAll: 'Fehlt in: {{missing}}',
    // Appended to field descriptions by the field factory (visible to Sanity's AI tools)
    hints: {
      max: 'Max. {{max}} Zeichen.',
      recommendedMax: 'Empfohlen: max. {{max}} Zeichen.',
      min: 'Mind. {{min}} Zeichen.',
      recommendedMin: 'Empfohlen: mind. {{min}} Zeichen.',
      range: '{{min}}–{{max}} Zeichen.',
      recommendedRange: 'Empfohlen: {{min}}–{{max}} Zeichen.',
      requiredDefault: 'Pflicht in {{locale}}.',
      recommendedDefault: 'Empfohlen in {{locale}}.',
      requiredAll: 'Pflicht in allen Sprachen.',
      atLeastOne: 'Pflicht in mindestens einer Sprache.',
      recommendedAtLeastOne: 'Empfohlen in mindestens einer Sprache.',
      // Appended by `builders.priceField`
      priceCents: 'In Cent gespeichert, hier in Euro (120 € = 12000).',
    },
  },

  productFieldsets: {
    states: 'Stati',
  },
  product: {
    title: 'Produkt',
    fields: {
      seo: {
        description: 'Gilt für alle Varianten, die keinen eigenen Wert haben (pro Feld).',
      },
      image: {
        description: 'Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
      manufacturers: {
        description: 'Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
      categories: {
        description: 'Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
      taxCategory: {
        description:
          'Gilt für alle Varianten, die keinen eigenen Wert haben. Leer = Shop-Standard.',
      },
      price: {
        description: 'Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
      specifications: {
        description:
          'Eigenschaften wie Material oder Schnitt, auf der Produktseite als Liste angezeigt (z. B. „Material: 100% Baumwolle“). Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
      title: {
        description: 'Gilt für alle Varianten, die keinen eigenen Titel haben.',
      },
      cmsTitle: {
        title: 'Interner Name',
        description:
          'Nur im CMS sichtbar (Produktliste, Suche), nie im Shop. Unterscheidet gleichnamige Produkte, z.B. „Reserve (Riesling)“.',
      },
      slug: {
        description:
          'Optional. Ersetzt den Titel in der Adresse der Produktseite, z. B. wenn zwei Produkte gleich heißen („reserve-riesling“). Volumen, Jahrgang bzw. Optionen werden automatisch angehängt. Hat eine Variante einen eigenen Titel, gilt dieser. Eine Änderung ändert die Adresse – alte Links führen dann ins Leere.',
      },
      description: {
        title: 'Beschreibung',
        description:
          'Wird auf der Produktseite angezeigt. Leerzeilen trennen Absätze. Bei Weinen ersetzt sie die Vinofact-Beschreibung. Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
      variants: {
        title: 'Produktvarianten',
        description: 'Alle Varianten generiert durch Produktoptionen',
      },
      weight: {
        title: 'Gewicht',
        description: 'Gewicht in Gramm. Gilt für alle Varianten, die keinen eigenen Wert haben.',
      },
    },
    orderings: {
      titleAsc: 'Titel (A–Z)',
      cmsTitleAsc: 'Interner Name (A–Z)',
    },
    preview: {
      variants_one: '{{count}} Variante',
      variants_other: '{{count}} Varianten',
      noVariants: 'Keine Varianten',
      drafts_one: '{{count}} Entwurf',
      drafts_other: '{{count}} Entwürfe',
      status: {
        comingSoon_one: '{{count}} kommt bald',
        comingSoon_other: '{{count}} kommen bald',
        soldOut_one: '{{count}} ausverkauft',
        soldOut_other: '{{count}} ausverkauft',
        archived_one: '{{count}} archiviert',
        archived_other: '{{count}} archiviert',
      },
    },
    validation: {
      variantsWithoutPrice_one: '{{count}} aktive Variante hat keinen eigenen Preis.',
      variantsWithoutPrice_other: '{{count}} aktive Varianten haben keinen eigenen Preis.',
    },
  },
  productVariant: {
    title: 'Produktvariante',
    fields: {
      seo: {
        description: 'Leere Felder = vom Produkt.',
      },
      image: {
        description: 'Leer = vom Produkt.',
      },
      manufacturers: {
        description:
          'Leer = vom Produkt. Wenn gesetzt, ersetzen sie die Hersteller des Produkts (werden nicht ergänzt).',
      },
      categories: {
        description:
          'Leer = vom Produkt. Wenn gesetzt, ersetzen sie die Kategorien des Produkts (werden nicht ergänzt).',
      },
      taxCategory: {
        description: 'Leer = vom Produkt, sonst Shop-Standard.',
      },
      price: {
        description: 'Leer = vom Produkt.',
      },
      title: {
        description:
          'Leer = vom Produkt. Ein eigener Titel gilt auch in Sprachen ohne eigene Übersetzung und bestimmt die URL der Variante.',
      },
      description: {
        title: 'Beschreibung',
        description:
          'Leer = vom Produkt. Fehlt eine Sprache, gilt die Beschreibung des Produkts in dieser Sprache.',
      },
      specifications: {
        title: 'Produktdetails',
        description:
          'Leer = vom Produkt. Wenn gesetzt, ersetzen sie die Produktdetails des Produkts (werden nicht ergänzt).',
      },
      coverImage: {
        title: 'Cover-Bild',
        description:
          'Cover-Bild für diese Variant auswählen. Hat keinen Effekt, wenn die Variante eigene Bilder verwendet.',
      },
      options: {
        title: 'Optionen',
      },
      product: {
        title: 'Produkt',
      },
      bundleItems: {
        title: 'Paketprodukte',
      },
      volume: {
        title: 'Volumen',
      },
      vintage: {
        title: 'Jahrgang',
      },
      wine: {
        title: 'Wein',
      },
      weight: {
        title: 'Gewicht',
        description: 'Gewicht in Gramm. Leer = vom Produkt.',
      },
      status: {
        title: 'Status',
        options: {
          active: '🟢 Aktiv',
          comingSoon: '🟡 Kommt bald/Teaser',
          soldOut: '🔴 Ausverkauft (Sichtbar)',
          archived: '⚪ Archiviert',
        },
      },
    },
    preview: {
      variants: 'Varianten',
      bundleItems_zero: 'Keine Produkte',
      bundleItems_one: '{{count}} Produkt',
      bundleItems_other: '{{count}} Produkte',
    },
    validation: {
      priceRequired:
        'Eine aktive Variante braucht einen Preis – einen eigenen oder den des Produkts.',
      usedInActiveBundles_one:
        'Ist in einem aktiven Paket enthalten: {{names}}. Das Paket ist im Shop ausverkauft, bis es geändert wird.',
      usedInActiveBundles_other:
        'Ist in {{count}} aktiven Paketen enthalten: {{names}}. Die Pakete sind im Shop ausverkauft, bis sie geändert werden.',
      duplicateItem: 'Mehrfach enthalten: {{names}} – stattdessen die Menge erhöhen.',
      inactiveItem:
        'Das Paket ist aktiv, diese Produkte aber nicht: {{names}}. Paket auf „Ausverkauft“ stellen oder die Produkte tauschen.',
      unpricedItem:
        'Diese Produkte haben keinen Preis (nötig, um die MwSt. des Pakets aufzuteilen): {{names}}',
    },
  },
  wine: {
    title: 'Wein',
    fields: {
      vinofactWineId: {
        title: 'Vinofact-Wein',
        description: 'Verbindet dieses Produkt mit einem Vinofact Wein',
      },
      volume: {
        title: 'Volumen',
      },
      vintage: {
        title: 'Jahrgang',
        // Only with `shop.vinofact` (the field is read-only there)
        vinofactDescription:
          'Kommt aus Vinofact. Dort korrigieren und danach den Wein hier neu auswählen.',
      },
    },
  },
  productSpecification: {
    title: 'Produktdetail',
    fields: {
      label: {
        title: 'Bezeichnung',
      },
      value: {
        title: 'Wert',
      },
    },
  },
  bundleItem: {
    title: 'Paketinhalt',
    fields: {
      quantity: {
        title: 'Anzahl',
      },
      product: {
        title: 'Produktvariante',
      },
    },
    preview: {
      quantity_zero: 'Keine Produkte',
      quantity_one: '{{count}} Produkt',
      items_other: '{{count}} Produkte',
    },
  },
  category: {
    title: 'Kategorie',
    fields: {
      sortOrder: {
        title: 'Sortierung',
        description: 'Je kleiner die Zahl, desto früher wird die Kategorie angezeigt.',
      },
      parent: {
        title: 'Übergeordnete Kategorie',
      },
      filters: { title: 'Filter' },
    },
  },
  manufacturer: {
    title: 'Hersteller',
    fields: {
      name: {
        title: 'Name',
      },
      link: {
        title: 'Link',
      },
    },
  },
  textBlock: {
    title: 'Text Block',
    fields: {
      content: {
        title: 'Inhalt',
      },
      content2: {
        title: 'Inhalt 2',
        block: {
          styles: {},
        },
      },
    },
  },
  shippingMethod: {
    title: 'Versandart',
    fields: {
      deliveryTime: {
        title: 'Lieferzeit',
        description:
          'Optional, z. B. „2–4 Werktage“. Steht in der Bestellbestätigung. Bei Abholung: wie lange es dauert, bis die Bestellung abholbereit ist.',
      },
      rates: {
        title: 'Preistabelle (Gewicht)',
      },
      methodType: {
        title: 'Typ',
        options: {
          delivery: 'Versand',
          pickup: 'Abholung',
        },
      },
      packagingGroups: {
        title: 'Weinverpackung',
        description:
          'Kartonarten: welche Flaschengrößen hineinkommen und was die Kartons kosten. Beim Bestellen wird die günstigste Kombination berechnet. Flaschengrößen ohne Gruppe kommen in die Gruppe der nächstgrößeren Flasche (1 pro Platz).',
      },
      pickupFee: {
        title: 'Kosten für die Abholung',
        description: 'Auf 0 setzen, um die Abholung kostenlos zu machen.',
      },
      pickupAddress: {
        title: 'Abholadresse',
        description:
          'Wo die Bestellung abgeholt wird. Das Land bestimmt die Umsatzsteuer von Abholbestellungen.',
      },
      pickupInstructions: {
        title: 'Hinweise zur Abholung',
        description:
          'Z. B. Öffnungszeiten, „Bitte Ausweis mitbringen – Altersprüfung bei Übergabe“. Steht in der Kasse und in den Mails.',
      },
      pickupHoldDays: {
        title: 'Abholfrist (Tage)',
        description: 'Wie lange eine abholbereite Bestellung aufbewahrt wird. Leer = keine Frist.',
      },
      pickupAnnounceReady: {
        title: 'Abholbereit-Mail ankündigen',
        description:
          'Wenn die Bestellung erst vorbereitet wird: Bestätigung und Danke-Seite sagen „Wir melden uns, sobald sie zur Abholung bereit ist“. Aus = die Ware ist sofort abholbar.',
      },
      trackingUrl: {
        title: 'Link zur Sendungsverfolgung',
        description:
          'Optional. Adresse der Sendungsverfolgung des Paketdienstes, {code} steht für die Sendungsnummer, z. B. https://tracking.dpd.de/status/de_DE/parcel/{code}. Die Bestell-Mails verlinken dann jede Sendungsnummer.',
      },
      eligibleCountries: {
        title: 'Länder',
      },
    },
    preview: {
      pickup: 'Abholung',
      countries_zero: 'Keine Länder ausgewählt',
      countries_one: '{{count}} Land',
      countries_other: '{{count}} Länder',
    },
  },
  packagingGroup: {
    title: 'Kartonart',
    fields: {
      bottles: {
        title: 'Flaschen',
        description: 'Flaschengrößen, die in diese Kartons kommen.',
      },
      packages: {
        title: 'Kartons',
        description: 'Kartongrößen nach Plätzen, mit Preis.',
      },
    },
  },
  packagingGroupPackage: {
    title: 'Karton',
    fields: {
      places: {
        title: 'Plätze',
        description:
          'Wie viele Flaschen hineinpassen (Flaschen mit „Flaschen pro Platz“ > 1 teilen sich einen Platz).',
      },
      price: { title: 'Preis', description: 'Brutto-Preis' },
    },
    preview: {
      places_one: 'Karton für {{count}} Flasche',
      places_other: 'Karton für {{count}} Flaschen',
    },
  },
  packagingGroupBottle: {
    title: 'Flaschengröße',
    fields: {
      volume: { title: 'Flaschengröße' },
      perPlace: {
        title: 'Flaschen pro Platz',
        description:
          'Wie viele Flaschen dieser Größe einen Platz belegen, z. B. 2 für 0,375 l in Kartons für 0,75 l.',
      },
    },
    preview: {
      perPlace_one: '1 Flasche pro Platz',
      perPlace_other: '{{count}} Flaschen pro Platz',
    },
  },
  shippingRate: {
    title: 'Kosten',
    fields: {
      price: {
        description: 'Brutto-Preis',
      },
      maxWeight: {
        title: 'Maximales Gewicht',
        description: 'Bis zu Gewicht (kg)',
      },
    },
  },
  taxCountry: {
    title: 'Land',
    fields: {
      rules: {
        title: 'Steuersätze',
      },
      freeShippingCalculation: {
        options: {
          beforeDiscount: 'Vor Rabatt',
          afterDiscount: 'Nach Rabatt',
        },
      },
    },
    preview: {
      rules_zero: 'Keine Steuersätze ausgewählt',
      rules_one: '{{count}} Steuersatz',
      rules_other: '{{count}} Steuersätze',
    },
  },
  shopSettings: {
    title: 'Allgemeine Shop-Einstellungen',
    fields: {
      filters: { title: 'Globale Filter' },
      defaultCountry: {
        title: 'Standard Land',
        description: 'Welches Land soll beim Checkout standardmäßig verwendet werden?',
      },
      defaultTaxCategory: {
        title: 'Standard Steuerklasse',
        description: 'Falls ein Produkt keine Steuerklasse hat, wird diese verwendet.',
      },
      discountExclusions: {
        title: 'Nie rabattieren',
        description:
          'Diese Produkte bekommen keinen Artikel- oder Bestellrabatt (außer ein Rabatt setzt „Shop-Ausschlüsse ignorieren“). Gilt nicht für Versandrabatte.',
      },
      freeShippingCalculation: {
        options: {
          beforeDiscount: 'Vor Rabatt',
          afterDiscount: 'Nach Rabatt',
        },
      },
      showNonVintage: {
        title: 'Jahrgangslose Weine als „N.V.“ kennzeichnen',
        description:
          'Weine, die in Vinofact als jahrgangslos markiert sind, bekommen „N.V.“ als Jahrgang (im Shop, in der URL und auf Rechnungen). Aus: sie haben keinen Jahrgang. Gilt für Weine, die ab jetzt ausgewählt werden. Bestehende Varianten ändern sich erst, wenn der Wein dort neu ausgewählt wird.',
      },
      stockThreshold: {
        title: 'Allgemeines unteres Limit für Benachrichtigungen über den Lagerbestand',
        description:
          'Erhalte eine Benachrichtigung mit dem Lagerbestand eines Produktes unter diesem Limit.',
      },
      billingAddress: {
        title: 'Rechnungsadresse',
        description: 'Falls abweichend von der Unternehmensadresse',
      },
      bankAccount: {
        title: 'Bankdaten',
        description: 'Werden für Rechnungen verwendet',
      },
      orderNumberPrefix: {
        title: 'Bestellnummer-Präfix',
        description: 'Benutzt als Präfix der Bestellnummer, z.B. "ORD-00000001',
      },
      invoiceNumberPrefix: {
        title: 'Rechnungsnummer-Präfix',
        description: 'Benutzt als Präfix der Rechnungsnummer, z.B. "INV-00000001',
      },
      lastInvoiceNumber: {
        title: 'Letzte Rechnungsnummer',
        description:
          'Achtung! Dieser Wert wird automatisch erhöht und sollte nicht manuell geändert werden.',
      },
      shopPage: {
        title: 'Shopseite',
        description: 'Diese Seite wird als Haupseite des Shops verwendet.',
      },
      termsPage: {
        title: 'AGB',
        description: 'Diese Seite beschreibt die allgemeinen Geschäftsbedingungen.',
      },
      withdrawalPolicyPage: {
        title: 'Widerrufsbelehrung',
        description:
          'Seite mit dem Modul „Widerrufsbelehrung“ – Belehrung und Muster-Formular werden aus den Einstellungen erzeugt.',
      },
      shippingInfoPage: {
        title: 'Versand & Zahlung',
        description:
          'Seite mit dem Modul „Versand & Zahlung“. Wird am Beginn der Kasse und über dem Bestell-Button verlinkt.',
      },
      returnAddress: {
        title: 'Retourenadresse',
        description:
          'Wohin Kunden widerrufene Ware zurücksenden. Ohne Angabe wird die Rechnungsadresse verwendet.',
      },
      returnShippingBorneBy: {
        title: 'Rücksendekosten trägt',
        description:
          'Wer die Kosten der Rücksendung trägt. "Kunde" ist nur durchsetzbar, wenn in der Widerrufsbelehrung angegeben.',
        options: {
          customer: 'Kunde',
          merchant: 'Händler',
        },
      },
      returnPolicyNote: {
        title: 'Hinweis zur Rücksendung',
        description:
          'Optionaler Zusatzhinweis (z. B. „Bitte in versandgeeigneter Verpackung zurücksenden“) – erscheint neben der Widerrufsbelehrung (Seite und Bestellbestätigung) und in der Widerrufs-Bestätigung.',
      },
      withdrawalPeriodStart: {
        title: 'Beginn der Widerrufsfrist',
        description: 'Wählt den gesetzlichen Textbaustein der Widerrufsbelehrung.',
        options: {
          goods: 'Erhalt der Ware (immer eine Lieferung)',
          multipleGoods: 'Erhalt der letzten Ware (Bestellung kann in mehreren Paketen kommen)',
          partialDeliveries: 'Erhalt der letzten Teilsendung (eine Ware in mehreren Teilsendungen)',
          subscription: 'Erhalt der ersten Ware (regelmäßige Lieferung, Abo)',
        },
      },
      withdrawalExceptions: {
        title: 'Ausnahmen vom Widerrufsrecht',
        description:
          'Nur ankreuzen, was auf Waren in diesem Shop tatsächlich zutrifft – jede Auswahl wird auf der Widerrufsseite und in jeder Bestellbestätigung als „kein Widerrufsrecht“ angeführt (§ 18 FAGG). Für einen normalen Weinverkauf trifft in der Regel keine Ausnahme zu. Im Zweifel mit der WKO bzw. Rechtsberatung klären.',
        options: {
          customMade:
            'Personalisiert / nach Kundenwunsch angefertigt – z. B. gravierte Flaschen, individuelle Etiketten',
          perishable: 'Schnell verderblich – z. B. frische Lebensmittel (nicht Wein)',
          sealedHygiene:
            'Versiegelt, aus Hygienegründen nicht rückgabefähig – nur nach geöffneter Versiegelung, z. B. Kosmetik',
          mixed: 'Nach Lieferung untrennbar mit anderen Gütern vermischt – selten relevant',
          alcoholMarketPrice:
            'Subskription / En primeur – Wein zu heute fixem Preis, Lieferung frühestens 30 Tage später, Preis vom Markt abhängig',
          sealedMedia:
            'Versiegelte Ton-/Videoaufnahmen oder Software – nur nach geöffneter Versiegelung',
          newspapers: 'Zeitungen, Zeitschriften – außer Abonnements',
        },
      },
    },
    groups: {
      displays: 'Anzeigen',
      shipping: 'Versand',
      discounts: 'Rabatte',
      returns: 'Retouren',
      stock: 'Lagerbestand',
      vinofact: 'Vinofact',
      tax: 'Steuern',
      orders: 'Bestellungen',
      billing: 'Rechnungen',
    },
    preview: {},
  },
  bankAccount: {
    title: 'Bank',
    fields: {
      name: {
        title: 'Bankname',
      },
      iban: {
        title: 'IBAN',
      },
      bic: {
        title: 'BIC',
      },
    },
  },
  generatedZip: {
    title: 'ZIP-Archiv',
    noZip: 'Noch kein ZIP erzeugt',
    fields: {
      file: { title: 'Datei' },
      generatedAt: { title: 'Erzeugt am' },
    },
  },
  company: {
    title: 'Organisation',
    fields: {
      name: {
        title: 'Firmenname',
      },
      owner: {
        title: 'Firmenbesitzer',
      },
      address: {
        title: 'Adresse',
      },
      email: {
        title: 'E-Mail',
      },
      phone: {
        title: 'Telefon',
      },
      vatId: {
        title: 'UID-Nummer',
      },
      registerNumber: {
        title: 'Firmenbuchnummer',
        description: 'Nur wenn im Firmenbuch eingetragen. Erscheint in E-Mails.',
      },
      registerCourt: {
        title: 'Firmenbuchgericht',
        description: 'Nur wenn im Firmenbuch eingetragen.',
      },
    },
  },
  taxRule: {
    title: 'Regel',
    fields: {
      rate: {
        title: 'Steuersatz in %',
      },
    },
    preview: {
      rate: ' Steuersatz',
    },
  },
  taxCategory: {
    title: 'Steuerklasse',
    fields: {
      title: {
        description: 'Name der Klasse (z.b. "Standard, Alkohol, ...")',
      },
      code: {
        title: 'Code',
        description: 'Der Code wird verwendet, um die Steuerklasse zu identifizieren.',
      },
    },
    preview: {},
  },
  address: {
    title: 'Adresse',
    fields: {},
  },
  addressStrict: {
    title: 'Adresse',
    fields: {
      name: {
        title: 'Voller Name',
      },
    },
  },
  businessAddress: {
    title: 'Adresse',
    fields: {},
  },
  orderTotals: {
    title: 'Kosten',
    fieldsets: {
      vat: 'Steuern',
    },
    fields: {
      grandTotal: {
        title: 'Gesamtsumme (brutto)',
        description: 'Der vom Kunden bezahlte Endbetrag',
      },
      subtotal: {
        title: 'Zwischensumme',
        description: 'Summe aller Bestellpositionen (brutto)',
      },
      shipping: {
        title: 'Versandkosten',
      },
      discount: {
        title: 'Rabatt',
      },
      totalVat: {
        title: 'Steuern Gesamt',
        description: 'Summe aller Steuern aus Positionen und Versand',
      },
      vatBreakdown: {
        title: 'Steueraufstellung',
        description: 'Steuern gruppiert nach Steuersatz (z.B. 10% vs. 20%)',
      },
      currency: {
        title: 'Währung',
      },
    },
  },
  orderWithdrawal: {
    title: 'Widerruf',
    fields: {
      orderRef: {
        title: 'Bestellung',
        description:
          'Nicht zugeordnet: über „Bestellung zuordnen“ zuordnen oder, wenn er zu keiner Bestellung gehört, löschen – Datenschutz: höchstens 30 Tage aufbewahren.',
      },
      declaredAt: { title: 'Erklärt am' },
      status: {
        title: 'Status',
        description:
          'Nicht zugeordnet: über „Bestellung zuordnen“ zuordnen oder, wenn er zu keiner Bestellung gehört, löschen – Datenschutz: höchstens 30 Tage aufbewahren. „Erstattet“ setzt nur „Erstatten & abschließen“.',
        options: {
          unmatched: 'Nicht zugeordnet',
          received: 'Eingegangen',
          processing: 'In Bearbeitung',
          refunded: 'Erstattet',
          rejected: 'Abgelehnt',
        },
      },
      assignedAt: { title: 'Zugeordnet am' },
      name: { title: 'Name (angegeben)' },
      email: { title: 'E-Mail (angegeben)' },
      orderNumber: { title: 'Bestellnummer (angegeben)' },
      locale: { title: 'Sprache' },
      reason: { title: 'Grund / betroffene Artikel' },
      note: { title: 'Interne Notiz' },
    },
    preview: {
      title: 'Widerruf #{{orderNumber}}',
    },
  },
  order: {
    title: 'Bestellung',
    groups: {
      order: 'Bestellung',
      history: 'Statusverlauf',
      orderPayment: 'Zahlung',
      orderItems: 'Positionen',
      orderCustomer: 'Kunde',
      orderTotals: 'Kosten',
      fulfillment: 'Versand',
      orderVouchers: 'Gutscheine',
      orderDiscounts: 'Rabatte',
      orderFreeProducts: 'Geschenke',
    },
    fields: {
      orderNumber: {
        title: 'Bestellnummer',
      },
      invoiceNumber: {
        title: 'Rechnungsnummer',
      },
      status: {
        title: 'Status',
        options: {
          created: 'Erstellt',
          processing: 'In Bearbeitung',
          shipped: 'Versendet',
          delivered: 'Angekommen',
          canceled: 'Storniert',
          returned: 'Zurückgeliefert',
        },
      },
      erpAcceptedAt: {
        title: 'Von Warenwirtschaft übernommen',
        description:
          'Wann die Warenwirtschaft die Bestellung übernommen hat (wc-api, Modus „accepted“).',
      },
      orderDate: {
        title: 'Bestelldatum',
        description: 'Zeitpunkt der Bestellung (Zahlungsbeginn), steht in der Bestellbestätigung.',
      },
      payment: {
        title: 'Zahlungsart',
      },
      paymentStatus: {
        title: 'Zahlungsstatus',
        options: {
          succeeded: 'Bezahlt',
          refunded: 'Refundiert',
          partiallyRefunded: 'Teilweise refundiert',
        },
      },
      statusHistory: {
        title: 'Statusverlauf',
      },
      refunds: {
        title: 'Rückerstattungen',
      },
      paymentIntentId: {
        title: 'Stripe Payment Intent ID',
      },
      orderItems: {
        title: 'Positionen',
      },
      customer: {
        title: 'Kunde',
      },
      totals: {
        title: 'Kosten',
      },
      fulfillment: {
        title: 'Versand',
      },
    },
  },
  orderPaymentMethod: {
    title: 'Zahlungsart',
    fields: {
      type: { title: 'Typ' },
      brand: { title: 'Kartenmarke' },
      last4: { title: 'Letzte 4 Ziffern' },
      wallet: { title: 'Wallet' },
    },
  },
  orderRefund: {
    title: 'Rückerstattung',
    fields: {
      refundId: {
        title: 'Stripe-Rückerstattungs-ID',
      },
      amount: {
        title: 'Betrag (Cent)',
      },
      createdAt: {
        title: 'Zeitpunkt',
      },
      status: {
        title: 'Status',
      },
      failureReason: {
        title: 'Fehlergrund',
      },
      source: {
        title: 'Quelle',
      },
      reason: {
        title: 'Grund',
      },
    },
  },
  orderStatusHistory: {
    title: 'Statusverlauf',
    fields: {
      type: {
        title: 'Typ',
        options: {
          payment: 'Zahlung',
          fulfillment: 'Versand',
          mail: 'E-Mail',
          erp: 'Warenwirtschaft',
          system: 'System',
        },
      },
      status: {
        title: 'Status',
      },
      timestamp: {
        title: 'Zeitpunkt',
      },
      source: {
        title: 'Quelle',
      },
      note: {
        title: 'Interne Notiz',
        description: 'Wird nie an den Kunden gesendet.',
      },
      customerMessage: {
        title: 'Nachricht an den Kunden',
        description: 'Mit der Status-Email gesendet.',
      },
    },
  },
  orderCustomer: {
    title: 'Kundendaten',
    groups: {
      general: 'Allgemeines',
      billing: 'Rechnungsadresse',
      shipping: 'Versandadresse',
    },
    fields: {
      locale: {
        title: 'Sprache',
      },
      contactEmail: {
        title: 'Kontakt-Email',
      },
      supabaseId: {
        title: 'Supabase Benutzer-ID',
      },
      billingAddress: {
        title: 'Rechnungsadresse',
      },
      shippingAddress: {
        title: 'Versandadresse',
      },
    },
  },
  orderItem: {
    title: 'Bestellposition',
    fields: {
      kind: {
        title: 'Art',
      },
      variantId: {
        title: 'Varianten-ID',
      },
      productId: {
        title: 'Produkt-ID',
      },
      parentId: {
        title: 'Übergeordnete Position',
        description:
          'Bei Bundle-Unterpositionen gesetzt — verweist auf den orderItem._key des übergeordneten Bundles',
      },
      title: {
        title: 'Produkttitel',
        description: 'Bei der Bestellung gespeicherter Produkttitel',
      },
      variantTitle: {
        title: 'Variantentitel',
        description: 'Bei der Bestellung gespeicherter Variantentitel',
      },
      displayTitle: {
        title: 'Anzeigetitel',
        description:
          'Eingefrorener Anzeigetext, den der Kunde bei der Bestellung gesehen hat — verbindlich für Rechnungen, E-Mails, Bestellhistorie und WC-API. Niemals neu zusammensetzen.',
      },
      displaySubtitle: {
        title: 'Anzeige-Untertitel',
        description:
          'Eingefrorener Untertitel, den der Kunde bei der Bestellung gesehen hat (optional).',
      },
      weight: {
        title: 'Gewicht',
        description: 'Gewicht in Gramm zum Bestellzeitpunkt',
      },
      sku: {
        title: 'SKU',
      },
      quantity: {
        title: 'Menge',
      },
      price: {
        title: 'Einzelpreis',
        description: 'Einzelpreis in Cent',
      },
      vatRate: {
        title: 'Steuersatz',
        description: 'Steuersatz in Prozent, z.B. 20 für 20%',
      },
      vatAmount: {
        title: 'Steuerbetrag',
        description: 'Gesamte Steuer dieser Position in Cent (Menge × Einzelsteuer)',
      },
      discount: {
        title: 'Rabatt',
        description: 'Brutto-Rabatt auf die ganze Position (alle Stück), in Cent',
      },
      packed: {
        title: 'Verpackt',
      },
      wine: {
        title: 'Weindaten',
      },
      options: {
        title: 'Optionen',
        description: 'Eingefrorene Optionsgruppe/Wert-Paare',
      },
      bundle: {
        title: 'Bundle',
      },
    },
  },
  orderItemWine: {
    title: 'Wein',
    fields: {
      vintage: {
        title: 'Jahrgang',
      },
      volume: {
        title: 'Volumen',
        description: 'Volumen in ml',
      },
    },
  },
  orderItemBundle: {
    title: 'Bundle',
    fields: {
      itemCount: {
        title: 'Anzahl Positionen',
        description: 'Gesamtmenge aller untergeordneten Positionen',
      },
      items: {
        title: 'Inhalt',
        description:
          'Die Produkte des Pakets mit ihrem Preisanteil und MwSt.-Satz (zum Bestellzeitpunkt)',
      },
    },
  },
  orderItemBundleItem: {
    title: 'Paketprodukt',
    fields: {
      variantId: { title: 'Varianten-ID' },
      productId: { title: 'Produkt-ID' },
      title: { title: 'Titel' },
      subtitle: { title: 'Untertitel' },
      sku: { title: 'SKU' },
      quantity: { title: 'Menge', description: 'Menge pro Paket' },
      price: {
        title: 'Preisanteil',
        description:
          'Bruttoanteil an einem Paket für alle Stück zusammen, in Cent (aufgeteilt nach Einzelpreisen)',
      },
      vatRate: { title: 'MwSt.-Satz' },
      vatAmount: {
        title: 'MwSt.-Betrag',
        description: 'MwSt. im Preisanteil × Paketmenge, in Cent',
      },
      discount: {
        title: 'Rabatt',
        description: 'Anteil am Rabatt der Position (ganze Paketmenge), in Cent',
      },
    },
  },
  orderItemOption: {
    title: 'Option',
    fields: {
      groupTitle: {
        title: 'Gruppe',
      },
      optionTitle: {
        title: 'Option',
      },
    },
  },
  fulfillment: {
    title: 'Versand',
    fields: {
      methodTitle: {
        title: 'Versandart',
        description: 'Eingefrorener Titel (z.B. "DHL Express" oder "Selbstabholung")',
      },
      deliveryTime: {
        title: 'Lieferzeit',
        description: 'Eingefrorene Lieferzeit der Versandart zum Bestellzeitpunkt',
      },
      methodType: {
        title: 'Typ',
        options: {
          delivery: 'Lieferung',
          pickup: 'Abholung',
        },
      },
      shippingCost: {
        title: 'Versandkosten',
        description: 'Die dem Kunden verrechneten Versandkosten',
      },
      freeShippingReason: {
        title: 'Grund für Gratis-Versand',
        options: {
          threshold: 'Bestellwert',
          discount: 'Rabatt',
        },
      },
      taxSnapshot: {
        title: 'Versandsteuer',
      },
      method: {
        title: 'Versandart-Referenz',
        description: 'Verweis auf die ursprüngliche Konfiguration (kann sich später ändern)',
      },
      trackingCode: {
        title: 'Sendungsnummer',
      },
      pickupAddress: {
        title: 'Abholadresse',
      },
      pickupInstructions: {
        title: 'Hinweise zur Abholung',
      },
      pickupHoldDays: {
        title: 'Abholfrist (Tage)',
      },
      pickupAnnounceReady: {
        title: 'Abholbereit-Mail angekündigt',
      },
    },
  },
  vatBreakdownItem: {
    title: 'Steueraufstellung',
    fields: {
      rate: {
        title: 'Satz %',
      },
      net: {
        title: 'Nettobetrag',
      },
      vat: {
        title: 'Steuerbetrag',
      },
    },
  },
  tag: {
    title: 'Tag',
  },
  customer: {
    title: 'Kunde',
    fields: {
      customerNumber: {
        title: 'Kundennummer',
      },
      customerGroups: {
        title: 'Kundengruppen',
      },
      status: {
        title: 'Registrierungsstatus',
        options: {
          registered: 'Registriert',
          invited: 'Eingeladen',
          active: 'Aktiv',
        },
      },
      locale: {
        title: 'Sprache',
      },
    },
  },
  newsletterSubscriber: {
    title: 'Newsletter-Abonnent',
    fields: {
      email: { title: 'E-Mail' },
      locale: { title: 'Sprache' },
      status: {
        title: 'Status',
        options: {
          pending: 'Ausstehend (Bestätigung offen)',
          confirmed: 'Bestätigt',
          unsubscribed: 'Abgemeldet',
        },
      },
      source: {
        title: 'Quelle',
        options: {
          standalone: 'Newsletter-Formular',
          registration: 'Kontoregistrierung',
        },
      },
      token: { title: 'Token' },
      supabaseId: { title: 'Supabase-ID' },
      confirmedAt: { title: 'Bestätigt am' },
    },
  },
  variantOptionGroup: {
    title: 'Optionengruppe',
    fields: {
      displayMode: {
        title: 'Darstellung',
        description: 'Wie die Optionen im Shop angezeigt werden.',
        options: {
          dropdown: 'Auswahlliste',
          list: 'Liste',
        },
      },
      sortOrder: {
        title: 'Sortierung',
        description: 'Je kleiner die Zahl, desto früher wird die Option angezeigt.',
      },
    },
    preview: {
      options_one: '{{count}} Option',
      options_other: '{{count}} Optionen',
      noOptions: 'Keine Optionen',
      drafts_one: '{{count}} Entwurf',
      drafts_other: '{{count}} Entwürfe',
    },
  },
  variantOption: {
    title: 'Option',
    fields: {
      sortOrder: {
        title: 'Sortierung',
        description: 'Je kleiner die Zahl, desto früher wird die Option angezeigt.',
      },
      group: {
        title: 'Optionengruppe',
      },
    },
  },
  page: {
    title: 'Seite',
    groups: {
      page: 'Allgemeines',
    },
    fields: {
      noindex: {
        title: 'Nicht in Suchmaschinen und KI-Verzeichnissen',
        description:
          'Die Seite bleibt über ihren Link erreichbar, erscheint aber nicht in Suchmaschinen, in der Sitemap und in llms.txt. Kein Zugriffsschutz: nichts Geheimes auf solche Seiten.',
      },
    },
    preview: {
      hidden: 'Versteckt',
    },
  },
  post: {
    title: 'Post',
    groups: {
      post: 'Allgemeines',
    },
    fields: {
      publishedAt: {
        title: 'Veröffentlichungsdatum',
      },
      noindex: {
        title: 'Nicht in Suchmaschinen und KI-Verzeichnissen',
        description:
          'Der Post bleibt über seinen Link erreichbar, erscheint aber nicht in Suchmaschinen, in der Sitemap und in llms.txt. Kein Zugriffsschutz: nichts Geheimes in solche Posts.',
      },
    },
    preview: {
      hidden: 'Versteckt',
    },
  },
  blog: {
    title: 'Blog',
    groups: {
      blog: 'Allgemeines',
    },
    fields: {
      postsPerPage: {
        title: 'Einträge pro Seite',
      },
    },
  },
  link: {
    title: 'Link',
    fields: {
      href: {
        title: 'URL',
        description:
          'Für Emails "mailto:hallo@beispiel.com", für Telefonnummern "tel:+4365012345678"',
      },
      displayType: {
        title: 'Display Type',
        options: {
          text: 'Text',
          button: 'Button',
        },
      },
    },
  },
  internalLink: {
    title: 'Interne Verlinkung',
    fields: {
      reference: {
        title: 'Referenz',
      },
      displayType: {
        title: 'Anzeigetyp',
        options: {
          link: 'Link',
          button: 'Button',
        },
      },
    },
  },
  action: {
    title: 'Aktion',
    fields: {
      title: {
        title: 'Text',
      },
      internalLink: {
        title: 'Verlinkung',
      },
    },
  },
  multiColumns: {
    title: 'Spalten',
    preview: {
      columns: 'Spalte(n)',
    },
    fields: {
      headline: {
        title: 'Überschrift',
      },
      backgroundImage: {
        title: 'Hintergrundbild',
      },
      columns: {
        title: 'Spalten',
      },
    },
  },
  localeComplexPortable: {
    title: 'Inhalt',
    preview: {
      noContent: 'Keine Inhalte',
      image: 'Bild',
    },
    fields: {
      headline: {
        title: 'Überschrift',
      },
      backgroundImage: {
        title: 'Hintergrundbild',
      },
      columns: {
        title: 'Spalten',
      },
      translations: {
        title: 'Übersetzungen',
      },
    },
  },
  menu: {
    title: 'Menü',
    fields: {
      items: {
        title: 'Einträge',
      },
    },
  },
  menuItem: {
    title: 'Menüeintrag',
    fields: {
      linkType: {
        title: 'Typ',
        options: {
          internal: 'Interne Verlinkung',
          external: 'Externe Verlinkung',
          submenu: 'Untermenü',
          system: 'Systemseite',
        },
      },
      systemPage: {
        title: 'Systemseite',
        description:
          'Feste Shop-Seite, z. B. das Widerrufsformular. Ohne Titel wird der Seitenname verwendet. Der Widerrufs-Link heißt immer „Vertrag widerrufen“ (gesetzlich vorgegeben, § 13a FAGG) – ein eigener Titel wird dort ignoriert.',
        options: {
          orderWithdraw: 'Vertrag widerrufen',
        },
      },
      children: {
        title: 'Einträge',
      },
    },
    preview: {
      noUrl: 'Keine URL',
      noReference: 'Keine Referenz',
      submenuItems_zero: 'Keine Einträge',
      submenuItems_one: '{{count}} Eintrag',
      submenuItems_other: '{{count}} Einträge',
    },
  },
  navPage: {
    title: 'Seite',
    fields: {
      page: {
        title: 'Seite',
      },
    },
  },
  navLink: {
    title: 'Link',
    fields: {
      url: {
        title: 'Url',
      },
    },
  },
  settings: {
    title: 'Allgemeine Einstellungen',
    groups: {
      site: 'Webseite',
      displays: 'Anzeigen',
      notifications: 'Benachrichtigungen',
      analytics: 'Statistiken',
      company: 'Firma',
    },
    fields: {
      senderName: {
        title: 'Absendername',
        description:
          'Wird als Absender bei E-Mails an Kunden verwendet (z.B. Newsletter, Konto-Bestätigung, Bestellungen).',
      },
      senderEmail: {
        title: 'Absender-E-Mail',
        description:
          'Wird als Absenderadresse bei E-Mails an Kunden verwendet (z.B. Newsletter, Konto-Bestätigung, Bestellungen).',
      },
      shopNotificationEmail: {
        title: 'Shop-Benachrichtigungen',
        description:
          'Empfänger der Shop-Kopie von Bestellbestätigungen und Widerrufen; leer = Absender-E-Mail.',
      },
      siteTitle: {
        title: 'Seitentitel',
        description:
          'Name deiner Seite, normalerweise dein Brand- oder Firmenname. Wird im Browser-Tab, in Social-Media-Vorschauen und im Web-App-Manifest verwendet.',
      },
      siteShortDescription: {
        title: 'Kurzbeschreibung',
        description:
          'Wird als Meta-Description in Suchergebnissen verwendet, wenn keine seitenspezifische SEO-Beschreibung gesetzt ist.',
      },
      defaultShareImage: {
        title: 'Standard-Vorschaubild',
        description:
          'Wird in Social-Media-Vorschauen (og:image) verwendet, wenn weder ein seitenspezifisches SEO-Bild noch ein Seitenbild vorhanden ist. Empfohlene Größe: 1200×630px.',
      },
      homePage: {
        title: 'Startseite',
        description: 'Diese Seite wird als Startseite angezeigt',
      },
      privacyPage: {
        title: 'Datenschutzerklärung',
        description: 'Diese Seite beschreibt die Datenschutzerklärung',
      },
      mainMenus: {
        title: 'Hauptmenüs',
        description: 'Diese Menüs werden in der Hauptnavigation angezeigt',
      },
      footerMenus: {
        title: 'Fußzeilenmenüs',
        description: 'Diese Menüs werden in der Fußzeile angezeigt',
      },
      gtmId: {
        title: 'Google Tag Manager (GTM)',
        description: 'Container-ID (GTM-…). Der Tag Manager lädt erst nach der Einwilligung der Besucher (Cookie-Banner). Google Analytics 4 im Container wird vorausgesetzt.',
      },
      gtmMarketing: {
        title: 'Container enthält Werbe-Tags',
        description: 'Einschalten, wenn der Container Werbe-Tags enthält (z. B. Google Ads, Meta, OpenAI). Dann fragt der Cookie-Banner auch nach Marketing. Diese Tags brauchen im Container die Einwilligungsprüfung „ad_storage“.',
      },
      gtmAuth: {
        title: 'GTM-Umgebung: gtm_auth',
        description: 'Nur im Staging-Datensatz: lädt eine Container-Umgebung (z. B. „Staging“) statt der Live-Version. Wert aus dem Umgebungs-Snippet in GTM (Admin → Umgebungen). Zusammen mit gtm_preview ausfüllen.',
      },
      gtmPreview: {
        title: 'GTM-Umgebung: gtm_preview',
        description: 'Nur im Staging-Datensatz, z. B. „env-3“. Zusammen mit gtm_auth ausfüllen.',
      },
      company: {
        title: 'Firma',
      },
    },
  },
  customerGroup: {
    title: 'Kundengruppe',
  },
  discount: {
    title: 'Rabatt',
    groups: {
      general: 'Allgemein',
      discountValue: 'Rabatt',
      conditions: 'Bedingungen',
      combinations: 'Kombinierbar',
    },
    fields: {
      title: {
        title: 'Titel',
        description: 'Im Checkout, in den Mails und in der Bestellung angezeigt.',
      },
      description: {
        title: 'Interne Notiz',
        description:
          'Nur intern, wird nirgends angezeigt (z. B. wofür der Rabatt ist, wer ihn bekommen hat).',
      },
      enabled: {
        title: 'Aktiv',
        description:
          'Aus = gilt nicht mehr, ein eingegebener Code wird abgelehnt. Wie jede Änderung hier erst nach „Veröffentlichen“ wirksam.',
      },
      trigger: {
        title: 'Auslöser',
        description:
          'Code: gilt nur, wenn der Kunde den Code im Checkout eingibt. Automatisch: gilt ohne Code für jede Bestellung, die die Bedingungen erfüllt.',
        options: {
          code: 'Code (Kunde gibt ihn ein)',
          automatic: 'Automatisch',
        },
      },
      code: {
        title: 'Code',
        description: 'Code, den der Kunde im Checkout eingibt. Pro Bestellung höchstens ein Code.',
      },
      target: {
        title: 'Gilt für',
        description:
          'Artikel: Rabatt auf jede passende Position. Bestellung: ein Rabatt auf die Summe der passenden Positionen. Versand: erlässt die Versandkosten.',
        options: {
          items: 'Artikel',
          order: 'Bestellung',
          shipping: 'Versand',
        },
      },
      valueType: {
        title: 'Art',
        description: 'Bei „Versand“ immer „Gratis“, sonst Prozent oder fixer Betrag.',
        options: {
          percent: 'Prozent',
          fixed: 'Fixer Betrag',
          free: 'Gratis (nur Versand)',
        },
      },
      value: {
        title: 'Wert',
        description:
          'Prozent: 1–100. Fixer Betrag: Eingabe in Euro, gespeichert in Cent (5 € = 500) — bei „Artikel“ pro Stück, bei „Bestellung“ einmal.',
      },
      appliesTo: {
        title: 'Produkte',
        description:
          'Artikel/Bestellung: welche Positionen rabattiert werden. Versand: der Warenkorb muss eine passende Position enthalten. Leer = alle.',
      },
      ignoreShopExclusions: {
        title: 'Shop-Ausschlüsse ignorieren',
        description:
          'Rabattiert auch, was in den Shop-Einstellungen unter „Nie rabattieren“ steht.',
      },
      appliesToPickup: {
        title: 'Auch bei Abholung',
        description:
          'Erlässt auch die Abholgebühr. Leer = bei Codes ja, bei automatischen Rabatten nein.',
      },
      minSubtotal: {
        title: 'Mindestbestellwert',
        description: 'Brutto-Mindestbetrag, ab dem der Rabatt gilt.',
      },
      minSubtotalBasis: {
        title: 'Mindestbestellwert gemessen an',
        description:
          'Ganzer Warenkorb: alle Positionen zählen. Passende Produkte: nur die unter „Produkte“ ausgewählten.',
        options: {
          wholeCart: 'ganzem Warenkorb',
          matching: 'passenden Produkten',
        },
      },
      minQuantity: {
        title: 'Mindestmenge',
        description: 'Stück der passenden Produkte (ein Paket zählt als 1).',
      },
      validFrom: {
        title: 'Gültig ab',
        description: 'Ganzer Tag in der Shop-Zeitzone, ab 00:00. Leer = ab sofort.',
      },
      validTo: {
        title: 'Gültig bis',
        description: 'Ganzer Tag in der Shop-Zeitzone, bis 23:59. Leer = ohne Ablauf.',
      },
      maxRedemptions: {
        title: 'Maximale Einlösungen',
        description: 'Globale Obergrenze. Leer = unbegrenzt.',
      },
      maxPerEmail: {
        title: 'Maximal pro E-Mail-Adresse',
        description: 'Nur für Codes. Leer = unbegrenzt.',
      },
      combinesWith: {
        title: 'Kombinierbar mit',
        description:
          'Zwei Rabatte gelten zusammen nur, wenn jeder den Bereich des anderen erlaubt. Versand wird höchstens einmal erlassen.',
      },
      items: {
        title: 'Artikelrabatten',
      },
      order: {
        title: 'Bestellrabatten',
      },
      shipping: {
        title: 'Versandrabatten',
      },
      redemptionCount: {
        title: 'Bisherige Einlösungen',
        description: 'Zählt bezahlte Bestellungen mit diesem Rabatt; wird automatisch erhöht.',
      },
    },
    validation: {
      codeRequired: 'Code ist erforderlich',
      codeFormat: 'Nur Buchstaben, Ziffern, - und _',
      codeInUse: 'Code wird bereits verwendet',
      valueRequired: 'Wert ist erforderlich',
      valuePositive: 'Wert muss größer als 0 sein',
      percentMax: 'Prozent darf 100 nicht überschreiten',
      percentFull:
        '100 % macht die Bestellung gratis – unter 0,50 € kann der Checkout nicht kassieren',
      automaticEveryOrder:
        'Gilt für jede Bestellung – keine Produktauswahl und kein Mindestwert gesetzt',
      fixedCents: 'Fixer Betrag in ganzen Cent',
      shippingOnlyFree: 'Versandrabatte können nur „Gratis“ sein',
      freeOnlyShipping: '„Gratis“ gibt es nur für Versandrabatte',
      validToNotBeforeFrom: '"Gültig bis" darf nicht vor "Gültig ab" liegen',
      maxPerEmailCodeOnly: 'Nur für Codes möglich',
      categoryCriterionOff: 'Kriterium Kategorie ist deaktiviert und wird trotzdem ausgewertet',
      manufacturerCriterionOff:
        'Kriterium Hersteller ist deaktiviert und wird trotzdem ausgewertet',
    },
    preview: {
      badge: {
        active: '🟢 Aktiv',
        disabled: '⚪ Deaktiviert',
        expired: '🔴 Abgelaufen',
        scheduled: '🟡 Geplant',
        exhausted: '🔴 Verbraucht',
      },
      freeShipping: 'Gratisversand',
    },
  },
  productSelector: {
    title: 'Produktauswahl',
    fields: {
      include: {
        title: 'Passend',
        description: 'Eines davon genügt. Leer = alle Produkte.',
      },
      exclude: {
        title: 'Ausgenommen',
        description: 'Was hier passt, ist nie dabei.',
      },
    },
    preview: {
      all: 'Alle Produkte',
      without: 'ohne',
    },
  },
  productSelectorCriteria: {
    title: 'Kriterien',
    fields: {
      kinds: {
        title: 'Produktart',
        description: 'Alle Produkte dieser Art (z. B. alle Pakete).',
        options: {
          wine: 'Wein',
          physical: 'Physisches Produkt',
          digital: 'Digitales Produkt',
          bundle: 'Paket',
        },
      },
      categories: {
        title: 'Kategorien',
        description: 'Mit Unterkategorien. Ein Paket zählt nur mit seinen eigenen Kategorien.',
      },
      manufacturers: {
        title: 'Hersteller',
      },
      products: {
        title: 'Produkte',
        description: 'Alle Varianten des Produkts.',
      },
      variants: {
        title: 'Varianten',
        description: 'Nur einzelne Varianten, z. B. ein Jahrgang oder eine Flaschengröße.',
      },
    },
    preview: {
      kinds: 'Typ',
      categories_one: '{{count}} Kategorie',
      categories_other: '{{count}} Kategorien',
      manufacturers_one: '{{count}} Hersteller',
      manufacturers_other: '{{count}} Hersteller',
      products_one: '{{count}} Produkt',
      products_other: '{{count}} Produkte',
      variants_one: '{{count}} Variante',
      variants_other: '{{count}} Varianten',
    },
  },
  appliedDiscount: {
    title: 'Angewendeter Rabatt',
    fields: {
      discountRef: {
        title: 'Rabatt',
      },
      code: {
        title: 'Code',
      },
      title: {
        title: 'Titel',
      },
      trigger: {
        title: 'Auslöser',
        options: {
          code: 'Code',
          automatic: 'Automatisch',
        },
      },
      target: {
        title: 'Gilt für',
        options: {
          items: 'Artikel',
          order: 'Bestellung',
          shipping: 'Versand',
        },
      },
      valueType: {
        title: 'Art',
        options: {
          percent: 'Prozent',
          fixed: 'Fixer Betrag',
          free: 'Gratis',
        },
      },
      value: {
        title: 'Wert',
      },
      amount: {
        title: 'Ersparnis',
        description: 'Abgezogener Betrag in Cent (Versand: die erlassenen Versandkosten)',
      },
    },
  },
  voucher: {
    title: 'Gutschein',
    validation: {
      mustHaveDiscountOrReward: 'Gutscheine müssen einen Rabatt oder eine Belohnung enthalten.',
    },
    fields: {
      active: {
        title: 'Aktiv',
      },
      code: {
        title: 'Gutschein Code',
        description:
          'Code, der vom Benutzer eingegeben werden muss, um den Gutschein zu nutzen. Wenn kein Code verwendet wird, wird der Gutschein automatisch angewendet.',
      },
      autoApply: {
        title: 'Automatisch anwenden',
        description:
          'Der Gutschein wird automatisch angewendet, falls alle Bedingungen erfüllt sind.',
      },
      discountType: {
        title: 'Ermässigungstyp',
        options: {
          none: 'Keiner',
          fixed: 'Fixer Betrag',
          percentage: 'Prozentueller Betrag',
        },
      },
      discountFixed: {
        title: 'Wert',
        description: 'Der Gutscheinbetrag wird vom Warenkorb abgezogen.',
      },
      discountPercentage: {
        title: 'Prozentsatz',
        description: 'Der Prozentsatz wird vom Warenkorb abgezogen.',
      },
      stackable: {
        title: 'Stapelbar',
        description: 'Kann mit anderen Gutscheinen zusammen verwendet werden.',
      },
      validFrom: {
        title: 'Gültig ab',
      },
      validUntil: {
        title: 'Gültig bis',
      },
      customerGroups: {
        title: 'Kundengruppen',
        description: 'Auf spezifische Kundengruppen beschränken.',
      },
      newCustomersOnly: {
        title: 'Nur für neue Kunden',
      },
      registeredCustomersOnly: {
        title: 'Nur für registrierte Kunden',
      },
      conditions: {
        title: 'Bedingungen',
      },
      rewards: {
        title: 'Belohnungen',
        product: {
          title: 'Produkt',
        },
        quantity: {
          title: 'Menge',
        },
      },
    },
  },
  voucherCondition: {
    title: 'Gutschein-Bedingung',
    fields: {
      type: {
        title: 'Bedingungstyp',
        options: {
          product: 'Spezifisches Produkt',
          category: 'Produktkategorie',
          totalValue: 'Mindestwert des Warenkorbs',
          quantity: 'Mindestmenge',
          userStatus: 'Kundenstatus',
        },
      },
      product: {
        title: 'Produkt',
      },
      category: {
        title: 'Kategorie',
      },
      minValue: {
        title: 'Mindestwert des Warenkorbs',
      },
      minQuantity: {
        title: 'Mindestmenge',
      },
      userStatus: {
        title: 'Kundenstatus',
        options: {
          registeredCustomer: 'Registrierter Kunde',
          newCustomer: 'Neuer Kunde',
        },
      },
      messages: {
        productRequired: 'Ein Produkt muß ausgewählt werden',
        categoryRequired: 'Eine Kategory muß ausgewählt werden',
        minValueRequired: 'Der Mindestwert muß gesetzt werden',
        quantityRequired: 'Die Mindestanzahl muß gesetzt werden',
        userStatusRequired: 'Der Kundenstatus muß ausgewählt werden',
      },
    },
  },
  seo: {
    title: 'SEO',
    fields: {
      metaTitle: {
        title: 'Meta-Titel',
        description: 'Titel für Suchmaschinen und Browser',
      },
      metaDescription: {
        title: 'Meta-Beschreibung',
        description: 'Beschreibung für Suchmaschinen',
      },
      shareTitle: {
        title: 'Share-Titel',
        description: 'Titel für soziale Netzwerke. Wenn leer, wird der Meta-Titel verwendet',
      },
      shareDescription: {
        title: 'Share-Beschreibung',
        description:
          'Beschreibung für soziale Netzwerke. Wenn leer, wird die Meta-Beschreibung verwendet',
      },
      shareImage: {
        title: 'Share-Bild',
        description: 'Empfohlene Bildgröße: 1200x630px (PNG oder JPG)',
      },
    },
  },

  carousel: {
    title: 'Karussell',
    preview: {
      slides_zero: 'Keine Bilder',
      slides_one: '{{count}} Bild',
      slides_other: '{{count}} Bilder',
    },
    fields: {
      slides: {
        title: 'Bilder',
      },
      autoplay: {
        title: 'Autoplay',
      },
      autoplayDelay: {
        title: 'Autoplay-Verzögerung',
        description: 'Nächstes Bild wird nach den angegebenen Sekunden angezeigt.',
      },
      loop: {
        title: 'Wiederholen',
      },
      fade: {
        title: 'Fade',
        description: 'Fade-Animationen anstatt Bewegung beim Wechsel der Slides.',
      },
      preload: {
        title: 'Vorladen',
        description:
          'Erstes Bild vorladen - aktivieren, wenn das Karussell beim Laden der Seite sichtbar ist.',
      },
    },
  },
  categoryList: {
    title: 'Kategorienliste',
    fields: {
      title: { title: 'Titel' },
      categories: { title: 'Kategorien' },
    },
    preview: {
      categories_zero: 'Keine Kategorien',
      categories_one: '{{count}} Kategorie',
      categories_other: '{{count}} Kategorien',
    },
  },
  productList: {
    title: 'Produktliste',
    fields: {
      title: { title: 'Titel' },
      filters: { title: 'Filter' },
      products: { title: 'Produkte' },
    },
    wineFieldFilter: {
      title: 'Wein-Filter',
      fields: {
        field: {
          title: 'Feld',
          options: {
            vintage: 'Jahrgang',
            varietal: 'Rebsorte',
            color: 'Farbe',
            classification: 'Klassifikation',
            qualityGrade: 'Qualitätsstufe',
            volume: 'Flaschengröße',
          },
        },
      },
    },
    productFieldFilter: {
      title: 'Produkt-Filter',
      fields: {
        field: {
          title: 'Feld',
          options: {
            price: 'Preis',
            category: 'Kategorie',
          },
        },
      },
    },
    preview: {
      filter: 'Filter',
      filters_zero: 'Keine Filter',
      filters_one: '{{count}} Filter',
      filters_other: '{{count}} Filter',
      product: 'Produkt',
      products_zero: 'Keine Produkte',
      products_one: '{{count}} Produkt',
      products_other: '{{count}} Produkte',
    },
  },
  productVariantList: {
    title: 'Produktvariantenliste',
    fields: {
      title: { title: 'Titel' },
      products: { title: 'Varianten' },
    },
    preview: {
      products_zero: 'Keine Varianten',
      products_one: '{{count}} Variante',
      products_other: '{{count}} Varianten',
    },
  },
  withdrawalPolicyModule: {
    title: 'Widerrufsbelehrung (automatisch)',
  },
  shippingInfoModule: {
    title: 'Versand & Zahlung (automatisch)',
    fields: {
      paymentInfo: {
        title: 'Zahlungsarten',
        description:
          'Text zu den Zahlungsarten (z. B. „Sie können per Kreditkarte, Apple Pay oder Google Pay bezahlen.“). Muss zu den in Stripe aktivierten Zahlungsarten passen. Leerzeilen trennen Absätze. Leer = kein Abschnitt „Zahlung“.',
      },
    },
  },
  privacyPolicyModule: {
    title: 'Datenschutzerklärung (automatisch)',
    fields: {
      extraSections: {
        title: 'Zusätzliche Abschnitte',
        description:
          'Nur für Datenverarbeitung, die der Shop nicht selbst kennt: jeder externe Dienst, der auf einer Seite eingebunden ist (z. B. Karte, Video, Formular eines Drittanbieters). Je Dienst: Anbieter mit Anschrift, welche Daten, Zweck, Rechtsgrundlage und ggf. Übermittlung in Drittländer.',
      },
      dpoContact: {
        title: 'Datenschutzbeauftragte:r',
        description: 'Kontakt, nur falls eine:r bestellt ist. Leer = kein Hinweis.',
      },
    },
  },
  privacyPolicySection: {
    title: 'Abschnitt',
    fields: {
      heading: { title: 'Überschrift' },
      text: { title: 'Text', description: 'Leerzeilen trennen Absätze.' },
    },
  },
  youtube: {
    title: 'YouTube',
    fields: {
      url: {
        title: 'Url',
        description: 'YouTube Video URL oder ID',
      },
      showControls: {
        title: 'Steuerleiste anzeigen',
      },
      start: {
        title: 'Starten bei',
        description: 'Video an bestimmtem Zeitpunkt starten (in Sekunden)',
      },
      autoload: {
        title: 'Automatisch laden',
        description: 'Video automatisch laden, wenn es sichtbar wird',
      },
      autopause: {
        title: 'Automatisch pausieren',
        description: 'Video automatisch pausieren, wenn es nicht mehr sichtbar ist',
      },
    },
  },

  localeBlock: {
    title: 'Lokalisierter Block',
    translations: {
      title: 'Übersetzungen',
    },
  },
  localeImage: {
    title: 'Bild (Mehrsprachig)',
  },
  localeAltImage: {
    title: 'Bild',
  },
  baseImage: {
    title: 'Bild',
  },
  localeString: {
    title: 'Lokalisierter Text',
    translations: {
      title: 'Übersetzungen',
    },
    validations: {
      allExist: 'Alle Lokalisierungen müssen vorhanden sein.',
    },
  },
  localeSlug: {
    title: 'Lokalisierter URL-Name',
    translations: {
      title: 'Übersetzungen',
    },
  },
}
