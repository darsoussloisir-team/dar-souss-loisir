import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Phone, Mail, MapPin, CheckCircle, Clock } from 'lucide-react'
import { submitContact } from '../services/api'
import { OWNER_EMAIL, mailtoUrl, whatsappUrl as buildWhatsapp } from '../utils/ownerMail'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useL, useLang } from '../i18n'
import './Contact.css'
import image18 from '../assets/images/GroupClients.webp'

export default function Contact() {
  const L = useL()
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__bg">
          <img src={image18} alt={L('Contact Dar Souss Loisir', 'Contacter Dar Souss Loisir', 'Dar Souss Loisir kontaktieren')} />
        </div>
        <div className="container page-hero__content">
          <span className="section-label page-hero__label">{L('Get in Touch', 'Nous contacter', 'Kontakt aufnehmen')}</span>
          <div className="divider-line" />
          <h1 className="page-hero__title">{L(<>Book a camel ride<br /><em>in Agadir</em></>, <>Réserver une balade<br /><em>en dromadaire à Agadir</em></>, <>Kamelritt in Agadir<br /><em>buchen</em></>)}</h1>
          <p className="page-hero__sub">{L('Questions about our experiences, availability, or anything else — we reply within a few hours.', 'Une question sur nos expériences, les disponibilités ou autre chose ? Nous répondons en quelques heures.', 'Fragen zu unseren Erlebnissen, zur Verfügbarkeit oder zu etwas anderem? Wir antworten innerhalb weniger Stunden.')}</p>
        </div>
      </section>

      <section className="contact-page">
        <div className="container">
          <div className="contact-page__layout">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      <MapSection />
    </>
  )
}

function ContactInfo() {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <div className="contact-info fade-up" ref={ref}>
      <span className="section-label">{L('Direct Contact', 'Contact direct', 'Direkter Kontakt')}</span>
      <div className="divider-line" />
      <h2 className="contact-info__title">{L(<>The fastest way<br /><em>is WhatsApp</em></>, <>Le moyen le plus rapide<br /><em>est WhatsApp</em></>, <>Am schnellsten geht es<br /><em>über WhatsApp</em></>)}</h2>
      <p className="contact-info__body">
        {L(`For booking confirmations and quick questions, WhatsApp is always the fastest channel. Send us a message and we will get back to you within a few hours, every day.`,
           `Pour confirmer une réservation ou poser une question rapide, WhatsApp est toujours le canal le plus rapide. Envoyez-nous un message et nous vous répondons en quelques heures, tous les jours.`,
           `Für Buchungsbestätigungen und kurze Fragen ist WhatsApp immer der schnellste Weg. Schreiben Sie uns, und wir antworten Ihnen täglich innerhalb weniger Stunden.`)}
      </p>

      <div className="contact-info__details">
        <a href="tel:+212615726781" className="contact-info__detail">
          <div className="contact-info__icon"><Phone size={15} /></div>
          <div>
            <span className="contact-info__detail-label">{L('Phone & WhatsApp', 'Téléphone et WhatsApp', 'Telefon & WhatsApp')}</span>
            <span className="contact-info__detail-value">+212 615 726 781</span>
          </div>
        </a>
        <a href={`mailto:${OWNER_EMAIL}`} className="contact-info__detail">
          <div className="contact-info__icon"><Mail size={15} /></div>
          <div>
            <span className="contact-info__detail-label">{L('Email', 'E-mail', 'E-Mail')}</span>
            <span className="contact-info__detail-value">{OWNER_EMAIL}</span>
          </div>
        </a>
        <div className="contact-info__detail">
          <div className="contact-info__icon"><MapPin size={15} /></div>
          <div>
            <span className="contact-info__detail-label">{L('Location', 'Lieu', 'Standort')}</span>
            <span className="contact-info__detail-value">{L('Aghroud Village, Bensergao, Agadir', 'Village d’Aghroud, Bensergao, Agadir', 'Dorf Aghroud, Bensergao, Agadir')}</span>
          </div>
        </div>
        <div className="contact-info__detail">
          <div className="contact-info__icon"><Clock size={15} /></div>
          <div>
            <span className="contact-info__detail-label">{L('Departure Times', 'Horaires de départ', 'Abfahrtszeiten')}</span>
            <span className="contact-info__detail-value">{L('Varies by season, confirmed when you book', 'Variable selon la saison, confirmé à la réservation', 'Je nach Jahreszeit, bei der Buchung bestätigt')}</span>
          </div>
        </div>
      </div>

      <a
        href={`https://wa.me/212615726781?text=${encodeURIComponent(L('Hello, I have a question about your camel rides.', 'Bonjour, j’ai une question sur vos balades à dos de dromadaire.', 'Hallo, ich habe eine Frage zu Ihren Kameltouren.'))}`}
        target="_blank"
        rel="noreferrer"
        className="btn-whatsapp"
      >
        {L('Open WhatsApp', 'Ouvrir WhatsApp', 'WhatsApp öffnen')}
      </a>
    </div>
  )
}

