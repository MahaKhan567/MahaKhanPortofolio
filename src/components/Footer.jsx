import { ArrowUp, Linkedin } from 'lucide-react'
import { portfolio } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-display text-xl">Maha Khan</p>
          <p className="mt-2 text-xs text-white/35">Junior .NET Full-Stack Developer · © {new Date().getFullYear()}</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noreferrer"
            className="footer-icon"
            aria-label="Maha Khan on LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a href="#home" className="footer-icon" aria-label="Back to top">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
