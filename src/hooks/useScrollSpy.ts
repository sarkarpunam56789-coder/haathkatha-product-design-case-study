import { useEffect, useState } from 'react'
export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map(i => document.getElementById(i)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(es => { const v = es.find(e => e.isIntersecting); if (v) setActive(v.target.id) }, { rootMargin: '-25% 0px -65% 0px' })
    els.forEach(e => io.observe(e)); return () => io.disconnect()
  }, [ids])
  return active
}
