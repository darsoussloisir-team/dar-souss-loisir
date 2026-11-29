import { PACKAGES } from './content'
import imageHero from '../assets/images/GroupOfClients.webp'
import imageRide from '../assets/images/camelsRiver.jpg'
import imageFood from '../assets/images/Couscous.jpg'
import imageCruise from '../assets/images/cruise.jpg'
import imageTea from '../assets/images/TeaCakes.webp'

const P = Object.fromEntries(PACKAGES.map(p => [p.id, p.prices]))
const eur = n => String(n).replace('.', ',')

export const LOCALIZED_CONTENT = {
  fr: {
    code: 'fr',
    languageName: 'Français',
    homePath: '/fr/',
    nav: { home: 'Accueil', ride: 'Balade à Agadir', cruise: 'Croisière', food: 'Repas marocain', faq: 'FAQ', contact: 'Contact', book: 'Réserver' },
    home: {
      title: 'Balade à dos de dromadaire à Agadir',
      description: 'Découvrez une balade familiale à dos de dromadaire à Agadir, avec thé à la menthe, gâteaux marocains et options de repas au ranch.',
      eyebrow: 'Agadir, Maroc — depuis 2005',
      intro: 'Une rencontre simple et authentique avec le paysage du Souss, notre famille et nos dromadaires.',
      primary: 'Voir nos expériences',
      secondary: 'Nous écrire sur WhatsApp',
      promiseTitle: 'Une expérience locale, sans scénario caché',
      promise: 'Dar Souss Loisir est une entreprise familiale située à Aghroud Bensergao, près d’Agadir. Nous organisons des balades à dos de dromadaire et accueillons nos visiteurs avec du thé à la menthe et des spécialités marocaines selon l’option choisie.',
      cardsTitle: 'Choisissez votre expérience',
      cards: [
        { title: 'Balade à dos de dromadaire', text: 'Une sortie accompagnée dans les environs d’Aghroud Bensergao, avec une pause d’hospitalité au ranch.', image: imageRide, href: '/fr/balade-dromadaire-agadir', price: `À partir de ${P.sunset.adult} €` },
        { title: 'Dromadaire et repas marocain', text: 'Ajoutez un couscous marocain, un barbecue ou une autre option disponible lors de votre réservation.', image: imageFood, href: '/fr/dromadaire-diner-marocain', price: `À partir de ${P.couscous.adult} €` },
        { title: 'Excursion depuis un bateau', text: 'Une organisation adaptée à l’escale, avec vérification des horaires du navire et du transport séparé.', image: imageCruise, href: '/fr/excursion-croisiere-agadir', price: `${P.cruise.adult} € par adulte` },
      ],
      facts: ['Un dromadaire par adulte', 'Accueil familial à Agadir', 'Pas d’arrêt shopping imposé', 'Transport portuaire séparé et transparent'],
      ctaTitle: 'Préparez votre visite à Agadir',
      ctaText: 'Indiquez-nous la date, le nombre de voyageurs et votre lieu de séjour. Nous vous répondrons avec les disponibilités et les informations réelles.',
    },
    ride: {
      title: 'Balade à dos de dromadaire à Agadir',
      description: 'Une balade accompagnée à Agadir, au départ d’Aghroud Bensergao, avec dromadaire individuel pour les adultes et accueil familial au ranch.',
      eyebrow: 'L’expérience principale de Dar Souss Loisir',
      intro: 'Découvrez les environs d’Agadir à un rythme tranquille, accompagné par notre équipe locale.',
      image: imageRide,
      details: [`Départ tous les jours à 18h30`, 'Durée : environ 2 heures', `Adulte ${eur(P.sunset.adult)} € · enfant ${eur(P.sunset.child)} € · bébé gratuit`, 'Prise en charge à l’hôtel à Agadir centre et sur la côte d’Agadir uniquement (Taghazout, Tamraght, Aourir et Imiwaddar non inclus)', 'Thé à la menthe, gâteaux marocains et eau en bouteille au retour', 'Sortie annulée en cas de pluie : les dromadaires glissent sur sol mouillé', 'Déconseillé en cas de problèmes graves de dos, de hanche ou de cœur, et aux femmes enceintes'],
      sections: [
        ['Un parcours réel dans les environs d’Agadir', 'La balade se déroule autour d’Aghroud Bensergao, avec des passages proches du village, de la végétation et de l’embouchure du Souss Massa selon le parcours du jour. Il ne s’agit pas d’une excursion dans le désert du Sahara et nous ne promettons pas de dunes à Agadir.'],
        ['Un dromadaire par adulte', 'Nous privilégions un dromadaire par adulte. Les enfants de moins de 12 ans partagent un dromadaire avec un parent, pour leur sécurité. Notre équipe donne les consignes avant le départ.'],
        ['Une hospitalité simple', 'Après la balade, nous pouvons servir du thé à la menthe et des gâteaux marocains. Des options de couscous, barbecue ou autre repas peuvent être proposées selon la réservation et la disponibilité.'],
      ],
      cta: 'Demander les disponibilités',
    },
    cruise: {
      title: 'Excursion à Agadir pour passagers de croisière',
      description: 'Organisez une balade à dos de dromadaire pendant votre escale à Agadir, avec horaires vérifiés et transport portuaire séparé.',
      eyebrow: 'Pour les voyageurs en escale',
      intro: 'Nous vous aidons à organiser une activité réaliste pendant votre journée au port, sans vous présenter comme le port ou la compagnie maritime.',
      image: imageCruise,
      details: ['Durée : environ 2 heures, départ adapté aux horaires de votre escale', `Adulte ${eur(P.cruise.adult)} € · enfant ${eur(P.cruise.child)} € · bébé gratuit (sur les genoux d’un parent)`, 'Maximum 12 voyageurs par groupe', 'Le transfert port–ranch n’est pas inclus : il se règle séparément, directement au chauffeur', 'Annulation gratuite jusqu’à 24 heures avant le départ', 'Non accessible aux fauteuils roulants'],
      sections: [
        ['Avant de confirmer', 'Envoyez le nom exact du navire, la date d’arrivée, l’heure de débarquement et l’heure limite d’embarquement. Les horaires publiés par les compagnies peuvent changer et le débarquement dépend aussi des formalités portuaires.'],
        ['Transport depuis le port', 'Un taxi de confiance peut être organisé séparément lorsque cela est possible. Le prix est celui du véhicule, payé directement au chauffeur. Dar Souss Loisir ne prend pas de commission sur ce transport. Demandez le tarif actuel lors de la réservation.'],
        ['Retour vers le navire', 'Nous planifions l’activité avec une marge raisonnable, mais aucun prestataire ne peut contrôler le trafic, les retards du bateau, les formalités ou les décisions du port. Confirmez toujours l’itinéraire et l’heure de retour avec notre équipe avant l’escale.'],
        ['Une activité adaptée à l’escale', 'Nous pouvons proposer la balade seule, le thé et les gâteaux ou une option de repas selon le temps disponible et la réservation confirmée.'],
      ],
      cta: 'Vérifier votre escale',
    },
    food: {
      title: 'Balade à dos de dromadaire avec repas marocain',
      description: 'Combinez une balade à dos de dromadaire à Agadir avec du couscous marocain, un barbecue ou une autre option de repas disponible au ranch.',
      eyebrow: 'Cuisine familiale au ranch',
      intro: 'Le repas est une option à confirmer lors de la réservation. Nous vous expliquons exactement ce qui est inclus avant votre venue.',
      image: imageFood,
      details: [`Couscous à l’huile d’argan : adulte ${eur(P.couscous.adult)} € · enfant ${eur(P.couscous.child)} € (départ à 19h)`, `Barbecue : adulte ${eur(P.bbq.adult)} € · enfant ${eur(P.bbq.child)} € (départ à 18h30)`, 'Les deux formules incluent la balade, des salades, des fruits de saison, du thé à la menthe, des pâtisseries marocaines et de l’eau', 'Option végétarienne possible : à signaler lors de la réservation'],
      sections: [
        ['Couscous marocain', 'Selon l’option choisie, le repas peut comprendre un couscous marocain, des salades, des fruits de saison, de l’eau, des boissons et du thé à la menthe. La composition exacte doit être confirmée au moment de la réservation.'],
        ['Barbecue et spécialités familiales', 'Une option barbecue peut être disponible avec des accompagnements marocains. Les demandes végétariennes doivent être signalées à l’avance afin que l’équipe puisse vérifier ce qui peut être préparé.'],
        ['Thé à la menthe et gâteaux', 'Le thé et les gâteaux sont proposés comme geste d’hospitalité. Vous pouvez les refuser si vous ne souhaitez pas en consommer ou si vous avez une restriction alimentaire.'],
      ],
      cta: 'Choisir une option de repas',
    },
    faq: {
      title: 'Questions fréquentes sur nos balades à Agadir',
      description: 'Réponses pratiques sur les dromadaires, les enfants, les repas, le transport et les excursions depuis le port d’Agadir.',
      eyebrow: 'Avant votre réservation',
      questions: [
        ['Où se trouve le ranch ?', 'Notre ranch se trouve à Aghroud Bensergao, près d’Agadir. L’adresse et la localisation sont confirmées avec chaque réservation.'],
        ['Les adultes partagent-ils un dromadaire ?', 'Nous privilégions un dromadaire par adulte. Les enfants de moins de 12 ans partagent un dromadaire avec un parent, pour leur sécurité.'],
        ['Le transport depuis le port est-il inclus ?', 'Pour une excursion de croisière, le transport peut être organisé séparément. Le prix est payé directement au chauffeur et n’est pas une commission de Dar Souss Loisir.'],
        ['Y a-t-il un désert à Agadir ?', 'Non. Le parcours se situe dans les environs d’Agadir, près d’Aghroud Bensergao et du Souss Massa. Nous ne présentons pas cette activité comme une excursion dans le désert.'],
        ['Que se passe-t-il s’il pleut ?', 'La sécurité passe avant l’activité. Une balade peut être reportée ou annulée si les conditions rendent le sol glissant ou le parcours inconfortable.'],
        ['Comment réserver ?', 'Écrivez-nous avec la date, le nombre d’adultes et d’enfants, votre hôtel ou votre navire et l’option souhaitée. Nous vous répondrons avec les informations disponibles.'],
      ],
      cta: 'Poser une question',
    },
    contact: {
      title: 'Contactez Dar Souss Loisir',
      description: 'Contactez notre famille à Agadir pour vérifier les disponibilités d’une balade à dos de dromadaire ou d’une excursion de croisière.',
      eyebrow: 'Nous vous répondons avec plaisir',
      intro: 'Pour une réponse rapide, indiquez la date, le nombre de personnes, votre hôtel ou le nom de votre bateau.',
      image: imageTea,
      phoneLabel: 'Téléphone et WhatsApp', emailLabel: 'E-mail', locationLabel: 'Lieu', location: 'Aghroud Bensergao, Agadir, Maroc',
      whatsapp: 'Écrire sur WhatsApp', formTitle: 'Envoyer une demande', name: 'Nom complet', email: 'E-mail', phone: 'Téléphone / WhatsApp', message: 'Votre message', send: 'Envoyer la demande',
    },
  },
  de: {
    code: 'de',
    languageName: 'Deutsch',
    homePath: '/de/',
    nav: { home: 'Startseite', ride: 'Kameltour in Agadir', cruise: 'Kreuzfahrt', food: 'Marokkanisches Essen', faq: 'FAQ', contact: 'Kontakt', book: 'Anfragen' },
    home: {
      title: 'Kamelreiten in Agadir',
      description: 'Erleben Sie eine familiäre Kameltour in Agadir mit Minztee, marokkanischem Gebäck und optionalen Mahlzeiten auf der Ranch.',
      eyebrow: 'Agadir, Marokko — seit 2005',
      intro: 'Eine persönliche und authentische Begegnung mit der Landschaft von Souss, unserer Familie und unseren Dromedaren.',
      primary: 'Erlebnisse entdecken', secondary: 'Über WhatsApp schreiben',
      promiseTitle: 'Ein lokales Erlebnis ohne versteckte Absichten',
      promise: 'Dar Souss Loisir ist ein Familienbetrieb in Aghroud Bensergao bei Agadir. Wir organisieren Kameltouren und begrüßen unsere Gäste mit Minztee und marokkanischen Spezialitäten je nach gewählter Option.',
      cardsTitle: 'Ihr Erlebnis auswählen',
      cards: [
        { title: 'Kameltour in Agadir', text: 'Eine begleitete Tour in der Umgebung von Aghroud Bensergao mit einem gastfreundlichen Empfang auf der Ranch.', image: imageRide, href: '/de/kamelreiten-agadir', price: `Ab ${P.sunset.adult} €` },
        { title: 'Kameltour mit marokkanischem Essen', text: 'Wählen Sie Couscous, Barbecue oder eine andere verfügbare Mahlzeit bei Ihrer Anfrage.', image: imageFood, href: '/de/kamelreiten-mit-abendessen', price: `Ab ${P.couscous.adult} €` },
        { title: 'Ausflug während einer Kreuzfahrt', text: 'Eine Planung passend zu Ihrer Liegezeit mit Prüfung der Schiffszeiten und separatem Transfer.', image: imageCruise, href: '/de/kreuzfahrt-ausflug-agadir', price: `${P.cruise.adult} € pro Erwachsenem` },
      ],
      facts: ['Ein Dromedar pro Erwachsenen', 'Familienbetrieb in Agadir', 'Keine erzwungenen Shoppingstopps', 'Separater und transparenter Hafentransfer'],
      ctaTitle: 'Planen Sie Ihren Besuch in Agadir', ctaText: 'Nennen Sie uns Datum, Personenzahl und Unterkunft. Wir antworten mit den verfügbaren Zeiten und den tatsächlichen Informationen.',
    },
    ride: {
      title: 'Kameltour in Agadir', description: 'Eine begleitete Kameltour in Agadir ab Aghroud Bensergao mit einem Dromedar pro Erwachsenen und familiärer Gastfreundschaft.', eyebrow: 'Das wichtigste Erlebnis von Dar Souss Loisir', intro: 'Entdecken Sie die Umgebung von Agadir in ruhigem Tempo mit unserem lokalen Team.', image: imageRide,
      details: ['Täglich um 18:30 Uhr', 'Dauer: etwa 2 Stunden', `Erwachsene ${eur(P.sunset.adult)} € · Kinder ${eur(P.sunset.child)} € · Babys kostenlos`, 'Hotelabholung nur in Agadir-Stadt und an der Küste von Agadir (Taghazout, Tamraght, Aourir und Imiwaddar nicht inklusive)', 'Minztee, marokkanisches Gebäck und Wasser nach der Tour', 'Bei Regen wird die Tour abgesagt, da Dromedare auf nassem Boden ausrutschen', 'Nicht empfohlen bei schweren Rücken-, Hüft- oder Herzproblemen und für Schwangere'],
      sections: [['Eine echte Route in der Umgebung von Agadir', 'Die Tour führt durch die Umgebung von Aghroud Bensergao. Je nach Tagesroute sehen Sie das Dorf, Vegetation und die Mündung des Souss Massa. Es ist keine Sahara-Wüstentour und wir versprechen keine Dünen in Agadir.'], ['Ein Dromedar pro Erwachsenen', 'Wir bevorzugen ein Dromedar pro Erwachsenen. Kinder unter 12 Jahren reiten aus Sicherheitsgründen gemeinsam mit einem Elternteil. Unser Team erklärt die Sicherheitsregeln vor dem Start.'], ['Einfache marokkanische Gastfreundschaft', 'Nach der Tour können Minztee und marokkanisches Gebäck angeboten werden. Couscous, Barbecue oder eine andere Mahlzeit können je nach Buchung und Verfügbarkeit hinzugefügt werden.']], cta: 'Verfügbarkeit anfragen',
    },
    cruise: {
      title: 'Agadir-Landausflug für Kreuzfahrtgäste', description: 'Planen Sie eine Kameltour während Ihres Aufenthalts in Agadir mit geprüften Zeiten und einem separat organisierten Hafentransfer.', eyebrow: 'Für Gäste auf Landgang', intro: 'Wir helfen bei einer realistischen Planung während Ihres Hafentages. Wir sind weder der Hafen noch die Reederei.', image: imageCruise,
      details: ['Dauer: etwa 2 Stunden, Start passend zu Ihrer Liegezeit', `Erwachsene ${eur(P.cruise.adult)} € · Kinder ${eur(P.cruise.child)} € · Babys kostenlos (auf dem Schoß eines Elternteils)`, 'Maximal 12 Personen pro Gruppe', 'Der Transfer Hafen–Ranch ist nicht inklusive und wird separat direkt beim Fahrer bezahlt', 'Kostenlose Stornierung bis 24 Stunden vor Abfahrt', 'Nicht rollstuhlgerecht'],
      sections: [['Vor der Bestätigung', 'Senden Sie den genauen Schiffsnamen, das Ankunftsdatum, die Ausschiffungszeit und die Alle-an-Bord-Zeit. Fahrpläne können sich ändern und die Ausschiffung hängt auch von den Hafenformalitäten ab.'], ['Transfer vom Hafen', 'Wenn möglich, organisieren wir einen vertrauenswürdigen Taxitransfer separat. Der Preis gilt für das Fahrzeug und wird direkt an den Fahrer bezahlt. Dar Souss Loisir erhält dafür keine Provision. Fragen Sie bei der Buchung nach dem aktuellen Preis.'], ['Rückkehr zum Schiff', 'Wir planen die Aktivität mit einem angemessenen Zeitpuffer. Verkehr, Verspätungen, Hafenformalitäten oder Entscheidungen des Hafens liegen jedoch außerhalb unserer Kontrolle. Bestätigen Sie Route und Rückkehrzeit vor dem Landgang mit unserem Team.'], ['Ein Erlebnis passend zu Ihrer Liegezeit', 'Je nach verfügbarer Zeit können Sie die Kameltour allein, Tee und Gebäck oder eine Mahlzeit wählen.']], cta: 'Ihre Liegezeit prüfen',
    },
    food: {
      title: 'Kameltour mit marokkanischem Abendessen', description: 'Verbinden Sie eine Kameltour in Agadir mit marokkanischem Couscous, Barbecue oder einer anderen verfügbaren Mahlzeit auf der Ranch.', eyebrow: 'Familienküche auf der Ranch', intro: 'Eine Mahlzeit ist eine Option und wird bei der Buchung bestätigt. Sie erfahren vorher genau, was enthalten ist.', image: imageFood,
      details: [`Couscous mit Arganöl: Erwachsene ${eur(P.couscous.adult)} € · Kinder ${eur(P.couscous.child)} € (Start 19:00 Uhr)`, `Barbecue: Erwachsene ${eur(P.bbq.adult)} € · Kinder ${eur(P.bbq.child)} € (Start 18:30 Uhr)`, 'Beide Varianten beinhalten die Tour, Salate, saisonales Obst, Minztee, marokkanisches Gebäck und Wasser', 'Vegetarische Option möglich: bitte bei der Buchung angeben'],
      sections: [['Marokkanischer Couscous', 'Je nach gewählter Option kann die Mahlzeit Couscous, Salate, saisonales Obst, Wasser, Getränke und Minztee umfassen. Die genaue Zusammensetzung wird bei der Buchung bestätigt.'], ['Barbecue und Familienrezepte', 'Eine Barbecue-Option kann mit marokkanischen Beilagen verfügbar sein. Vegetarische Wünsche müssen vorab mitgeteilt werden, damit die Küche dies prüfen kann.'], ['Minztee und Gebäck', 'Tee und Gebäck werden als Zeichen der Gastfreundschaft angeboten. Sie können dies ablehnen, wenn Sie es nicht möchten oder eine Unverträglichkeit haben.']], cta: 'Mahlzeit anfragen',
    },
    faq: {
      title: 'Häufige Fragen zu unseren Kameltouren in Agadir', description: 'Praktische Antworten zu Dromedaren, Kindern, Mahlzeiten, Transport und Kreuzfahrtausflügen ab dem Hafen von Agadir.', eyebrow: 'Vor der Buchung', questions: [['Wo liegt die Ranch?', 'Unsere Ranch liegt in Aghroud Bensergao bei Agadir. Die genaue Adresse und der Treffpunkt werden mit jeder Buchung bestätigt.'], ['Teilen Erwachsene ein Dromedar?', 'Wir bevorzugen ein Dromedar pro Erwachsenen. Kinder unter 12 Jahren reiten aus Sicherheitsgründen gemeinsam mit einem Elternteil.'], ['Ist der Transfer vom Hafen inklusive?', 'Bei einem Kreuzfahrtausflug kann der Transfer separat organisiert werden. Er wird direkt an den Fahrer bezahlt und ist keine Provision von Dar Souss Loisir.'], ['Gibt es eine Wüste bei Agadir?', 'Nein. Die Route befindet sich in der Umgebung von Agadir, bei Aghroud Bensergao und am Souss Massa. Wir bewerben die Aktivität nicht als Wüstentour.'], ['Was passiert bei Regen?', 'Sicherheit steht an erster Stelle. Bei rutschigem Boden oder unangenehmen Bedingungen kann die Tour verschoben oder abgesagt werden.'], ['Wie kann ich anfragen?', 'Schreiben Sie uns Datum, Anzahl der Erwachsenen und Kinder, Hotel oder Schiff sowie die gewünschte Option. Wir antworten mit den verfügbaren Informationen.']], cta: 'Frage senden',
    },
    contact: {
      title: 'Dar Souss Loisir kontaktieren', description: 'Kontaktieren Sie unsere Familie in Agadir, um die Verfügbarkeit einer Kameltour oder eines Kreuzfahrtausflugs zu prüfen.', eyebrow: 'Wir helfen Ihnen gerne', intro: 'Für eine schnelle Antwort nennen Sie bitte Datum, Personenzahl, Hotel oder Schiff.', image: imageTea, phoneLabel: 'Telefon und WhatsApp', emailLabel: 'E-Mail', locationLabel: 'Ort', location: 'Aghroud Bensergao, Agadir, Marokko', whatsapp: 'Über WhatsApp schreiben', formTitle: 'Anfrage senden', name: 'Vollständiger Name', email: 'E-Mail', phone: 'Telefon / WhatsApp', message: 'Ihre Nachricht', send: 'Anfrage senden',
    },
  },
}

export const LANGUAGE_PATHS = {
  en: '/',
  fr: '/fr/',
  de: '/de/',
}
