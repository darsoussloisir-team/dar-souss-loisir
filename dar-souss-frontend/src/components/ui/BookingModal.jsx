import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { X, CheckCircle } from 'lucide-react'
import { submitBooking } from '../../services/api'
import { OWNER_EMAIL, mailtoUrl, whatsappUrl as buildWhatsapp } from '../../utils/ownerMail'
import { useL, useLang, useMoney } from '../../i18n'
import './BookingModal.css'

export default function BookingModal({ pkg, onClose }) {
  const L = useL()
  const lang = useLang()
  const money = useMoney()
  const [step, setStep] = useState('form')
  const [serverError, setServerError] = useState('')
  const [whatsappUrl, setWhatsappUrl] = useState('')
  const [mailLink, setMailLink] = useState('')
  const [totalPrice, setTotalPrice] = useState(pkg.prices.adult)

  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { adults: 1, children: 0, infants: 0 }
  })

  const adults   = parseInt(watch('adults')   || 0)
  const children = parseInt(watch('children') || 0)
  const infants  = parseInt(watch('infants')  || 0)

  useEffect(() => {
    setTotalPrice(Math.round((adults * pkg.prices.adult + children * pkg.prices.child) * 100) / 100)
  }, [adults, children, infants, pkg.prices])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1)
  const minDate = tomorrow.toISOString().split('T')[0]

  const onSubmit = async (data) => {
    setServerError('')
    const payload = { ...data, package: pkg.id, adults: parseInt(data.adults), children: parseInt(data.children), infants: parseInt(data.infants) }
    let waUrl = ''
    try {
      const res = await submitBooking(payload)   // best-effort copy saved in the database
      waUrl = res?.whatsapp_url || ''
    } catch (err) {
      const status = err?.response?.status
      if (status >= 400 && status < 500) {
        const detail = err?.response?.data?.detail
        if (Array.isArray(detail)) {
          setServerError(detail.map(e => `${e.loc?.[e.loc.length - 1] || 'field'}: ${e.msg}`).join(' | '))
        } else {
          setServerError(typeof detail === 'string' ? detail : L('Please check your details and try again.', 'Veuillez vérifier vos informations et réessayer.', 'Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut.'))
        }
        return
      }
      // backend asleep or unreachable: the booking request still goes by email / WhatsApp
    }
    const lines = [
      'Hello Dar Souss Loisir,', '',
      'I would like to book the following experience:', '',
      `Experience: ${pkg.name}`,
      `Date: ${data.date}`,
      `Adults: ${payload.adults}   Children: ${payload.children}   Infants: ${payload.infants}`,
      `Estimated total: EUR ${totalPrice}`,
      data.special_notes ? `Notes: ${data.special_notes}` : '', '',
      `Name: ${data.name}`, `Email: ${data.email}`, data.phone ? `Phone / WhatsApp: ${data.phone}` : '',
    ]
    const url = mailtoUrl(`Booking request (${lang.toUpperCase()}): ${pkg.name} on ${data.date} - ${data.name}`, lines)
    setMailLink(url)
    setWhatsappUrl(waUrl || buildWhatsapp(lines.join('\n')))
    setStep('success')
    window.location.href = url   // opens the visitor's email app with everything filled in
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box bm">
        <div className="bm__header">
          <div>
            <p className="bm__pkg-label">{pkg.name}</p>
            <h3 className="bm__title">{L('Book Your Experience', 'Réservez votre expérience', 'Buchen Sie Ihr Erlebnis')}</h3>
          </div>
          <button className="bm__close" onClick={onClose}><X size={18} /></button>
        </div>

        {step === 'form' ? (
          <form className="bm__form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <p className="bm__section">{L('Your Details', 'Vos coordonnées', 'Ihre Angaben')}</p>
            <div className="bm__row">
              <div className="form-group">
                <label className="form-label">{L('Full Name *', 'Nom complet *', 'Vollständiger Name *')}</label>
                <input className="form-input" placeholder="John Smith" {...register('name', { required: L('Required', 'Obligatoire', 'Pflichtfeld'), minLength: { value: 2, message: L('Too short', 'Trop court', 'Zu kurz') } })} />
                {errors.name && <span className="form-error">{errors.name.message}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">{L('Email *', 'E-mail *', 'E-Mail *')}</label>
                <input className="form-input" type="email" placeholder="john@example.com" {...register('email', { required: L('Required', 'Obligatoire', 'Pflichtfeld'), pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: L('Invalid email', 'E-mail invalide', 'Ungültige E-Mail') } })} />
                {errors.email && <span className="form-error">{errors.email.message}</span>}
              </div>
            </div>
            <div className="bm__row">
              <div className="form-group">
                <label className="form-label">{L('Phone / WhatsApp', 'Téléphone / WhatsApp', 'Telefon / WhatsApp')}</label>
                <input className="form-input" type="tel" placeholder="+33 6 12 34 56 78" {...register('phone')} />
              </div>
              <div className="form-group">
                <label className="form-label">{L('Date *', 'Date *', 'Datum *')}</label>
                <input className="form-input" type="date" min={minDate} {...register('date', { required: L('Required', 'Obligatoire', 'Pflichtfeld') })} />
                {errors.date && <span className="form-error">{errors.date.message}</span>}
              </div>
            </div>

            <p className="bm__section">{L('Guests', 'Voyageurs', 'Gäste')}</p>
            <div className="bm__guests">
              {[
                { key: 'adults',   label: L('Adults', 'Adultes', 'Erwachsene'),   sub: L(`${money(pkg.prices.adult)} each`, `${money(pkg.prices.adult)} par personne`, `${money(pkg.prices.adult)} pro Person`), min: 1 },
                { key: 'children', label: L('Children', 'Enfants', 'Kinder'), sub: L(`${money(pkg.prices.child)} each`, `${money(pkg.prices.child)} par personne`, `${money(pkg.prices.child)} pro Person`), min: 0 },
                { key: 'infants',  label: L('Infants', 'Bébés', 'Babys'),  sub: L('Free (sit with parent)', 'Gratuit (avec un parent)', 'Kostenlos (sitzen bei einem Elternteil)'),    min: 0 },
              ].map(g => (
                <div key={g.key} className="bm__guest-row">
                  <div>
                    <span className="bm__guest-label">{g.label}</span>
                    <span className="bm__guest-sub">{g.sub}</span>
                  </div>
                  <input className="form-input bm__count" type="number" min={g.min} max={15} {...register(g.key, { min: g.min })} />
                </div>
              ))}
            </div>

            <div className="form-group">
              <label className="form-label">{L('Special Notes', 'Remarques particulières', 'Besondere Hinweise')}</label>
              <textarea className="form-textarea" rows={3} placeholder={L('Dietary requirements, accessibility needs...', 'Régime alimentaire, besoins d’accessibilité...', 'Ernährungswünsche, Barrierefreiheit...')} {...register('special_notes')} />
            </div>

            <div className="bm__summary">
              <span className="bm__summary-label">{L('Estimated Total', 'Total estimé', 'Geschätzter Gesamtpreis')}</span>
              <span className="bm__summary-price">{money(Number(totalPrice.toFixed(2)))}</span>
            </div>

            {serverError && <div className="bm__error">{serverError}</div>}

            <button type="submit" className="btn-primary bm__submit" disabled={isSubmitting}>
              <span>{isSubmitting ? L('Sending...', 'Envoi...', 'Wird gesendet...') : L('Confirm Booking Request', 'Confirmer la demande de réservation', 'Buchungsanfrage bestätigen')}</span>
            </button>
            <p className="bm__disclaimer">{L('When you press the button, your email app opens with your request already written. You decide whether to send it.', 'Lorsque vous appuyez sur le bouton, votre application e-mail s’ouvre avec votre demande déjà rédigée. Vous décidez de l’envoyer ou non.', 'Wenn Sie auf den Button tippen, öffnet sich Ihre E-Mail-App mit Ihrer fertig geschriebenen Anfrage. Sie entscheiden, ob Sie sie senden.')}</p>
          </form>
        ) : (
          <div className="bm__success">
            <CheckCircle size={48} strokeWidth={1.5} color="var(--green-deep)" />
            <h3>{L('One last step', 'Une dernière étape', 'Ein letzter Schritt')}</h3>
            <p>{L(<>Your email app should now open with your request for <strong>{pkg.name}</strong> ready to send. Please press <strong>Send</strong> to finish. No email app? Write to <strong>{OWNER_EMAIL}</strong> or use WhatsApp.</>, <>Votre application e-mail devrait s’ouvrir avec votre demande pour <strong>{pkg.name}</strong> prête à envoyer. Appuyez sur <strong>Envoyer</strong> pour terminer. Pas d’application e-mail ? Écrivez à <strong>{OWNER_EMAIL}</strong> ou utilisez WhatsApp.</>, <>Ihre E-Mail-App sollte sich jetzt mit Ihrer Anfrage für <strong>{pkg.name}</strong> öffnen. Tippen Sie auf <strong>Senden</strong>, um abzuschließen. Keine E-Mail-App? Schreiben Sie an <strong>{OWNER_EMAIL}</strong> oder nutzen Sie WhatsApp.</>)}</p>
            <div className="bm__success-actions">
              <a href={mailLink} className="btn-primary">{L('Open email again', 'Rouvrir l’e-mail', 'E-Mail erneut öffnen')}</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-whatsapp">{L('Confirm on WhatsApp', 'Confirmer sur WhatsApp', 'Per WhatsApp bestätigen')}</a>
              <button className="btn-outline" onClick={onClose}>{L('Close', 'Fermer', 'Schließen')}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}