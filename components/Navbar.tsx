'use client'

import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import ThemeSwitch from '@/components/ThemeSwitch'
import { ArrowUpRight } from '@/components/Icons'

const navLinks = [
  { name: 'Work', id: 'projects' },
  { name: 'Services', id: 'services' },
  { name: 'About', id: 'about' },
  { name: 'Experience', id: 'experience' },
  { name: 'Contact', id: 'contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const update = () => {
      setIsScrolled(window.scrollY > 24)

      // The active section is the last one whose top has passed the upper third of the screen.
      const line = window.innerHeight * 0.35
      let current = ''
      for (const { id } of navLinks) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActiveSection(current)
    }

    const frame = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 961px)')
    const onBreakpoint = () => {
      if (desktop.matches) setIsMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onBreakpoint)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onBreakpoint)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  const headerClass = ['site-header', isScrolled && 'is-scrolled', isMenuOpen && 'is-open']
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClass}>
      <div className="container header-inner">
        <a href="#home" className="brand" onClick={closeMenu} aria-label="Benson Chome — home">
          <span className="brand-name">Benson Chome</span>
          <span className="brand-tag">Cinematographer</span>
        </a>

        <nav id="primary-nav" className="primary-nav" aria-label="Primary">
          <ul>
            {navLinks.map((link, i) => (
              <li key={link.id} style={{ '--i': i } as CSSProperties}>
                <a
                  href={`#${link.id}`}
                  className={activeSection === link.id ? 'is-active' : undefined}
                  aria-current={activeSection === link.id ? 'location' : undefined}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Only shown inside the mobile menu */}
          <div className="nav-extra">
            <ThemeSwitch />
            <a href="#contact" className="btn btn-primary btn-sm" onClick={closeMenu}>
              Start a project
              <ArrowUpRight />
            </a>
          </div>
        </nav>

        <div className="header-actions">
          <ThemeSwitch />
          <a href="#contact" className="btn btn-ghost btn-sm">
            Start a project
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="primary-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}
