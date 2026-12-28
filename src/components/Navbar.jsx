import { useEffect, useState } from 'react'
import { Download, FolderKanban, Home, Mail, Menu, UserRound, Wrench, X } from 'lucide-react'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
]

const mobileLinks = [
  ['home', 'Home', Home],
  ['about', 'About', UserRound],
  ['skills', 'Skills', Wrench],
  ['projects', 'Projects', FolderKanban],
  ['contact', 'Contact', Mail],
]

export default function Navbar({ activeSection }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-8" aria-label="Primary">
        <a href="#home" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-mint/30 bg-mint/10 font-display text-lg text-mint transition-transform group-hover:-rotate-6">
            MK
          </span>
          <span className="hidden text-sm font-medium tracking-wide text-white/90 sm:block">Maha Khan</span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? 'nav-link-active' : ''}`}
            >
              {label}
            </a>
          ))}
          <a href="/Maha_Khan_Professional_CV_HD.pdf" download className="button button-small">
            <Download size={15} />
            CV
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`lg:hidden ${open ? 'grid' : 'hidden'} border-t border-white/10 bg-ink/95 px-5 py-5 backdrop-blur-xl`}
      >
        <div className="grid gap-2">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-4 py-3 text-sm ${activeSection === id ? 'bg-mint/10 text-mint' : 'text-white/70'}`}
            >
              {label}
            </a>
          ))}
          <a href="/Maha_Khan_Professional_CV_HD.pdf" download className="mt-2 button button-small justify-center">
            <Download size={15} />
            Download CV
          </a>
        </div>
      </div>

      <nav
        className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-white/10 bg-ink/95 px-2 pt-2 backdrop-blur-xl lg:hidden"
        aria-label="Mobile primary"
      >
        {mobileLinks.map(([id, label, Icon]) => {
          const active = activeSection === id
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl px-1 text-[10px] transition-colors ${
                active ? 'bg-mint/10 text-mint' : 'text-white/45'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={19} strokeWidth={active ? 2.4 : 2} />
              <span>{label}</span>
            </a>
          )
        })}
      </nav>
    </header>
  )
}
