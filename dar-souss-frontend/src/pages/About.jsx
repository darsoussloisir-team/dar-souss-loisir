import { useL, usePaths } from '../i18n'
const ABOUT_YEARS = new Date().getFullYear() - 2005
import { Link } from 'react-router-dom'
import { Star, ExternalLink } from 'lucide-react'
import { REVIEWS, REVIEW_LINKS } from '../data/content'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './About.css'

import image1 from '../assets/images/Barbecue.jpg'
import image2 from '../assets/images/Barbecue.webp'
import image3 from '../assets/images/camel2.jpg'
import image4 from '../assets/images/Camel.jpg'
import image5 from '../assets/images/camelsRiver.jpg'
import image6 from '../assets/images/GroupOfClients.jpg'
import image7 from '../assets/images/Clients.jpg'
import image8 from '../assets/images/ClientsOnCamels.webp'
import image9 from '../assets/images/ClientsRiver.jpg'
import image10 from '../assets/images/ClientsWearingTraditionalAtires.jpg'
import image11 from '../assets/images/Couscous.jpg'
import image12 from '../assets/images/fresh-bread.webp'
import image13 from '../assets/images/Group2.jpg'
import image14 from '../assets/images/group2.webp'
import image15 from '../assets/images/Group3.jpeg'
import image16 from '../assets/images/group4.jpg'
import image17 from '../assets/images/GroupClients.webp'
import image18 from '../assets/images/GroupOfClients.webp'
import image19 from '../assets/images/river.jpg'
import image20 from '../assets/images/river2.jpg'
import image21 from '../assets/images/sunset.jpg'
import image22 from '../assets/images/sunset-at-the-lake.jpg'
import image23 from '../assets/images/SunsetByTheRiver.jpg'
import image24 from '../assets/images/TeaCakes.webp'

export default function About() {
  return (
    <>
      <PageHero />
      <Story />
      <Pillars />
      <Chef />
      <AllReviews />
      <CtaStrip />
    </>
  )
}

function PageHero() {
  const L = useL()
  return (
    <section className="page-hero">
      <div className="page-hero__bg">
        <img src={image16} alt={L('Camel trek', 'Randonnée à dos de dromadaire', 'Kameltrekking')} />
      </div>
      <div className="container page-hero__content">
        <span className="section-label page-hero__label">{L('Our Story', 'Notre histoire', 'Über uns')}</span>
        <div className="divider-line" />
        <h1 className="page-hero__title">{L(<>{ABOUT_YEARS} years of<br /><em>one singular craft</em></>, <>{ABOUT_YEARS} ans consacrés<br /><em>à un seul métier</em></>, <>{ABOUT_YEARS} Jahre für<br /><em>ein einziges Handwerk</em></>)}</h1>
        <p className="page-hero__sub">{L('A family-run camel ride business in Agadir. We do nothing else, and we have done it since 2005.', 'Une entreprise familiale d’Agadir, spécialisée dans la balade à dos de dromadaire depuis 2005. Rien d’autre, et c’est voulu.', 'Ein Familienbetrieb aus Agadir, der sich seit 2005 ganz auf den Kamelritt konzentriert. Mehr machen wir nicht, und das mit Absicht.')}</p>
      </div>
    </section>
  )
}

