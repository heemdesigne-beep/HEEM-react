import { useEffect, useState } from 'react'
import { CHAPTERS } from './data'
import { useScrollChapter } from './hooks'
import { Footer, Header, StickyBar } from './components/Chrome'
import { Hero } from './components/Hero'
import { BeforeAfter, Reels, Showreel, ViewerProvider } from './components/Media'
import { Work } from './components/Work'
import { Courses } from './components/Courses'
import { About, Contact, Faq, Feedback, Partners, Process, Services } from './components/Sections'

const CHAPTER_IDS = CHAPTERS.map((c) => c.id)

export default function App() {
  const { progress, active } = useScrollChapter(CHAPTER_IDS)
  const [isScrolled, setScrolled] = useState(false)

  // The compact timeline joins the header once the hero (and its timeline) leaves the screen.
  // Observing the whole hero keeps this right after instant jumps back to the top.
  useEffect(() => {
    const target = document.getElementById('top')
    if (!target || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(target)
    return () => io.disconnect()
  }, [])

  return (
    <ViewerProvider>
      <a className="skip-link" href="#main">تخطَّ إلى المحتوى</a>
      <Header progress={progress} active={active} isScrolled={isScrolled} />
      <main id="main">
        <Hero progress={progress} active={active} />
        <Showreel />
        <Work />
        <BeforeAfter />
        <Reels />
        <About />
        <Services />
        <Courses />
        <Partners />
        <Feedback />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <StickyBar isVisible={isScrolled && active !== 'contact'} />
    </ViewerProvider>
  )
}
