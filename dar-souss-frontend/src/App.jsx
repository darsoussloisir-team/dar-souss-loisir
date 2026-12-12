import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/ui/WhatsAppButton'
import ChatWidget from './components/ui/ChatWidget'
import Seo from './components/Seo'
import { LangContext, langFromPath } from './i18n'
import { ROUTES } from './data/seo'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import Faq from './pages/Faq'
import ExperiencesIndex from './pages/ExperiencesIndex'
import ExperienceDetail from './pages/Experiences/ExperienceDetail'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => { if (!hash) window.scrollTo(0, 0) }, [pathname, hash])
  return null
}

// One design for every language: the language is read from the URL (/fr/..., /de/..., or English)
function Layout({ children }) {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  return (
    <LangContext.Provider value={lang}>
      <Seo />
      <Navbar />
      {children}
      <Footer />
      <WhatsAppButton />
      <ChatWidget />
    </LangContext.Provider>
  )
}

const EXP = { sunset: 'ride', bbq: 'bbq', couscous: 'food', cruise: 'cruise' }

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          {['en', 'fr', 'de'].map(lang => [
            <Route key={`${lang}-home`} path={ROUTES.home[lang]} element={<Home />} />,
            <Route key={`${lang}-about`} path={ROUTES.about[lang]} element={<About />} />,
            <Route key={`${lang}-exps`} path={ROUTES.experiences[lang]} element={<ExperiencesIndex />} />,
            <Route key={`${lang}-gallery`} path={ROUTES.gallery[lang]} element={<Gallery />} />,
            <Route key={`${lang}-contact`} path={ROUTES.contact[lang]} element={<Contact />} />,
            ...Object.entries(EXP).map(([id, key]) => (
              <Route key={`${lang}-${id}`} path={ROUTES[key][lang]} element={<ExperienceDetail packageId={id} />} />
            )),
          ])}
          <Route path={ROUTES.faq.en} element={<Faq />} />
          <Route path={ROUTES.faq.fr} element={<Faq />} />
          <Route path={ROUTES.faq.de} element={<Faq />} />
          <Route path="/fr/*" element={<Navigate to="/fr/" replace />} />
          <Route path="/de/*" element={<Navigate to="/de/" replace />} />
          <Route path="/experiences/:packageId" element={<ExperienceDetail />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
