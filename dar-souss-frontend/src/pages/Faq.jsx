import { Link } from 'react-router-dom'
import { useLang, useL, usePaths } from '../i18n'
import { FAQ } from '../i18n/faq'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Faq.css'
import heroImg from '../assets/images/Group3.jpeg'

// FAQ page (French / German only) - same look as the other pages
export default function Faq() {
  const lang = useLang()
  const L = useL()
  const P = usePaths()
  const ref = useScrollReveal()
  const data = FAQ[lang] || FAQ.fr
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__bg"><img src={heroImg} alt="" /></div>
        <div className="container page-hero__content">
          <span className="section-label page-hero__label">{data.eyebrow}</span>
          <div className="divider-line" />
          <h1 className="page-hero__title">{data.title}</h1>
          <p className="page-hero__sub">{data.description}</p>
        </div>
      </section>

      <section className="faq-page">
        <div className="container faq-page__inner fade-up" ref={ref}>
          {data.questions.map(([q, a]) => (
            <details key={q} className="faq-item">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
          <div className="faq-page__cta">
            <Link to={P.contact} className="btn-primary"><span>{data.cta}</span></Link>
            <Link to={P.experiences} className="btn-outline">{L('Browse Experiences', 'Voir les expériences', 'Erlebnisse ansehen')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
