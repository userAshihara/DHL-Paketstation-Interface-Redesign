/**
 * Centralized text strings and configuration for DHL Packet Station
 * This file contains all UI text and configuration - modify here to change app text
 * 
 * Structure:
 * - Shared: Used across multiple screens/components
 * - Pickup Screen: Package Pickup specific text
 * - Dropoff Screen: Package Drop-off specific text
 * - Popups: Shared popup messages
 */

const script = {
  // ============================================
  // SHARED CONFIGURATION
  // ============================================
  
  // Languages (shared)
  languages: {
    en: { code: 'en', name: 'English', flag: '🇬🇧' },
    de: { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  },

  // Language-specific content
  content: {
    en: {
      // App Configuration
      config: {
        appName: 'DHL Packstation',
        aspectRatio: '4:3',
        welcomeTitle: 'Welcome to the DHL Packstation',
        welcomeText: 'What would you like to do?',
      },

      // Main Menu Options
      menu: {
        pickup: {
          title: 'Package Pickup',
          subtitle: 'Collect your package',
          icon: '📦',
        },
        dropoff: {
          title: 'Package Drop-off',
          subtitle: 'Send a package',
          icon: '📮',
        },
      },

      // Common UI Elements
      common: {
        confirm: 'Confirm',
        cancel: 'Cancel',
        back: 'Back',
        close: 'Close',
        help: 'Help',
        continue: 'Continue',
        home: 'Home',
        homeConfirmTitle: 'Are you sure you want to return to the home page?',
        yes: 'Yes',
        no: 'No',
      },

      // Help Screen
      help: {
        title: 'Learn More About DHL Packstation',
        faqTitle: 'Frequently Asked Questions',
        faq1: 'My QR code or barcode won\'t scan. What should I do?',
        faq2: 'Do I have to register or pay a fee in order to use DHL Packstation?',
        faq3: 'My code is not accepted or is invalid. What should I do?',
        faq4: 'What are the terms and conditions for using DHL Packstation?',
        chatSupportTitle: 'Questions or problems? Chat with us!',
        chatSupportUrl: 'You can reach us at www.dhl.de/packstation-chat or scan the QR code.',
      },

      // Package Pickup Screen
      pickup: {
        title: 'Package Pickup',
        scanInstructions: 'Scan your code at the scanner below the screen.',
        scannerDistance: 'Keep a distance of 15CM from the scanner',
        or: 'or',
        completeProcessText: 'You can complete the process by:',
        pickupCodeTitle: 'Scan with QR code',
        pickupCodeDescription: 'Registered customers will find the 10-digit QR pickup code in the "Post & DHL" App.',
        notificationCodeTitle: 'Scan with Notification code',
        notificationCodeDescription: 'Non-registered customers will find the 10-digit notification code in their letter/mail box.',
        manualInputTitle: 'Manual input',
        manualInputDescription: 'Customers can enter their code manually via the "Manual Input" button.',
        manualInput: 'Manual Input',
        manualInputSubtitle: 'QR pickup code or notification code',
        enterCode: 'Enter pickup code',
        codePlaceholder: 'Enter code...',
        scan: 'Scan',
        confirm: 'Confirm',
        clear: 'Clear',
        delete: 'X',
        invalidCode: 'Please enter a valid 10-digit code.',
        lockerInstruction: 'Please place or remove from package from the highlighted compartment and then close the door.',
        done: 'Done',
        thankYou: 'Thank you for using DHL Paket Station',
        returningToHome: 'Returning to home screen...',
        scanValid: 'Scan Valid',
        invalidScan: 'Invalid Scan',
        validCode: 'Valid Code',
        loading: 'Searching for package...',
      },

      // Package Drop-off Screen
      dropoff: {
        title: 'Package Drop-off',
        scanInstructions: 'Scan your tracking code at the scanner below the screen.',
        scannerDistance: 'Keep a distance of 15CM from the scanner',
        or: 'or',
        completeProcessText: 'You can complete the process by:',
        pickupCodeTitle: 'Scan with QR code',
        pickupCodeDescription: 'Registered customers will find the 10-digit QR drop-off code in the "Post & DHL" App.',
        notificationCodeTitle: 'Scan with Notification code',
        notificationCodeDescription: 'Non-registered customers will find the 10-digit drop-off notification code in their letter/mail box.',
        manualInputTitle: 'Enter code manually',
        manualInputDescription: 'Customers can enter their code manually via the "Manual Input" button.',
        manualInput: 'Manual Input',
        manualInputSubtitle: 'QR pickup code or notification code',
        scan: 'Scan',
        confirm: 'Confirm',
        clear: 'Clear',
        delete: 'X',
        invalidCode: 'Please enter a valid 10-digit code.',
        selectSizeTitle: 'Choose a suitable compartment size:',
        sizeSmall: 'Small',
        sizeMedium: 'Medium',
        sizeLarge: 'Large',
        sizeSmallDimensions: 'W 41 x L 10 x H 67 cm',
        sizeMediumDimensions: 'W 41 x L 19 x H 67 cm',
        sizeLargeDimensions: 'W 41 x L 38 x H 67 cm',
        dimensionDisclaimer: 'W = width, L = length, H = height. *Figures above indicated MAX space.',
        lockerInstruction: 'Please place or remove from package from the highlighted compartment and then close the door.',
        done: 'Done',
        registeredCustomerQuestion: 'Are you a registered DHL customer?',
        registeredCustomerBenefits: 'Registered DHL customers automatically receive the delivery receipt by email and can also earn bonus points.',
        emailPrompt: 'Enter your email address',
        receiptEmailPrompt: 'Would you like to have the receipt sent to your email?',
        receiptEmailSubtext: 'Physical receipt printing is no longer supported. The receipt can be sent via email.',
        emailPlaceholder: 'email@example.com',
        invalidEmail: 'Invalid email address. Please check the email address and try again.',
        emailLabel: 'E-Mail:',
        compartmentSizeChosen: 'Compartment size chosen',
        summaryTitle: 'Please check your contact data again',
        deliveringTo: 'Delivering to:',
        deliveryAddress: 'THINK CAMPUS Hub 1, 11, Konrad-Zuse-Ring, Nauener Vorstadt, Potsdam, Brandenburg, 14469, Germany',
        change: 'Change',
        storageSuccessfulQuestion: 'Was the storage successful?',
        completeProcess: 'Complete process',
        problemsQuestion: 'Were there problems?',
        selectAnotherCompartment: 'Select another compartment',
        cancelStorage: 'Cancel storage',
        noReceiptMessage: 'No receipt will be sent',
        thankYou: 'Thank you for using DHL Paket Station',
        returningToHome: 'Returning to home screen...',
        scanValid: 'Scan Valid',
        invalidScan: 'Invalid Scan',
        validCode: 'Valid Code',
        processing: 'Processing...',
        full: 'Full',
      },

      // Shared Popups
      popups: {
        invalidScanMessage: 'Your code is invalid, Please try again with a valid code or manually enter your code.',
        unknownCodeTitle: 'Your code is unknown at this parcel locker',
        unknownCodeMessage: 'It appears your package is currently at',
        unknownCodeLocation: 'THINK CAMPUS Hub 1, 11, Konrad-Zuse-Ring, Nauener Vorstadt, Potsdam, Brandenburg, 14469, Germany',
        receiptCancelTitle: 'Receipt dispatch is being canceled!',
        receiptCancelMessage: 'If you continue, you will not receive a receipt for the delivery of your shipment.',
        noReceipt: 'No receipt',
        noAvailableCompartmentsTitle: 'Currently, no free compartments are available.',
        noAvailableCompartmentsMessage: 'Please try again later or at another DHL Packstation.',
      },
    },

    de: {
      // App Configuration
      config: {
        appName: 'DHL Packstation',
        aspectRatio: '4:3',
        welcomeTitle: 'Willkommen bei der DHL Packstation',
        welcomeText: 'Was möchten Sie tun?',
      },

      // Main Menu Options
      menu: {
        pickup: {
          title: 'Paketabholung',
          subtitle: 'Holen Sie Ihr Paket ab',
          icon: '📦',
        },
        dropoff: {
          title: 'Paketaufgabe',
          subtitle: 'Paket versenden',
          icon: '📮',
        },
      },

      // Common UI Elements
      common: {
        confirm: 'Bestätigen',
        cancel: 'Abbrechen',
        back: 'Zurück',
        close: 'Schließen',
        help: 'Hilfe',
        continue: 'Weiter',
        home: 'Startseite',
        homeConfirmTitle: 'Möchten Sie wirklich zur Startseite zurückkehren?',
        yes: 'Ja',
        no: 'Nein',
      },

      // Help Screen
      help: {
        title: 'Mehr über die DHL Packstation erfahren',
        faqTitle: 'Häufig gestellte Fragen',
        faq1: 'Mein QR-Code oder Barcode wird nicht gescannt. Was soll ich tun?',
        faq2: 'Muss ich mich registrieren oder eine Gebühr zahlen, um die DHL Packstation zu nutzen?',
        faq3: 'Mein Code wird nicht akzeptiert oder ist ungültig. Was soll ich tun?',
        faq4: 'Was sind die Allgemeinen Geschäftsbedingungen für die Nutzung der DHL Packstation?',
        chatSupportTitle: 'Fragen oder Probleme? Chatten Sie mit uns!',
        chatSupportUrl: 'Sie erreichen uns unter www.dhl.de/packstation-chat oder scannen Sie den QR-Code.',
      },

      // Package Pickup Screen
      pickup: {
        title: 'Paketabholung',
        scanInstructions: 'Scannen Sie Ihren Code am Scanner unter dem Bildschirm.',
        scannerDistance: 'Halten Sie einen Abstand von 15 cm zum Scanner',
        or: 'oder',
        completeProcessText: 'Sie können den Vorgang abschließen durch:',
        pickupCodeTitle: 'Mit QR-Code scannen',
        pickupCodeDescription: 'Registrierte Kunden finden den 10-stelligen QR-Abholcode in der "Post & DHL" App.',
        notificationCodeTitle: 'Mit Benachrichtigungscode scannen',
        notificationCodeDescription: 'Nicht registrierte Kunden finden den 10-stelligen Benachrichtigungscode in ihrem Briefkasten.',
        manualInputTitle: 'Manuelle Eingabe',
        manualInputDescription: 'Kunden können ihren Code manuell über die Schaltfläche "Manuelle Eingabe" eingeben.',
        manualInput: 'Manuelle Eingabe',
        manualInputSubtitle: 'QR-Abholcode oder Benachrichtigungscode',
        enterCode: 'Abholcode eingeben',
        codePlaceholder: 'Code eingeben...',
        scan: 'Scannen',
        confirm: 'Bestätigen',
        clear: 'Löschen',
        delete: 'X',
        invalidCode: 'Bitte geben Sie einen gültigen 10-stelligen Code ein.',
        lockerInstruction: 'Bitte platzieren oder entfernen Sie das Paket aus dem hervorgehobenen Fach und schließen Sie dann die Tür.',
        done: 'Fertig',
        thankYou: 'Vielen Dank für die Nutzung der DHL Paketstation',
        returningToHome: 'Zurück zur Startseite...',
        scanValid: 'Gültig scannen',
        invalidScan: 'Ungültig scannen',
        validCode: 'Gültiger Code',
        loading: 'Paket wird gesucht...',
      },

      // Package Drop-off Screen
      dropoff: {
        title: 'Paketaufgabe',
        scanInstructions: 'Scannen Sie Ihren Sendungscode am Scanner unter dem Bildschirm.',
        scannerDistance: 'Halten Sie einen Abstand von 15 cm zum Scanner',
        or: 'oder',
        completeProcessText: 'Sie können den Vorgang abschließen durch:',
        pickupCodeTitle: 'Mit QR-Code scannen',
        pickupCodeDescription: 'Registrierte Kunden finden den 10-stelligen QR-Abholcode in der "Post & DHL" App.',
        notificationCodeTitle: 'Mit Benachrichtigungscode scannen',
        notificationCodeDescription: 'Nicht registrierte Kunden finden den 10-stelligen Benachrichtigungscode in ihrem Briefkasten.',
        manualInputTitle: 'Code manuell eingeben',
        manualInputDescription: 'Kunden können ihren Code manuell über die Schaltfläche "Manuelle Eingabe" eingeben.',
        manualInput: 'Manuelle Eingabe',
        manualInputSubtitle: 'QR-Abholcode oder Benachrichtigungscode',
        scan: 'Scannen',
        confirm: 'Bestätigen',
        clear: 'Löschen',
        delete: 'X',
        invalidCode: 'Bitte geben Sie einen gültigen 10-stelligen Code ein.',
        selectSizeTitle: 'Wählen Sie eine passende Fachgröße:',
        sizeSmall: 'Klein',
        sizeMedium: 'Mittel',
        sizeLarge: 'Groß',
        sizeSmallDimensions: 'B 41 x L 10 x H 67 cm',
        sizeMediumDimensions: 'B 41 x L 19 x H 67 cm',
        sizeLargeDimensions: 'B 41 x L 38 x H 67 cm',
        dimensionDisclaimer: 'B = Breite, L = Länge, H = Höhe. *Die obigen Zahlen geben den maximalen Platz an.',
        lockerInstruction: 'Bitte platzieren oder entfernen Sie das Paket aus dem hervorgehobenen Fach und schließen Sie dann die Tür.',
        done: 'Fertig',
        registeredCustomerQuestion: 'Sind Sie ein registrierter DHL-Kunde?',
        registeredCustomerBenefits: 'Registrierte DHL-Kunden erhalten die Zustellquittung automatisch per E-Mail und können auch Bonuspunkte sammeln.',
        emailPrompt: 'Geben Sie Ihre E-Mail-Adresse ein',
        receiptEmailPrompt: 'Möchten Sie die Quittung per E-Mail erhalten?',
        receiptEmailSubtext: 'Der Druck von physischen Quittungen wird nicht mehr unterstützt. Die Quittung kann per E-Mail gesendet werden.',
        emailPlaceholder: 'email@beispiel.de',
        invalidEmail: 'Ungültige E-Mail-Adresse',
        emailLabel: 'E-Mail:',
        compartmentSizeChosen: 'Gewählte Fachgröße',
        summaryTitle: 'Bitte überprüfen Sie Ihre Kontaktdaten erneut',
        deliveringTo: 'Zustellung an:',
        deliveryAddress: 'THINK CAMPUS Hub 1, 11, Konrad-Zuse-Ring, Nauener Vorstadt, Potsdam, Brandenburg, 14469, Deutschland',
        change: 'Ändern',
        storageSuccessfulQuestion: 'War die Einlagerung erfolgreich?',
        completeProcess: 'Vorgang abschließen',
        problemsQuestion: 'Gab es Probleme?',
        selectAnotherCompartment: 'Anderes Fach auswählen',
        cancelStorage: 'Einlagerung abbrechen',
        noReceiptMessage: 'Es wird keine Quittung gesendet',
        thankYou: 'Vielen Dank für die Nutzung der DHL Paketstation',
        returningToHome: 'Zurück zur Startseite...',
        scanValid: 'Gültig scannen',
        invalidScan: 'Ungültig scannen',
        validCode: 'Gültiger Code',
        processing: 'Wird verarbeitet...',
        full: 'Voll',
      },

      // Shared Popups
      popups: {
        invalidScanMessage: 'Ihr Code ist ungültig. Bitte versuchen Sie es erneut mit einem gültigen Code oder geben Sie Ihren Code manuell ein.',
        unknownCodeTitle: 'Ihr Code ist an dieser Paketstation unbekannt',
        unknownCodeMessage: 'Es scheint, dass sich Ihr Paket derzeit befindet',
        unknownCodeLocation: 'THINK CAMPUS Hub 1, 11, Konrad-Zuse-Ring, Nauener Vorstadt, Potsdam, Brandenburg, 14469, Deutschland',
        receiptCancelTitle: 'Die Quittungsversendung wird abgebrochen!',
        receiptCancelMessage: 'Wenn Sie fortfahren, erhalten Sie keine Quittung für die Zustellung Ihrer Sendung.',
        noReceipt: 'Keine Quittung',
        noAvailableCompartmentsTitle: 'Aktuell sind keine freien Fächer verfügbar.',
        noAvailableCompartmentsMessage: 'Versuche es bitte später oder bei einer anderen DHL Packstation nochmal.',
      },
    },
  },

  // Helper function to get text based on language
  getText: function(language, path) {
    const keys = path.split('.');
    let value = this.content[language] || this.content.en;
    for (const key of keys) {
      value = value?.[key];
      if (value === undefined) {
        // Fallback to English if translation is missing
        value = this.content.en;
        for (const k of keys) {
          value = value?.[k];
        }
        break;
      }
    }
    return value || '';
  },
};

export default script;