function Story() {
  const L = useL()
  const ref1 = useScrollReveal()
  const ref2 = useScrollReveal()
  return (
    <section className="about-story">
      <div className="container">
        <div className="about-story__layout">
          <div className="about-story__images fade-up" ref={ref1}>
            <div className="about-story__img-main">
              <img src={image21} alt={L('The Souss Massa River mouth at sunset', 'L’embouchure du Souss Massa au coucher du soleil', 'Die Mündung des Souss Massa bei Sonnenuntergang')} />
            </div>
            <div className="about-story__img-inset">
              <img src={image24} alt={L('Moroccan mint tea ceremony at the ranch', 'Cérémonie du thé à la menthe au ranch', 'Marokkanische Minztee-Zeremonie auf der Ranch')} />
              <div className="about-story__badge">
                <span className="about-story__badge-n">2005</span>
                <span className="about-story__badge-l">{L('Est. in Agadir', 'Fondé à Agadir', 'Gegründet in Agadir')}</span>
              </div>
            </div>
          </div>

          <div className="about-story__text fade-up d2" ref={ref2}>
            <span className="section-label">{L('Who We Are', 'Qui sommes-nous', 'Wer wir sind')}</span>
            <div className="divider-line" />
            <h2>{L(<>A family business built<br /><em>on a single conviction</em></>, <>Une entreprise familiale née<br /><em>d’une seule conviction</em></>, <>Ein Familienbetrieb, gegründet<br /><em>auf einer einzigen Überzeugung</em></>)}</h2>
            <p>
              {L(`Dar Souss Loisir was born from a simple conviction: that tourists deserve a genuine encounter with nomadic life — not a two-minute photo opportunity on a tired animal surrounded by salespeople.`,
                 `Dar Souss Loisir est né d’une conviction simple : les voyageurs méritent une vraie rencontre avec la vie nomade, et non deux minutes de photo sur un animal fatigué entouré de vendeurs.`,
                 `Dar Souss Loisir entstand aus einer einfachen Überzeugung: Reisende verdienen eine echte Begegnung mit dem Nomadenleben — keine Zwei-Minuten-Fotogelegenheit auf einem müden Tier, umringt von Verkäufern.`)}
            </p>
            <p>
              {L(`From our ranch in Aghroud Bensergao, we take you through the village, across a eucalyptus forest, and down to the mouth of the Souss Massa River, known for its birdlife. Depending on the tide and the day, you may spot flamingos or migratory birds.`,
                 `Depuis notre ranch d’Aghroud Bensergao, nous vous emmenons à travers le village, puis la forêt d’eucalyptus, jusqu’à l’embouchure du Souss Massa, connue pour ses oiseaux. Selon la marée et le jour, vous pourrez peut-être observer des flamants roses ou des oiseaux migrateurs.`,
                 `Von unserer Ranch in Aghroud Bensergao führen wir Sie durch das Dorf, durch einen Eukalyptuswald und hinunter zur Mündung des Souss Massa, die für ihre Vogelwelt bekannt ist. Je nach Gezeiten und Tag können Sie mit etwas Glück Flamingos oder Zugvögel beobachten.`)}
            </p>
            <p>
              {L(`After ${ABOUT_YEARS} years, our approach remains unchanged: one camel per adult (children under 12 share with a parent), a maximum of fifteen guests per tour, no upselling, and a guide who knows every stretch of this land by name. What follows the ride — mint tea, couscous, or a full barbecue — is prepared by a family member who has been cooking Moroccan food for over four decades.`,
                 `Après ${ABOUT_YEARS} ans, notre approche n’a pas changé : un dromadaire par adulte (les enfants de moins de 12 ans partagent avec un parent), quinze voyageurs maximum par balade, aucune vente forcée, et un guide qui connaît chaque coin de cette terre. Ce qui suit la balade — thé à la menthe, couscous ou barbecue complet — est préparé par un membre de la famille qui cuisine marocain depuis plus de quarante ans.`,
                 `Nach ${ABOUT_YEARS} Jahren ist unser Ansatz derselbe geblieben: ein Dromedar pro Erwachsenem (Kinder unter 12 Jahren reiten mit einem Elternteil), höchstens fünfzehn Gäste pro Tour, kein Verkaufsdruck und ein Guide, der jeden Winkel dieses Landes kennt. Was nach der Tour folgt — Minztee, Couscous oder ein komplettes Barbecue — bereitet ein Familienmitglied zu, das seit über vierzig Jahren marokkanisch kocht.`)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pillars() {
  const ref = useScrollReveal()
  const L = useL()
  const items = [
    { num: '01',
      title: L('One Camel per Adult', 'Un dromadaire par adulte', 'Ein Dromedar pro Erwachsenem'),
      body: L('Your comfort and the animal\'s well-being are never negotiated. Children under 12 share with a parent for safety — that is the only exception.', 'Votre confort et le bien-être de l’animal ne se négocient jamais. Les enfants de moins de 12 ans partagent avec un parent pour leur sécurité : c’est la seule exception.', 'Ihr Komfort und das Wohl des Tieres sind nicht verhandelbar. Kinder unter 12 Jahren reiten aus Sicherheitsgründen mit einem Elternteil — das ist die einzige Ausnahme.') },
    { num: '02',
      title: L('No Hidden Agendas', 'Aucune arrière-pensée', 'Keine versteckten Absichten'),
      body: L('We specialise exclusively in camel rides. We do not stop at craft shops, we do not sell excursions mid-ride, and we do not lower prices to compensate for upselling.', 'Nous nous spécialisons exclusivement dans les balades à dos de dromadaire. Pas d’arrêt dans des boutiques d’artisanat, pas de vente d’excursions pendant la balade, pas de prix bradés compensés par des ventes forcées.', 'Wir sind ausschließlich auf Kameltouren spezialisiert. Wir halten nicht an Souvenirläden, verkaufen keine Ausflüge während der Tour und senken keine Preise, um Verkaufsdruck auszugleichen.') },
    { num: '03',
      title: L('Transparent Pricing', 'Des tarifs transparents', 'Transparente Preise'),
      body: L('The price you see on our website is the price you pay. Adults, children, and infants are listed clearly. There are no supplements at pickup.', 'Le prix affiché sur notre site est le prix que vous payez. Adultes, enfants et bébés sont clairement indiqués. Aucun supplément n’est demandé lors de la prise en charge.', 'Der Preis auf unserer Website ist der Preis, den Sie zahlen. Erwachsene, Kinder und Babys sind klar aufgeführt. Bei der Abholung gibt es keine Aufschläge.') },
    { num: '04',
      title: L('Family Cooking', 'Une cuisine de famille', 'Familienküche'),
      body: L('Our chef has over 40 years of culinary expertise. He is a family member who appears regularly at the ranch and whose food is the reason many guests book again.', 'Notre chef a plus de 40 ans d’expérience en cuisine. C’est un membre de la famille, présent régulièrement au ranch, et sa cuisine est la raison pour laquelle de nombreux voyageurs reviennent.', 'Unser Koch hat über 40 Jahre Erfahrung. Er ist ein Familienmitglied, regelmäßig auf der Ranch, und sein Essen ist der Grund, warum viele Gäste wiederkommen.') },
    { num: '05',
      title: L('Animal Welfare', 'Bien-être animal', 'Tierwohl'),
      body: L('Our dromedaries are domestic, calm, and well cared for. We limit group sizes so the animals are never overworked. Tours are cancelled in rain — flat-footed camels slip.', 'Nos dromadaires sont domestiques, calmes et bien soignés. Nous limitons la taille des groupes pour ne jamais surmener les animaux. Les balades sont annulées en cas de pluie : les dromadaires glissent sur sol mouillé.', 'Unsere Dromedare sind zahm, ruhig und gut versorgt. Wir begrenzen die Gruppengröße, damit die Tiere nie überlastet werden. Bei Regen werden die Touren abgesagt — Kamele rutschen auf nassem Boden aus.') },
    { num: '06',
      title: L('Clear Pickup', 'Une prise en charge claire', 'Klare Abholung'),
      body: L('If you stay at one of the relevant Agadir hotels, your guide meets you at reception with your reservation visible. The drive to the ranch is about ten minutes. Cruise passengers are picked up separately from the port.', 'Si vous séjournez dans l’un des hôtels d’Agadir concernés, votre guide vous retrouve à la réception avec votre réservation en main. Le trajet jusqu’au ranch dure environ dix minutes. Les croisiéristes sont pris en charge séparément au port.', 'Wenn Sie in einem der betreffenden Hotels in Agadir wohnen, holt Ihr Guide Sie mit sichtbarer Reservierung an der Rezeption ab. Die Fahrt zur Ranch dauert etwa zehn Minuten. Kreuzfahrtgäste werden separat am Hafen abgeholt.') },
  ]
  return (
    <section className="pillars">
      <div className="container">
        <div className="pillars__header fade-up" ref={ref}>
          <span className="section-label">{L('What Sets Us Apart', 'Ce qui nous distingue', 'Was uns auszeichnet')}</span>
          <div className="divider-line" />
          <h2>{L(<>Six commitments we<br /><em>never compromise on</em></>, <>Six engagements sur lesquels<br /><em>nous ne cédons jamais</em></>, <>Sechs Versprechen, bei denen<br /><em>wir keine Kompromisse machen</em></>)}</h2>
        </div>
        <div className="pillars__grid">
          {items.map((item, i) => <PillarCard key={item.num} item={item} delay={i % 3} />)}
        </div>
      </div>
    </section>
  )
}

function PillarCard({ item, delay }) {
  const ref = useScrollReveal()
  return (
    <div className={`pillar-card fade-up d${delay + 1}`} ref={ref}>
      <span className="pillar-card__num">{item.num}</span>
      <h4 className="pillar-card__title">{item.title}</h4>
      <p className="pillar-card__body">{item.body}</p>
    </div>
  )
}

function Chef() {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <section className="chef">
      <div className="chef__img">
        <img src={image1} alt={L('Traditional Moroccan couscous with argan oil', 'Couscous marocain traditionnel à l’huile d’argan', 'Traditioneller marokkanischer Couscous mit Arganöl')} />
        <div className="chef__img-ov" />
      </div>
      <div className="chef__text fade-up" ref={ref}>
        <span className="section-label" style={{ color: 'var(--green-gold)' }}>{L('Our Kitchen', 'Notre cuisine', 'Unsere Küche')}</span>
        <div className="divider-line" />
        <h2 style={{ color: 'var(--sand-50)' }}>{L(<>Four decades of<br /><em style={{ color: 'var(--terra-400)' }}>Moroccan expertise</em></>, <>Quatre décennies de<br /><em style={{ color: 'var(--terra-400)' }}>savoir-faire marocain</em></>, <>Vier Jahrzehnte<br /><em style={{ color: 'var(--terra-400)' }}>marokkanische Erfahrung</em></>)}</h2>
        <p style={{ color: 'var(--sand-300)', marginBottom: '1.25rem' }}>
          {L(`Our family chef has been cooking Moroccan food for over forty years. He visits the ranch regularly, guides our kitchen, and ensures that every couscous, every barbecue, and every plate of salads reflects what Moroccan hospitality actually tastes like — not what it looks like on a tourist menu.`,
             `Notre chef de famille cuisine marocain depuis plus de quarante ans. Il vient régulièrement au ranch, guide notre cuisine et veille à ce que chaque couscous, chaque barbecue et chaque assiette de salades reflète le vrai goût de l’hospitalité marocaine, et non l’apparence d’un menu pour touristes.`,
             `Unser Familienkoch kocht seit über vierzig Jahren marokkanisch. Er besucht die Ranch regelmäßig, leitet unsere Küche und sorgt dafür, dass jeder Couscous, jedes Barbecue und jeder Salatteller so schmeckt, wie marokkanische Gastfreundschaft wirklich schmeckt — und nicht wie auf einer Touristenkarte.`)}
        </p>
        <p style={{ color: 'var(--sand-300)' }}>
          {L(`Vegetarian options are always available. Simply let us know at the time of booking and we will prepare accordingly.`,
             `Des options végétariennes sont toujours possibles. Indiquez-le simplement lors de la réservation et nous nous adapterons.`,
             `Vegetarische Optionen sind immer möglich. Geben Sie dies einfach bei der Buchung an, und wir bereiten alles entsprechend vor.`)}
        </p>
      </div>
    </section>
  )
}

function AllReviews() {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <section id="reviews" className="all-reviews">
      <div className="container">
        <div className="all-reviews__header fade-up" ref={ref}>
          <span className="section-label">{L('Guest Reviews', 'Avis des voyageurs', 'Gästebewertungen')}</span>
          <div className="divider-line" />
          <h2>{L(<>What travelers say<br /><em>about their experience</em></>, <>Ce que disent les voyageurs<br /><em>de leur expérience</em></>, <>Das sagen Reisende<br /><em>über ihr Erlebnis</em></>)}</h2>
          <div className="all-reviews__links">
            <a href={REVIEW_LINKS.google} target="_blank" rel="noreferrer" className="reviews__platform-link">
              {L('All Google reviews', 'Tous les avis Google', 'Alle Google-Bewertungen')} <ExternalLink size={13} />
            </a>
            <a href={REVIEW_LINKS.viator} target="_blank" rel="noreferrer" className="reviews__platform-link">
              {L('All Viator reviews', 'Tous les avis Viator', 'Alle Viator-Bewertungen')} <ExternalLink size={13} />
            </a>
          </div>
        </div>
        <div className="all-reviews__grid">
          {REVIEWS.map((r, i) => <FullReviewCard key={r.id} review={r} delay={i % 3} />)}
        </div>
      </div>
    </section>
  )
}

function FullReviewCard({ review, delay }) {
  const ref = useScrollReveal()
  return (
    <div className={`full-review fade-up d${delay + 1}`} ref={ref}>
      <div className="full-review__stars">
        {Array.from({ length: review.stars }).map((_, i) => (
          <Star key={i} size={13} fill="var(--green-gold)" color="var(--green-gold)" />
        ))}
      </div>
      <p className="full-review__text">"{review.text}"</p>
      <div className="full-review__footer">
        <div>
          <span className="full-review__name">{review.name}</span>
          <span className="full-review__country">{review.country}</span>
        </div>
        <div className="full-review__meta">
          <span className="full-review__platform">{review.source}</span>
          <span className="full-review__date">{review.date}</span>
        </div>
      </div>
    </div>
  )
}

function CtaStrip() {
  const ref = useScrollReveal()
  const L = useL()
  const P = usePaths()
  return (
    <section className="about-cta fade-up" ref={ref}>
      <div className="container about-cta__inner">
        <h2>{L('Ready to join us?', 'Prêt à nous rejoindre ?', 'Bereit, uns zu begleiten?')}</h2>
        <p>{L('The departure time varies with the season; the exact time is confirmed when you book.', 'L’heure de départ varie selon la saison ; l’horaire exact est confirmé lors de la réservation.', 'Die Abfahrtszeit richtet sich nach der Jahreszeit; die genaue Uhrzeit wird bei der Buchung bestätigt.')}</p>
        <div className="about-cta__actions">
          <Link to={P.experiences} className="btn-primary"><span>{L('Browse Experiences', 'Voir les expériences', 'Erlebnisse ansehen')}</span></Link>
          <Link to={P.contact} className="btn-outline">{L('Get in Touch', 'Nous contacter', 'Kontakt aufnehmen')}</Link>
        </div>
      </div>
    </section>
  )
}