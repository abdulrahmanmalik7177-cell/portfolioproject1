"use client"

import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="navbar">
      <a className="brand" href="#top" aria-label="Abdul Rahman portfolio home">
        <span className="brand-mark">AR</span>
        <span>ABDUL<span className="brand-dot">.</span></span>
      </a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's Talk <ArrowUpRight size={15} /></a>
      </nav>
      <button
        className="menu-button"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  )
}
