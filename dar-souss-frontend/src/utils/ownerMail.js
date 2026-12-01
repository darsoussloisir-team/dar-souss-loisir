// One place for the business email. Change it here and it changes everywhere.
export const OWNER_EMAIL = 'darsouss@gmail.com'
export const OWNER_WHATSAPP = '212615726781'

// Builds a "mailto:" link: opens the visitor's own email app with the message
// already written. The visitor reads it and presses Send themselves.
export function mailtoUrl(subject, lines) {
  const body = lines.filter(line => line !== null && line !== undefined && line !== '').join('\r\n')
  return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function whatsappUrl(text) {
  return `https://wa.me/${OWNER_WHATSAPP}?text=${encodeURIComponent(text)}`
}
