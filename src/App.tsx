import { useEffect, useMemo } from 'react'
import Header, { SideNav } from './components/Header'
import { useScrollSpy } from './hooks/useScrollSpy'
import { SECTIONS } from './lib/links'
import Overview from './sections/01-Overview'
import Problem from './sections/02-Problem'
import Research from './sections/03-Research'
import Competitors from './sections/04-Competitors'
import Strategy from './sections/05-Strategy'
import Flows from './sections/06-Flows'
import Design from './sections/07-Design'
import Solution from './sections/08-Solution'
import Responsive from './sections/09-Responsive'
import Learnings from './sections/10-Learnings'
export default function App() {
  const ids = useMemo(() => SECTIONS.map(s => s.id), [])
  const active = useScrollSpy(ids)
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.05 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el)); return () => io.disconnect()
  }, [])
  return (
    <>
      <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header active={active} />
      <div className="mx-auto flex max-w-7xl gap-10 px-5">
        <SideNav active={active} />
        <main id="content" className="min-w-0 flex-1"><Overview /><Problem /><Research /><Competitors /><Strategy /><Flows /><Design /><Solution /><Responsive /><Learnings /></main>
      </div>
      <footer className="border-t border-brown/20 py-8 text-center text-sm text-brown/70">HaathKatha case study by Punam Sarkar. A self-initiated product design project.</footer>
    </>
  )
}
