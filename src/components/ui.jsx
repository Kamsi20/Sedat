import { company, contactInfo,  nav } from '../content.js'

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label={`${company.name} home`}>
      <Mark className="size-10" />
      <span className="font-serif text-xl tracking-[.12em] text-white sm:text-2xl">SEDAT<span className="text-gold">.</span></span>
    </a>
  )
}

export function Mark({ className = '' }) {
  return (
    <span className={`grid shrink-0 place-items-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 48 48" className="size-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M24 3 43 14v20L24 45 5 34V14L24 3Z" />
        <path d="m24 3 0 13 19-2M24 16 5 14m19 2v29M13 20l11 7 11-7M13 29l11 7 11-7" />
      </svg>
    </span>
  )
}

export function Label({ children }) {
  return <p className="eyebrow"><span aria-hidden="true">✳</span>{children}</p>
}

export function Heading({ top, bottom, className = '' }) {
  return <h2 className={`section-heading ${className}`}>{top} <span>{bottom}</span></h2>
}

export function Button({ href, children, variant = 'primary', className = '' }) {
  return <a href={href} className={`button ${variant === 'ghost' ? 'button-ghost' : ''} ${className}`}>{children}<span aria-hidden="true">↗</span></a>
}
