import { ArrowUpRight } from 'lucide-react'

export function Footer() {
  return (
    <footer>
      <a className="brand" href="#top" aria-label="Back to top">
        <span className="brand-mark">AR</span>
        <span>ABDUL<span className="brand-dot">.</span></span>
      </a>
      <p>© 2026 Abdul Rahman</p>
      <a className="back-top" href="#top">Back to top <ArrowUpRight size={14} /></a>
    </footer>
  )
}
