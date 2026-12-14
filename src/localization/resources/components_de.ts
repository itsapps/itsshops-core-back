/* eslint-disable @typescript-eslint/naming-convention, camelcase */
export default {
  productCreatorTool: {
    advanced: 'Erweitert',
    tax: {
      shopDefault: 'Leer = Shop-Standard: {{title}}',
      noShopDefault: 'Leer = Shop-Standard (in den Shop-Einstellungen ist keiner gesetzt)',
    },
    reasons: {
      label: 'Noch nicht möglich, weil:',
      title: 'Produktname fehlt',
      noVariant: 'Keine Variante gewählt',
      priceMissing: 'Preis fehlt für {{label}} (oder Produktpreis setzen)',
      priceMissingExisting: 'Preis fehlt für {{label}} (das Produkt hat keinen Preis)',
      bundleNoItems: '{{label}} enthält keine Produkte',
      noWineCell: 'Keine Flasche in der Tabelle angekreuzt',
      stockInvalid: '{{label}}: Lagerstand muss leer oder eine ganze Zahl ab 0 sein',
      bundleQuantity: '{{label}}: Menge muss eine ganze Zahl ab 1 sein',
    },
    extras: {
      stockHint: 'Leer = unbegrenzt (nicht 0).',
      stockInvalid: 'Eine ganze Zahl ab 0, oder leer für unbegrenzt.',
    },
    summary: {
      label: 'Diese Varianten werden angelegt',
      create_one: 'Wird angelegt: 1 Produkt, 1 Variante',
      create_other: 'Wird angelegt: 1 Produkt, {{count}} Varianten',
      createWine_one: 'Wird angelegt: 1 Wein, 1 Flasche',
      createWine_other: 'Wird angelegt: 1 Wein, {{count}} Jahrgänge & Flaschen',
      add_one: 'Wird hinzugefügt: 1 Variante zu {{title}}',
      add_other: 'Wird hinzugefügt: {{count}} Varianten zu {{title}}',
      noPrice: 'kein Preis',
      comingSoon: 'kommt bald',
    },
    inherited: {
      price: '{{price}} vom Produkt',
      taxProduct: 'Leer = vom Produkt: {{title}}',
      taxShopDefault: 'Leer = Shop-Standard: {{title}}',
      taxNone: 'Leer = Shop-Standard (keiner gesetzt)',
    },
    duplicates: {
      title: 'Gibt es das schon?',
      announce: 'Hinweis: ein ähnliches Produkt gibt es schon.',
      createAnyway: 'Anlegen ist trotzdem möglich.',
      sameName: 'Ein Produkt mit diesem Namen gibt es schon:',
      wineExact: '{{wine}} ({{volumes}}) ist schon in',
      wineLike: 'Gibt es schon:',
      addVintagesThere: '— Jahrgänge dort hinzufügen?',
    },
    productSection: {
      title: 'Produkt',
      titleWine: 'Wein',
      description: 'Name und Standardwerte für alle Varianten dieses Produkts.',
      descriptionWine: 'Name und Standardwerte für alle Jahrgänge & Flaschen dieses Weins.',
    },
    wine: {
      sectionTitle: 'Jahrgänge & Flaschen',
      sectionDescription:
        'Wein aus VinoFact wählen, dann in der Tabelle die Flaschen ankreuzen, die angelegt werden sollen.',
      detailsTitle: 'Preise & Details der angekreuzten Flaschen',
      detailsDescription: 'Leer = Wert vom Produkt.',
      noCellYet:
        'Noch keine Flasche angekreuzt — oben in der Tabelle ankreuzen, was angelegt werden soll.',
      loadingWines: 'Weine werden aus VinoFact geladen…',
      pickFirst: 'Wein aus VinoFact',
      pickFirstHint:
        'Die Tabelle zeigt danach alle Jahrgänge mit diesem Namen; weitere Weine lassen sich hinzufügen.',
      titleFromVinofact: 'Aus VinoFact übernommen',
      titleFromWineLater: 'Leer lassen: wird aus dem Wein unten übernommen. Oder selbst eintragen.',
      pickFirstHintTitle:
        'Der Weinname wird als Produkttitel übernommen (änderbar). Die Tabelle zeigt danach alle Jahrgänge mit diesem Namen; weitere Weine lassen sich hinzufügen.',
      titleSuggestion: 'Vorschlag aus VinoFact: {{title}}',
      restoreSuggestion: 'Vorschlag übernehmen',
      gridCaption: 'Jahrgänge und Flaschengrößen',
      wineColumn: 'Jahrgang',
      removeColumn: 'Entfernen',
      cellLabel: '{{wine}}, {{volume}}',
      cellLabelExisting: '{{wine}}, {{volume}} (gibt es schon)',
      gridEmpty: 'Keine Weine in der Tabelle — füge unten einen hinzu.',
      gridLegend: 'Ausgegraut angehakt = gibt es schon.',
      showOlder: 'Ältere Jahrgänge zeigen ({{count}})',
      hideOlder: 'Ältere Jahrgänge ausblenden',
      addWine: 'Weiteren Wein hinzufügen',
      addVolume: 'Flaschengröße hinzufügen',
    },
    addVariants: {
      productPrice: 'Produktpreis: {{price}}',
      noProductPrice: 'Kein Produktpreis — jede Variante braucht einen eigenen Preis',
      productTax: 'Steuerkategorie: {{title}}',
      shopDefaultTax: 'Steuerkategorie: Shop-Standard ({{title}})',
      noTax: 'Steuerkategorie: Shop-Standard (keiner gesetzt)',
      added_one: 'Eine Variante hinzugefügt.',
      added_other: '{{count}} Varianten hinzugefügt.',
      publishFirst: 'Erst das Produkt veröffentlichen',
    },
    a11y: {
      removeRow: '{{label}} entfernen',
      clearWine: 'Wein {{title}} abwählen',
      removeItem: '{{label}} entfernen',
      removeWine: '{{title}} aus der Tabelle entfernen',
    },
    errors: {
      loadData: 'Daten konnten nicht geladen werden',
      loadOptionGroups: 'Optionengruppen konnten nicht geladen werden',
      loadVariants: 'Varianten konnten nicht geladen werden',
      loadProduct: 'Produkt konnte nicht geladen werden',
      productNotFound: 'Produkt nicht gefunden.',
      unknownKind: 'Unbekannte Produktart.',
      missingProductId: 'Produkt-ID fehlt.',
      loadExisting: 'Vorhandene Produkte konnten nicht geprüft werden',
    },
    bundle: {
      vatFromItems:
        'Die MwSt. wird aus den enthaltenen Produkten übernommen (Preis aufgeteilt nach ihren Einzelpreisen).',
    },
    name: 'produkt-manager',
    title: 'Produktmanager',
    subtitle: 'Produkte und Varianten erstellen in einem Schritt',
    sections: {
      variants: {
        title: 'Varianten',
        count_one: '{{count}} Variante',
        count_other: '{{count}} Varianten',
      },
    },
    placeholders: {
      productTitle: {
        wine: 'z.B. Grüner Veltliner',
        physicalDigital: 'z.B. T-Shirt',
        bundle: 'z.B. Geburtstagspacket',
      },
      productPrice: 'z.B. 12,90',
    },
    messages: {
      productCreated: {
        title: 'Produkt erstellt',
        open: 'Produkt öffnen',
        description_one: '{{title}} mit einer Variante.',
        description_other: '{{title}} mit {{count}} Varianten.',
      },
      variantsAdded: {
        title: 'Varianten hinzugefügt',
        description_one: 'Eine Variante zu {{title}} hinzugefügt.',
        description_other: '{{count}} Varianten zu {{title}} hinzugefügt.',
      },
      productCreatedFail: {
        title: 'Fehler beim Erstellen des Produkts',
      },
      variantExists: 'Diese Variante existiert bereits.',
      combinations: {
        warning: '⚠️ {{count}} Varianten — bist Du sicher?',
      },
    },
    lastCreated: 'Zuletzt angelegt: {{title}}',
    submit_zero: 'Produkt erstellen',
    submit_one: 'Produkt erstellen',
    submit_other: 'Produkt mit {{count}} Varianten erstellen',
    submitWine_zero: 'Wein anlegen',
    submitWine_one: 'Wein mit einer Flasche anlegen',
    submitWine_other: 'Wein mit {{count}} Jahrgängen & Flaschen anlegen',
    submitAdd_zero: 'Varianten hinzufügen',
    submitAdd_one: 'Eine Variante hinzufügen',
    submitAdd_other: '{{count}} Varianten hinzufügen',
    submitAddWine_zero: 'Jahrgänge & Flaschen hinzufügen',
    submitAddWine_one: 'Eine Flasche hinzufügen',
    submitAddWine_other: '{{count}} Jahrgänge & Flaschen hinzufügen',
    submitting: 'Produkt wird erstellt...',
    submittingAdd: 'Varianten werden hinzugefügt...',
    addVariantButton: {
      add: 'Variante hinzufügen',
    },
    combinations: {
      options: 'Eigenschaften',
      loadingOptions: 'Optionen werden geladen...',
      preview: 'Varianten-Vorschau — {{enabledCount}} von {{totalCount}}',
      noOptionGroups:
        'Keine Optionengruppen gefunden. Erstelle zuerst welche in der Optionengruppen-Liste.',
      noOptions: 'Keine Optionen in dieser Gruppe vorhanden',
    },
  },
  vinofact: {
    notInitialized: {
      title: 'Vinofact-Client nicht initialisiert.',
      description:
        'Prüfe die Shop-Features in der Konfiguration oder bitte eine Administratorin / einen Administrator, die Integrations-Einstellungen einzutragen.',
    },
    winesLoadedError: {
      title: 'Vinofact Weine konnten nicht geladen werden.',
    },
    importFailed: {
      title: 'Flaschenbilder konnten nicht übernommen werden',
    },
    bottleImage: {
      import: 'Flaschenbild aus VinoFact übernehmen',
      reimport: 'Flaschenbild neu aus VinoFact übernehmen',
      confirm: {
        title: 'Flaschenbild neu übernehmen?',
        text: 'Das Flaschenbild aus VinoFact ersetzt das aktuelle Bild; Zuschnitt und Fokuspunkt werden zurückgesetzt. Vorhandene Alt-Texte bleiben erhalten — um den Alt-Text aus VinoFact zu übernehmen, leere das Alt-Text-Feld vorher.',
        confirm: 'Ersetzen',
        cancel: 'Abbrechen',
      },
      imported: 'Flaschenbild aus VinoFact übernommen',
      noImage: 'Kein Flaschenbild in VinoFact',
      noImageDescription: 'VinoFact hat für diesen Wein kein Flaschenbild.',
      failed: 'Flaschenbild konnte nicht übernommen werden',
    },
    nonVintage: {
      title: 'Im Shop nicht unterscheidbar',
      announce: 'Hinweis: zwei jahrgangslose Weine mit derselben Flaschengröße.',
      line: '{{wine}} und {{other}} — {{volume}}: beide ohne Jahrgang (N.V.) bei derselben Flaschengröße.',
      hint: 'Bestehende Variante auf den neuen Wein umstellen, statt eine zweite anzulegen.',
      variantLine:
        'Im Shop nicht unterscheidbar: {{volume}} gibt es schon mit einem anderen jahrgangslosen Wein ({{other}}). Bestehende Variante auf den neuen Wein umstellen:',
      openVariant: 'Bestehende Variante öffnen',
    },
    bottleImages: {
      action: 'Flaschenbilder aus VinoFact übernehmen',
      running: 'Flaschenbilder werden übernommen…',
      notPublished: 'Erst verfügbar, wenn das Produkt veröffentlicht ist.',
      allHaveImage: 'Alle Varianten haben schon ein Bild',
      summaryTitle: 'Flaschenbilder aus VinoFact',
      summary: '{{imported}} übernommen, {{noImage}} ohne Bild in VinoFact, {{failed}} Fehler',
      checkbox: 'Flaschenbilder aus VinoFact übernehmen',
    },
  },

  fields: {
    product: 'Produkt',
    productVariant: 'Produktvariante',
  },
  ui: {
    dialog: {
      confirm: 'Bestätigen',
      cancel: 'Abbrechen',
    },
    actions: {
      create: 'Erstellen',
      update: 'Aktualisieren',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      remove: 'Entfernen',
      save: 'Speichern',
      add: 'Hinzufügen',
      edit: 'Bearbeiten',
      optionalNote: 'Optionale Notiz',
    },
    errors: {
      failedToLoad: 'Fehler beim Laden der Daten: {{errorMessage}}',
    },
    defaults: {
      noTitle: 'Ohne Titel',
    },
  },
  product: {
    deleteNotAllowedVariantsExist:
      'Produkt kann nicht gelöscht werden, weil es mit Varianten verknüpft ist.',
  },
  productVariant: {
    publishNotAllowedButByGenerating: 'Produktvarianten können nur in Produkten generiert werden.',
    setInactiveNotAllowedReferencesExist:
      'Produktvariante kann nicht deaktiviert werden, weil sie in anderen Dokumenten referenziert ist.',
  },
  variants: {
    generate: 'Varianten generieren',
    coverImage: {
      select: 'Cover-Bild auswählen',
      remove: 'Auswahl entfernen',
    },
    deleteSingle: {
      title: 'Variante entfernen',
      confirm: 'Variante wirklich löschen?',
    },
    deleteAll: {
      title: 'Alle Varianten entfernen',
      confirm: 'Varianten wirklich löschen?',
    },
    selectProductNumber:
      'Bitte gib dem Produkt eine Produktnummer, um dafür Varianten zu generieren.',
    couldNotDeleteAll:
      'Eine oder mehrere Varianten konnten nicht gelöscht werden, weil sie in Verwendung sind.',
  },
  optionsGroups: {
    addOption: 'Option hinzufügen',
    confirmDelete: 'Option wirklich löschen?',
    deleteErrorMessage:
      'Option kann nicht gelöscht werden, weil sie in einer oder mehreren Produktvarianten verwendet wird.',
    groupDeleteNotAllowedOptionsExist:
      'Optionengruppe kann nicht gelöscht werden, weil sie Optionen enthält.',
    couldNotDeleteOption:
      'Option konnte nicht gelöscht werden, weil sie in einer oder mehreren Produktvarianten verwendet wird.',
    defaults: {
      title: 'Neue Option',
    },
  },
  categories: {
    deleteNotAllowedSubcategoriesExist:
      'Kategorie kann nicht gelöscht werden, weil sie Unterkategorien enthält.',
  },
  order: {
    payment: {
      title: 'Zahlungsart',
      types: {
        card: 'Karte',
        eps: 'EPS',
        klarna: 'Klarna',
        paypal: 'PayPal',
        sepa_debit: 'SEPA-Lastschrift',
        sofort: 'Sofortüberweisung',
        giropay: 'Giropay',
        bancontact: 'Bancontact',
        ideal: 'iDEAL',
        twint: 'TWINT',
        link: 'Link',
      },
      wallets: {
        apple_pay: 'Apple Pay',
        google_pay: 'Google Pay',
        link: 'Link',
        samsung_pay: 'Samsung Pay',
      },
    },
    shipping: 'Versand',
    pickup: 'Abholung',
    pickupDeadline: 'Abholen bis {{date}}',
    pickupOverdue: 'Abholfrist abgelaufen am {{date}}',
    billingAddress: 'Rechnungsadresse',
    items: 'Produkte',
    freeProducts: 'Gratis Produkte',
    vouchers: 'Gutscheine',
    voucher: {
      notFound: 'Gutschein existiert nicht mehr',
    },
    discounts: {
      title: 'Rabatte',
      code: 'Code',
      automatic: 'Automatisch',
      freeShipping: 'Gratisversand',
      alreadyFree: 'Versand war bereits kostenlos',
      afterDiscount: 'nach Rabatt {{amount}}',
    },
    discount: 'Ermäßigung',
    contactEmail: 'Kontakt E-Mail',
    total: 'Gesamtsumme',
    subtotal: 'Zwischensumme',
    trackingNumber: 'Sendungsnummer',
    packaging: 'Verpackung',
    pack: '{{packSize}}er',
    loading: 'Lade Bestellung...',
    orderNumber: 'Bestellnummer',
    invoiceNumber: 'Rechungsnummer',
    vatRate: '{{vatRate}}% MwSt',
    shippingVat: 'davon {{vatRate}}% MwSt',
    freeShippingReason: {
      threshold: 'Versandkostenfrei ab Bestellwert',
      discount: 'Versandkostenfrei durch Rabatt',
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
      // Pickup orders: `shipped` = ready for pickup, `delivered` = collected.
      pickupOptions: {
        shipped: 'Abholbereit',
        delivered: 'Abgeholt',
      },
    },
    paymentStatus: {
      title: 'Zahlungsstatus',
      options: {
        succeeded: 'Bezahlt',
        refunded: 'Refundiert',
        partiallyRefunded: 'Teilweise refundiert',
      },
    },
    erpAccepted: 'In der Warenwirtschaft übernommen am {{date}}',
    statusHistory: {
      name: 'Statusverlauf',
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
      erpStatus: {
        accepted: 'Übernommen',
      },
      systemStatus: {
        discountsMigrated: 'Format migriert',
      },
      source: {
        admin: 'Studio',
        stripe: 'Stripe',
        'wc-api': 'Warenwirtschaft',
        system: 'Automatisch',
      },
      note: 'Interne Notiz',
      customerMessage: 'Nachricht an den Kunden',
    },
    withdrawals: {
      title: 'Widerrufe',
      status: {
        unmatched: 'Nicht zugeordnet',
        received: 'Eingegangen',
        processing: 'In Bearbeitung',
        refunded: 'Erstattet',
        rejected: 'Abgelehnt',
      },
      refundBy: 'Erstattung bis {{date}}',
      overdueSince: 'Überfällig seit {{date}}',
    },
    refunds: {
      title: 'Rückerstattungen',
      refunded: 'Erstattet',
      remaining: 'Offen',
      source: {
        studio: 'Studio',
        stripe: 'Stripe-Dashboard',
      },
      status: {
        pending: 'Ausstehend',
        failed: 'Fehlgeschlagen',
        canceled: 'Abgebrochen',
        requires_action: 'Aktion erforderlich',
      },
    },
  },
  actions: {
    order: {
      sendMail: 'Kundenemail senden',
      sending: 'Email wird versendet ...',
      error: 'Fehler beim Versenden der Kundenmail: {{message}}',
      sendMailSuccess: 'Email erfolgreich versendet',
      internalNote: 'Interne Notiz',
      internalNoteHint:
        'Optional – wird nur im Statusverlauf gespeichert, nie an den Kunden gesendet',
      customerMessage: 'Nachricht an den Kunden',
      customerMessageHint:
        'Optional – erscheint in der Email unter dem Standardtext (max. {{max}} Zeichen)',
      mailTypes: {
        orderConfirmation: 'Bestellbestätigung',
        orderProcessing: 'In Bearbeitung',
        orderInvoice: 'Rechnung',
        orderShipping: 'Versendet',
        orderDelivered: 'Angekommen',
        orderReturned: 'Zurückgeliefert',
        orderCanceled: 'Storniert',
        orderRefunded: 'Refundiert',
        orderRefundedPartially: 'Teilweise refundiert',
        // history only (withdrawal receipt, core-front) — not offered in "Send mail"
        withdrawalReceipt: 'Widerruf erhalten',
      },
      pickupMailTypes: {
        orderShipping: 'Abholbereit',
        orderDelivered: 'Abgeholt',
      },
      updateStatus: {
        title: 'Status aktualisieren',
        refundAmount: 'Rückerstattungsbetrag eingeben',
        refundAmountLabel: 'Rückerstattungsbetrag (€)',
        enterAmountBelowRemaining:
          'Bitte geben Sie einen Betrag unter dem offenen Betrag von {{remaining}} ein — für den ganzen Rest „Refundiert“ wählen',
        notifyCustomer: 'Kunde benachrichtigen',
        trackingCodeHint: 'Optional – wird in der Versandbestätigung angezeigt',
        openWithdrawal:
          'Diese Bestellung hat einen offenen Widerruf – die Erstattung dort durchführen („Erstatten & abschließen“ schließt auch den Widerruf ab).',
        openWithdrawalLink: 'Zum Widerruf',
        success: 'Status „{{status}}“ gesetzt',
        successMailed: 'Status „{{status}}“ gesetzt – Kunde benachrichtigt',
      },
      sendMailDialog: {
        title: 'Email senden',
        selectMailType: 'Email-Typ auswählen',
        attachInvoice: 'Rechnungs-PDF anhängen',
        send: 'Senden',
        noStoredRefund:
          'Für diese Bestellung ist keine Rückerstattung gespeichert — die Email kann keinen Betrag nennen.',
        notFullyRefunded:
          'Die Bestellung ist nicht vollständig erstattet ({{refunded}} von {{total}}) — bitte die Email zur Teilrückerstattung senden.',
      },
    },
    orderWithdrawal: {
      create: {
        title: 'Widerruf erfassen',
        declaredAt: 'Erklärt am',
        declaredAtHint: 'Datum, an dem der Widerruf eingegangen ist',
        declaredAtInvalid:
          'Datum eingeben, an dem der Widerruf eingegangen ist – nicht in der Zukunft',
        reason: 'Grund / betroffene Artikel (optional)',
        notify: 'Bestätigungs-E-Mail an Kunden senden',
        error: 'Widerruf konnte nicht erstellt werden',
        alreadyOpen: 'Für diese Bestellung existiert bereits ein offener Widerruf',
        success: 'Widerruf erfasst',
        successMailed: 'Widerruf erfasst – Bestätigung an {{email}} gesendet',
      },
      assign: {
        title: 'Bestellung zuordnen',
        suggestions: 'Mögliche Bestellungen',
        noSuggestions: 'Keine Bestellung passt zu den Angaben – unten suchen.',
        select: 'Auswählen',
        searchLabel: 'Bestellnummer oder E-Mail',
        search: 'Suchen',
        results: '{{count}} Bestellung(en) gefunden',
        noResults: 'Keine Bestellung gefunden',
        picked: 'Zuordnen zu Bestellung #{{orderNumber}}',
        notify: 'Bestätigung an die E-Mail der Bestellung senden ({{email}})',
        notifyBoth:
          'Bestätigung an die E-Mail der Bestellung ({{email}}) und an die beim Widerruf angegebene Adresse ({{submitted}}) senden',
        matches: 'Passt: {{fields}}',
        match: { orderNumber: 'Bestellnummer', email: 'E-Mail', name: 'Name' },
        success: 'Bestellung #{{orderNumber}} zugeordnet',
        successMailed: 'Bestellung #{{orderNumber}} zugeordnet – Bestätigung an {{email}} gesendet',
      },
      unassign: {
        title: 'Zuordnung aufheben',
        confirm:
          'Den Widerruf von Bestellung #{{orderNumber}} lösen? Er ist dann wieder „Nicht zugeordnet“ und kann der richtigen Bestellung zugeordnet werden.',
        noteLine: 'Zuordnung zu #{{orderNumber}} aufgehoben, {{date}}',
        success: 'Zuordnung zu #{{orderNumber}} aufgehoben',
      },
      changedMeanwhile: 'Der Widerruf wurde inzwischen geändert – Dialog schließen und neu öffnen',
      deleteOnlyUnmatched: 'Nur nicht zugeordnete Widerrufe können gelöscht werden.',
      notifyError: 'Gespeichert, aber die E-Mail konnte nicht gesendet werden',
      recipientsBoth: '{{first}} und {{second}}',
      resend: {
        title: 'Bestätigung erneut senden',
        confirm: 'Die Widerrufsbestätigung erneut an {{email}} senden?',
        confirmBoth:
          'Die Widerrufsbestätigung erneut an die Adresse der Bestellung ({{email}}) und an die beim Widerruf angegebene Adresse ({{submitted}}) senden?',
        send: 'Senden',
        success: 'Bestätigungs-E-Mail gesendet',
        error: 'E-Mail konnte nicht gesendet werden',
      },
      resolve: {
        title: 'Erstatten & abschließen',
        alreadyRefunded:
          'Die Bestellung ist bereits erstattet. Damit wird der Widerruf abgeschlossen.',
        choiceLegend: 'Erstattung',
        full: 'Vollständig (Rest {{amount}})',
        partial: 'Teilweise',
        partialHint: 'Der Widerruf wird abgeschlossen; der Rest wird nicht erstattet.',
        closeOnly: 'Nur abschließen ({{amount}} bereits erstattet, keine weitere Erstattung)',
        markReturned: 'Ware ist zurück (Bestellung → „Retourniert“)',
        successRefund: '{{amount}} erstattet, Widerruf abgeschlossen',
        successClosed: 'Widerruf abgeschlossen',
        notify: 'Erstattungsbestätigung per E-Mail senden',
        closeFailed:
          'Die Bestellung ist aktualisiert, aber der Widerruf konnte nicht abgeschlossen werden ({{message}}) – nochmals „Erstatten & abschließen“ drücken; dann wird nur abgeschlossen.',
      },
      status: {
        rejectReason: 'Begründung (intern)',
        rejectHint: 'Wird in der internen Notiz gespeichert. Den Kunden informieren Sie selbst.',
        reject: 'Ablehnen',
        rejectedNote: 'Abgelehnt am {{date}}: {{reason}}',
      },
      guide: {
        title: 'Nächster Schritt',
        step: {
          assignIntro: 'Nicht zugeordnet – passt zu keiner Bestellung:',
          assignOrderLead: 'Gehört zu einer Bestellung',
          assignOrder:
            '(z. B. Tippfehler): „Bestellung zuordnen“. Die Erstattungsfrist läuft schon (siehe unten).',
          assignDeleteLead: 'Gehört zu keiner Bestellung',
          assignDelete:
            '(z. B. Spam): löschen – bis spätestens {{date}}, weil fremde Daten höchstens 30 Tage gespeichert werden dürfen.',
          close:
            'Die Bestellung ist bereits erstattet → „Erstatten & abschließen“ schließt den Widerruf ab.',
          refundNotShipped:
            'Noch nicht versendet → „Erstatten & abschließen“ (storniert auch die Bestellung).',
          refundNotCollected:
            'Noch nicht abgeholt → „Erstatten & abschließen“ (storniert auch die Bestellung).',
          refundNothingToWait: 'Es gibt nichts mehr abzuwarten → „Erstatten & abschließen“.',
          partial:
            '{{amount}} bereits erstattet (z. B. über „Status aktualisieren“ der Bestellung oder im Stripe-Dashboard) → „Erstatten & abschließen“: den Rest erstatten oder nur abschließen.',
          wait: 'Auf die Ware warten (Status „In Bearbeitung“ setzen). Sobald sie zurück ist oder der Versand nachgewiesen wird → „Erstatten & abschließen“ (vollständig oder teilweise).',
          done: '{{amount}} erstattet, zuletzt am {{date}}.',
          doneNoAmount: 'Erstattet.',
          rejected: 'Als abgelehnt abgeschlossen (siehe interne Notiz).',
          noOrder: 'Die verknüpfte Bestellung wurde nicht gefunden.',
        },
        deadline:
          'Erstattung bis {{date}} (14 Tage ab Eingang des Widerrufs). Zurückhalten erlaubt, bis die Ware zurück ist oder der Versand nachgewiesen wird.',
        overdue: 'Überfällig seit {{date}}',
        howTo: {
          summary: 'So geht’s',
          assign:
            'Nicht zugeordnet: über „Bestellung zuordnen“ der richtigen Bestellung zuordnen (Bestätigung an die E-Mail der Bestellung) – oder, wenn er zu keiner Bestellung gehört, löschen (Datenschutz: höchstens 30 Tage aufbewahren). Falsch zugeordnet: „Zuordnung aufheben“.',
          notShipped:
            'Noch nicht versendet: „Erstatten & abschließen“ – erstattet alles und storniert die Bestellung.',
          shipped:
            'Versendet oder zugestellt: Status „In Bearbeitung“ setzen und auf die Ware warten. Ist sie zurück (oder der Versand nachgewiesen): „Erstatten & abschließen“, vollständig oder teilweise (z. B. Abzug für eine geöffnete Flasche), und „Ware ist zurück“ anhaken.',
          partial:
            'Eine Teilerstattung schließt den Widerruf ab – der Rest wird nicht erstattet. Wurde schon etwas erstattet, „Nur abschließen“ wählen oder den Rest erstatten.',
          reject:
            'Kein Widerrufsrecht: Status „Abgelehnt“ mit Begründung (intern). Den Kunden informieren Sie selbst.',
          deadline:
            'Frist: Erstattung innerhalb von 14 Tagen ab Eingang des Widerrufs. Zurückhalten ist erlaubt, bis die Ware zurück ist oder der Versand nachgewiesen wird.',
        },
      },
    },
    refund: {
      title: 'Rückerstattung',
      refund: 'Rückerstatten',
      refunding: 'Rückerstatten...',
      alreadyRefunded: 'Diese Bestellung wurde bereits rückerstattet',
      error: 'Fehler während der Rückerstattung: {{message}}',
      sendRefundSuccess: 'Rückerstattung erfolgreich',
      changedMeanwhile:
        'Die Bestellung wurde inzwischen geändert – Dialog schließen und neu öffnen',
    },
  },
  integrations: {
    title: 'Integrationen',
    dialogTitle: 'Integrations-Einstellungen',
    keys: {
      functionsSecret: {
        title: 'Server-Functions-Secret',
        description:
          'Muss mit SERVER_FUNCTIONS_SECRET des Frontends dieser Umgebung übereinstimmen (Netlify-Env). Für Rückerstattungen und Kundenmails.',
      },
      netlifyBuildHook: {
        title: 'Netlify-Build-Hook',
        description:
          'Build-Hook-URL des Frontends dieser Umgebung (Netlify → Project configuration → Build hooks). Für den Veröffentlichen-Button.',
      },
      vinofactToken: {
        title: 'Vinofact-API-Token',
        description: 'Token für den Vinofact-Weinimport.',
      },
    },
    show: 'Wert anzeigen',
    hide: 'Wert verbergen',
    save: 'Speichern',
    cancel: 'Abbrechen',
    saved: 'Integrations-Einstellungen gespeichert',
    saveFailed: 'Integrations-Einstellungen konnten nicht gespeichert werden',
    missingSecrets:
      'Integrations-Einstellungen fehlen. Bitte eine Administratorin / einen Administrator, sie einzutragen (Werkzeugleiste → Integrationen).',
  },
  deployments: {
    title: 'Veröffentlichungen',
    dialog: {
      header: 'Webpage-Veröffentlichungen',
      actions: {
        cancel: 'Abbrechen',
        deploy: 'Veröffentlichen',
        close: 'Schließen',
        goToNetlify: 'Netlify',
      },
      noInfos: 'Keine Informationen verfügbar',
      defaultDeploymentTitle: 'Von Sanity initiiert',
      titleLabel: 'Notiz zur Veröffentlichung (optional)',
      statusAlt: 'Netlify-Veröffentlichungsstatus',
      statusHint: 'Der Status aktualisiert sich alle 10 Sekunden. Details: „Netlify“.',
      requested: 'Veröffentlichung angefordert',
      requestFailed: 'Veröffentlichung konnte nicht angefordert werden',
      noHook:
        'Kein Build-Hook eingetragen. Eine Administratorin / ein Administrator kann ihn unter Werkzeugleiste → Integrationen eintragen.',
    },
    status: {
      title: 'Status',
      options: {
        building: 'Wird gebaut',
        ready: 'Bereit',
        error: 'Fehler',
        none: 'Kein Status',
      },
    },
    startedOn: 'Gestarted am',
  },
  stock: {
    name: 'Lagerbestand',
    header: 'Niedere Lagerbestände',
    loading: 'Lade Produkte...',
    globalStockThreshold: 'Allgemeines unteres Limit',
    noThreshold: 'Keines',
    nothing: 'Alle Produkte sind auf Lager',
    summary: 'Zusammenfassung',
    product: 'Produkt',
    variant: 'Produktvariante',
    products: 'Produkte',
    variants: 'Produktvarianten',
  },
  inheritance: {
    productImage: 'Produktbild',
    noValue: 'kein Wert',
    unnamedVariant: 'Variante {{n}}',
    draftSuffix: ' (Entwurf)',
    variant: {
      fromProduct: 'Vom Produkt: {{value}}',
      fromShopDefault: 'Vom Shop-Standard: {{value}}',
      productEmpty: 'Produkt hat keinen Wert.',
      own: 'Eigener Wert — Produkt: {{value}}. Feld leeren, um den Produktwert zu verwenden.',
      ownProductEmpty: 'Eigener Wert — das Produkt hat keinen.',
      draftDiffers: '(Entwurf am Produkt: {{value}})',
    },
    product: {
      overridden_one: 'Eigener Wert in {{n}} von {{count}} Variante.',
      overridden_other: 'Eigener Wert in {{n}} von {{count}} Varianten.',
      listLabel: 'Varianten mit eigenem Wert',
    },
  },
  variantReferenceInput: {
    noResults: 'Keine Variante gefunden für „{{query}}“',
    searching: 'Suche …',
    showAll: 'Alle Varianten anzeigen',
    noneAvailable: 'Keine Variante verfügbar',
    resultCount_one: '1 Variante gefunden',
    resultCount_other: '{{count}} Varianten gefunden',
    actions: 'Aktionen für die gewählte Variante',
    open: 'Variante öffnen',
    searchError: 'Varianten-Suche fehlgeschlagen',
  },
  exporters: {
    xlsx: {
      inventory: {
        title: 'Lagerbestand (XLSX)',
      },
    },
  },
  studioEnvironment: {
    staging: 'Staging',
    development: 'Entwicklung',
    banner: 'Studio: {{environment}} · Dataset: {{dataset}}',
  },
  studioUpdate: {
    title: 'Neue Version des Studios verfügbar',
    description: 'Bitte neu laden, damit die Änderungen sichtbar werden.',
    reload: 'Neu laden',
  },
}