function ContactForm() {
  const L = useL()
  const lang = useLang()
  const [submitted, setSubmitted] = useState(false)
  const [serverError, setServerError] = useState('')
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [mailLink, setMailLink] = useState('')
  const ref = useScrollReveal()

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  const onSubmit = async (data) => {
    setServerError('')
    let waUrl = ''
    try {
      const res = await submitContact(data)   // best-effort copy saved in the database
      waUrl = res?.whatsapp_url || ''
    } catch (err) {
      const status = err?.response?.status
      if (status >= 400 && status < 500) {
        const msg = err?.response?.data?.detail
        setServerError(typeof msg === 'string' ? msg : L('Please check your details and try again.', 'Veuillez vérifier vos informations et réessayer.', 'Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.'))
        return
      }
      // backend asleep or unreachable: the message still goes by email
    }
    const url = mailtoUrl(`Website message (${lang.toUpperCase()}) from ${data.name}`, [
      'Hello Dar Souss Loisir,', '',
      data.message, '',
      `Name: ${data.name}`, `Email: ${data.email}`, data.phone ? `Phone / WhatsApp: ${data.phone}` : '',
    ])
    setMailLink(url)
    setWhatsappUrl(waUrl || buildWhatsapp(`${L('Hello, I am', 'Bonjour, je suis', 'Hallo, ich bin')} ${data.name}. ${data.message}`))
    setSubmitted(true)
    window.location.href = url
  }

  return (
    <div className="contact-form-wrap fade-up d2" ref={ref}>
      {!submitted ? (
        <>
          <div className="contact-form-wrap__header">
            <span className="section-label">{L('Send a Message', 'Envoyer un message', 'Nachricht senden')}</span>
          </div>
          <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="form-group">
              <label className="form-label">{L('Full Name *', 'Nom complet *', 'Vollständiger Name *')}</label>
              <input className="form-input" placeholder={L('Your name', 'Votre nom', 'Ihr Name')} {...register('name', { required: L('Required', 'Obligatoire', 'Pflichtfeld'), minLength: { value: 2, message: L('Too short', 'Trop court', 'Zu kurz') } })} />
              {errors.name && <span className="form-error">{errors.name.message}</span>}
            </div>

            <div className="contact-form__row">
              <div className="form-group">
                <label className="form-label">{L('Email *', 'E-mail *', 'E-Mail *')}</label>
                <input className="form-input" type="email" placeholder="your@email.com" {...register('email', { required: L('Required', 'Obligatoire', 'Pflichtfeld'), pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: L('Invalid email', 'E-mail invalide', 'Ungültige E-Mail') } })} />
                {errors.email && <span className="form-error">{errors.email.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">{L('Phone / WhatsApp', 'Téléphone / WhatsApp', 'Telefon / WhatsApp')}</label>
                <input className="form-input" type="tel" placeholder="+33 6 12 34 56 78" {...register('phone')} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{L('Your Message *', 'Votre message *', 'Ihre Nachricht *')}</label>
              <textarea className="form-textarea" rows={5} placeholder={L('How can we help? Ask about our experiences, availability, or accessibility.', 'Comment pouvons-nous vous aider ? Posez vos questions sur nos expériences, les disponibilités ou l’accessibilité.', 'Wie können wir helfen? Fragen Sie nach unseren Erlebnissen, der Verfügbarkeit oder der Barrierefreiheit.')} {...register('message', { required: L('Required', 'Obligatoire', 'Pflichtfeld'), minLength: { value: 10, message: L('Message too short', 'Message trop court', 'Nachricht zu kurz') } })} />
              {errors.message && <span className="form-error">{errors.message.message}</span>}
            </div>

            {serverError && <div className="contact-form__error">{serverError}</div>}

            <button type="submit" className="btn-primary contact-form__submit" disabled={isSubmitting}>
              <span>{isSubmitting ? L('Sending...', 'Envoi...', 'Wird gesendet...') : L('Send Message', 'Envoyer le message', 'Nachricht senden')}</span>
            </button>
          </form>
        </>
      ) : (
        <div className="contact-success">
          <CheckCircle size={44} strokeWidth={1.5} color="var(--green-deep)" />
          <h3>{L('Almost done', 'Presque terminé', 'Fast geschafft')}</h3>
          <p>{L(<>Your email app should open with your message ready. Please press <strong>Send</strong> to finish. No email app? Write to <strong>{OWNER_EMAIL}</strong> or continue on WhatsApp.</>, <>Votre application e-mail devrait s’ouvrir avec votre message prêt à envoyer. Appuyez sur <strong>Envoyer</strong> pour terminer. Pas d’application e-mail ? Écrivez à <strong>{OWNER_EMAIL}</strong> ou continuez sur WhatsApp.</>, <>Ihre E-Mail-App sollte sich mit der fertigen Nachricht öffnen. Tippen Sie auf <strong>Senden</strong>, um abzuschließen. Keine E-Mail-App? Schreiben Sie an <strong>{OWNER_EMAIL}</strong> oder machen Sie per WhatsApp weiter.</>)}</p>
          <a href={mailLink} className="btn-primary">{L('Open email again', 'Rouvrir l’e-mail', 'E-Mail erneut öffnen')}</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-whatsapp">{L('Continue on WhatsApp', 'Continuer sur WhatsApp', 'Per WhatsApp fortfahren')}</a>
        </div>
      )}
    </div>
  )
}

function MapSection() {
  const ref = useScrollReveal()
  const L = useL()
  return (
    <section className="contact-map fade-up" ref={ref}>
      <div className="container">
        <div className="contact-map__inner">
          <div className="contact-map__text">
            <span className="section-label">{L('Find Us', 'Nous trouver', 'So finden Sie uns')}</span>
            <div className="divider-line" />
            <h3>{L('Aghroud Village, Bensergao', 'Village d’Aghroud, Bensergao', 'Dorf Aghroud, Bensergao')}</h3>
            <p>{L('Our ranch is about ten minutes from the Agadir city centre. If you stay at one of the relevant Agadir hotels, simply give us your hotel name when booking and your guide will meet you at reception. Cruise passengers: a round-trip taxi between Agadir port and the ranch can be arranged separately for €30 per vehicle, paid directly to the driver.', 'Notre ranch se trouve à environ dix minutes du centre d’Agadir. Si vous séjournez dans l’un des hôtels d’Agadir concernés, indiquez-nous simplement le nom de votre hôtel lors de la réservation : votre guide vous retrouvera à la réception. Croisiéristes : un taxi aller-retour entre le port d’Agadir et le ranch peut être organisé séparément pour 30 € par véhicule, payé directement au chauffeur.', 'Unsere Ranch liegt etwa zehn Minuten vom Zentrum von Agadir entfernt. Wenn Sie in einem der betreffenden Hotels in Agadir wohnen, nennen Sie uns bei der Buchung einfach Ihr Hotel, und Ihr Guide holt Sie an der Rezeption ab. Kreuzfahrtgäste: Ein Taxi hin und zurück zwischen dem Hafen von Agadir und der Ranch kann separat für 30 € pro Fahrzeug organisiert werden, direkt beim Fahrer zu bezahlen.')}</p>
            <a href="https://maps.google.com/?q=Aghroud+Bensergao+Agadir+Morocco" target="_blank" rel="noreferrer" className="btn-outline">{L('Open in Google Maps', 'Ouvrir dans Google Maps', 'In Google Maps öffnen')}</a>
          </div>
          <div className="contact-map__map">
            <iframe title="Dar Souss Loisir" src="https://maps.google.com/maps?q=Aghroud+Bensergao+Agadir+Morocco&output=embed" width="100%" height="100%" style={{ border: 0 }} loading="lazy" allowFullScreen />
          </div>
        </div>
      </div>
    </section>
  )
}