// FAQ pages. Each language is written for how people search and ask in THAT language
// (not a word-for-word translation). Prices come from data/content.js so they never go out of date.
import { PACKAGES } from '../data/content'

const price = id => PACKAGES.find(p => p.id === id).prices
const fmt = (n, lang) => {
  const v = Number.isInteger(n) ? String(n) : n.toFixed(2)
  return lang === 'en' ? `€${v}` : `${v.replace('.', ',')} €`
}

export function getFaq(lang) {
  const s = price('sunset'), b = price('bbq'), c = price('couscous'), x = price('cruise')
  const m = n => fmt(n, lang)

  if (lang === 'fr') return {
    eyebrow: 'Questions fréquentes',
    title: 'Balade à dos de dromadaire à Agadir : vos questions',
    description: 'Prix, horaires, enfants, pluie, escale de croisière : les réponses de la famille qui organise ces balades à Agadir.',
    cta: 'Poser ma question',
    questions: [
      ['Combien coûte une balade à dos de dromadaire à Agadir ?', `La balade au coucher du soleil coûte ${m(s.adult)} par adulte et ${m(s.child)} par enfant ; les bébés sont gratuits. Avec le couscous : ${m(c.adult)} par adulte et ${m(c.child)} par enfant. Avec le barbecue : ${m(b.adult)} par adulte et ${m(b.child)} par enfant. L’excursion pour croisiéristes est à ${m(x.adult)} par adulte et ${m(x.child)} par enfant.`],
      ['À quelle heure part la balade et combien de temps dure-t-elle ?', 'La balade au coucher du soleil part tous les jours à 18h30 et dure environ 2 heures. Le dîner barbecue part à 18h30 et le couscous à 19h00 ; ces deux formules durent environ 3 heures. L’excursion pour croisiéristes dure environ 2 heures, à un horaire adapté à votre escale.'],
      ['Dromadaire ou chameau : quelle différence ?', 'Les animaux que l’on monte au Maroc sont des dromadaires, avec une seule bosse. Beaucoup de voyageurs disent « chameau » et c’est tout à fait compris : c’est bien de cette balade dont nous parlons.'],
      ['La prise en charge à l’hôtel est-elle comprise ?', 'Oui, pour les hôtels du centre d’Agadir et de la côte d’Agadir. Elle n’est pas incluse à Taghazout, Tamraght, Aourir et Imiwaddar, ni au port pour les croisiéristes.'],
      ['Les enfants peuvent-ils faire la balade ?', 'Oui, ils sont les bienvenus. Nous comptons un dromadaire par adulte ; les enfants de moins de 12 ans montent avec un parent, pour leur sécurité, et les bébés sont gratuits. Indiquez l’âge de vos enfants lors de la réservation.'],
      ['Que se passe-t-il s’il pleut ?', 'La balade est annulée en cas de pluie, car les dromadaires glissent sur le sol mouillé. Écrivez-nous sur WhatsApp en cas de doute le jour même.'],
      ['Je suis en escale de croisière à Agadir : puis-je faire l’excursion ?', 'Oui. Nous organisons l’excursion autour de l’horaire de votre navire, avec une marge de temps. Dites-nous votre heure de rembarquement lors de la réservation. Le transfert depuis le port se règle séparément auprès du chauffeur. Les formalités portuaires, la circulation et les changements du navire ne dépendent pas de nous : nous prévoyons donc une marge. Nous sommes une entreprise familiale indépendante, sans lien avec les compagnies de croisière ni avec le port.'],
      ['Y a-t-il un désert ou des dunes sur le parcours ?', 'Non. Notre balade traverse le village d’Aghroud et une forêt d’eucalyptus, jusqu’à l’embouchure du Souss Massa. C’est une balade dans la campagne d’Agadir, pas une excursion dans le désert.'],
      ['Peut-on dîner après la balade ? Y a-t-il une option végétarienne ?', 'Oui : couscous à l’huile d’argan ou barbecue, préparés par la famille au ranch. Une option végétarienne est possible si vous nous le signalez lors de la réservation.'],
      ['La balade convient-elle à tout le monde ?', 'La plupart des voyageurs peuvent participer. Elle est déconseillée en cas de problèmes graves de dos, de hanche ou de cœur, et aux femmes enceintes. L’excursion pour croisiéristes n’est pas accessible en fauteuil roulant.'],
      ['Comment réserver ?', 'Utilisez le bouton « Réserver » sur la page de l’expérience, écrivez-nous sur WhatsApp au +212 615 726 781 ou à darsouss@gmail.com. Nous répondons en quelques heures.'],
    ],
  }

  if (lang === 'de') return {
    eyebrow: 'Häufige Fragen',
    title: 'Kamelreiten in Agadir: Ihre Fragen',
    description: 'Preise, Uhrzeiten, Kinder, Regen, Landgang: Antworten von der Familie, die die Kamelritte in Agadir veranstaltet.',
    cta: 'Frage senden',
    questions: [
      ['Was kostet ein Kamelritt in Agadir?', `Die Kameltour bei Sonnenuntergang kostet ${m(s.adult)} pro Erwachsenem und ${m(s.child)} pro Kind, Babys sind kostenlos. Mit Couscous: ${m(c.adult)} pro Erwachsenem, ${m(c.child)} pro Kind. Mit Barbecue: ${m(b.adult)} pro Erwachsenem, ${m(b.child)} pro Kind. Der Landausflug für Kreuzfahrtgäste kostet ${m(x.adult)} pro Erwachsenem und ${m(x.child)} pro Kind.`],
      ['Wann startet die Kameltour und wie lange dauert sie?', 'Die Tour bei Sonnenuntergang startet täglich um 18:30 Uhr und dauert etwa 2 Stunden. Das Barbecue-Abendessen startet um 18:30 Uhr, der Couscous-Abend um 19:00 Uhr; beide dauern etwa 3 Stunden. Der Landausflug für Kreuzfahrer dauert etwa 2 Stunden, die Startzeit richten wir nach Ihrer Liegezeit.'],
      ['Kamel oder Dromedar: Was reitet man in Agadir?', 'In Marokko reitet man Dromedare, also Kamele mit nur einem Höcker. Im Alltag sagen die meisten Gäste „Kamel“, und genau diesen Kamelritt meinen wir.'],
      ['Ist die Abholung vom Hotel inklusive?', 'Ja, für Hotels im Zentrum von Agadir und an der Küste von Agadir. In Taghazout, Tamraght, Aourir und Imiwaddar sowie am Hafen (Kreuzfahrt) ist die Abholung nicht inklusive.'],
      ['Können Kinder mitreiten?', 'Ja, Kinder sind willkommen. Wir rechnen ein Dromedar pro Erwachsenem; Kinder unter 12 Jahren reiten aus Sicherheitsgründen mit einem Elternteil, Babys sind kostenlos. Bitte nennen Sie uns bei der Buchung das Alter Ihrer Kinder.'],
      ['Was passiert bei Regen?', 'Bei Regen fällt die Tour aus, weil Dromedare auf nassem Boden ausrutschen. Bei Unsicherheit schreiben Sie uns am Tag selbst kurz per WhatsApp.'],
      ['Ich habe Landgang mit dem Kreuzfahrtschiff in Agadir. Ist der Ausflug möglich?', 'Ja. Wir planen die Tour nach dem Zeitplan Ihres Schiffes und mit einem Zeitpuffer. Nennen Sie uns bei der Buchung Ihre Alle-an-Bord-Zeit. Der Transfer vom Hafen wird separat direkt beim Fahrer bezahlt. Hafenformalitäten, Verkehr und Änderungen am Schiffsplan können wir nicht beeinflussen, deshalb planen wir großzügig. Wir sind ein unabhängiger Familienbetrieb und nicht mit Reedereien oder dem Hafen verbunden.'],
      ['Gibt es auf der Route Wüste oder Sanddünen?', 'Nein. Unsere Tour führt durch das Dorf Aghroud und einen Eukalyptuswald bis zur Mündung des Souss Massa. Es ist ein Ritt durchs Umland von Agadir, kein Wüstenausflug.'],
      ['Gibt es Abendessen nach der Tour, auch vegetarisch?', 'Ja: Couscous mit Arganöl oder Barbecue, von der Familie auf der Ranch zubereitet. Eine vegetarische Option ist möglich, wenn Sie uns das bei der Buchung mitteilen.'],
      ['Für wen ist die Tour nicht geeignet?', 'Die meisten Reisenden können teilnehmen. Nicht empfohlen ist sie bei schweren Rücken-, Hüft- oder Herzproblemen sowie für Schwangere. Der Landausflug für Kreuzfahrer ist nicht rollstuhlgerecht.'],
      ['Wie buche ich?', 'Über den Button „Jetzt buchen“ auf der Seite des Erlebnisses, per WhatsApp unter +212 615 726 781 oder per E-Mail an darsouss@gmail.com. Wir antworten innerhalb weniger Stunden.'],
    ],
  }

  return {
    eyebrow: 'Frequently Asked Questions',
    title: 'Camel Ride in Agadir: Your Questions Answered',
    description: 'Prices, times, kids, rain and cruise stops: straight answers from the family who runs these camel rides in Agadir.',
    cta: 'Ask us a question',
    questions: [
      ['How much does a camel ride in Agadir cost?', `The sunset camel ride is ${m(s.adult)} per adult and ${m(s.child)} per child; infants are free. With couscous it is ${m(c.adult)} per adult and ${m(c.child)} per child. With a BBQ dinner it is ${m(b.adult)} per adult and ${m(b.child)} per child. The cruise excursion is ${m(x.adult)} per adult and ${m(x.child)} per child.`],
      ['What time does the camel ride start and how long does it take?', 'The sunset ride leaves daily at 6:30 pm and lasts about 2 hours. The BBQ dinner starts at 6:30 pm and the couscous evening at 7:00 pm; both last about 3 hours. The cruise excursion takes about 2 hours, at a time that fits your ship’s port call.'],
      ['Is it a camel or a dromedary?', 'The animals ridden in Morocco are dromedaries, camels with a single hump. Most guests simply say “camel”, and that is exactly the ride we mean.'],
      ['Is hotel pickup included?', 'Yes, for hotels in Agadir city centre and on the Agadir coast. Pickup is not included from Taghazout, Tamraght, Aourir or Imiwaddar, or from the cruise port.'],
      ['Can children go on the camel ride?', 'Yes, children are welcome. We offer one camel per adult; children under 12 share with a parent for safety, and infants are free. Please tell us your children’s ages when you book.'],
      ['What happens if it rains?', 'The ride is cancelled in rain because camels slip on wet ground. If you are unsure on the day, send us a quick WhatsApp message.'],
      ['I am visiting Agadir on a cruise. Can I join?', 'Yes. We plan the excursion around your ship’s schedule with a time margin, so tell us your all-aboard time when you book. The port transfer is arranged separately and paid directly to the driver. Port formalities, traffic and changes to the ship’s plans are outside our control, which is why we plan generously. We are an independent family business, not connected to any cruise line or the port.'],
      ['Is there a desert or are there sand dunes on the route?', 'No. Our ride goes through Aghroud village and a eucalyptus forest to the mouth of the Souss Massa river. It is a countryside ride near Agadir, not a desert trip.'],
      ['Can we have dinner after the ride? Is there a vegetarian option?', 'Yes: couscous with argan oil or a BBQ dinner, prepared by the family at the ranch. A vegetarian option is possible if you tell us when you book.'],
      ['Who should not take part?', 'Most travelers can join. It is not recommended for people with serious back, hip or heart problems, or for pregnant women. The cruise excursion is not wheelchair accessible.'],
      ['How do I book a camel ride in Agadir?', 'Use the Book button on any experience page, message us on WhatsApp at +212 615 726 781, or email darsouss@gmail.com. We reply within a few hours.'],
    ],
  }
}
