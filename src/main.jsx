import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion, useScroll } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Icon from './components/Icon'
import Home from './pages/Home'
import { Publications, Talks } from './pages/Research'
import * as P from './pages/Other'
import './styles.css'

const routes = {
  '/': Home, '/about': P.About, '/qualifications': P.Qualifications, '/experience': P.Experience, '/subjects': P.Subjects,
  '/publications': Publications, '/research-guidance': P.Guidance, '/books': P.Books, '/awards': P.Awards,
  '/resource-person': Talks, '/development': P.Development, '/responsibilities': P.Responsibilities,
  '/programmes': P.Programmes, '/digital-learning': P.Digital, '/contact': P.Contact, '*': P.NotFound,
}

// Runs when the new page mounts: go to the #anchor, or to the top.
function Arrive({ children }) {
  const { hash } = useLocation()
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [hash])
  return children
}

function App() {
  const location = useLocation()
  const { scrollYProgress } = useScroll()
  const [deep, setDeep] = useState(false)
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setDeep(!e.isIntersecting))
    seen.observe(document.getElementById('top'))
    return () => seen.disconnect()
  }, [])
  return (
    <>
      <div id="top" />
      <a className="skip" href="#main">Skip to content</a>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <Navbar />
      <main id="main">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Arrive>
              <Routes location={location}>
                {Object.entries(routes).map(([path, C]) => <Route key={path} path={path} element={<C />} />)}
              </Routes>
            </Arrive>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      {deep && <button className="to-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0 })}><Icon name="up" /></button>}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode><BrowserRouter><MotionConfig reducedMotion="user"><App /></MotionConfig></BrowserRouter></StrictMode>,
)
