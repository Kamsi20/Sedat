import { useEffect, useState } from 'react'
import { nav } from '../content.js'
import { Logo, Button } from './ui.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])

  return (
    <header className="site-header">
      <Logo />
      <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
        {nav.map(([label, id], i) => <a key={id} href={`#${id}`} className={i === 0 ? 'nav-active' : ''}>{label}</a>)}
        <Button href="#contact">Let's Talk</Button>
      </nav>
      <button type="button" className="menu-toggle lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={open ? 'm6 6 12 12M18 6 6 18' : 'M3 6h18M3 12h18M3 18h18'} /></svg>
      </button>
      {open && <nav id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu lg:hidden">
        {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        <Button href="#contact" className="mt-2" >Let's Talk</Button>
      </nav>}
    </header>
  )
}
