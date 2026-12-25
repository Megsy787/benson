'use client'

import { useEffect, useState } from 'react'
import { ArrowUp, WhatsApp } from '@/components/Icons'

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const update = () => setShowBackToTop(window.scrollY > 600)
    const frame = requestAnimationFrame(update)
    window.addEventListener('scroll', update, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div className="floating-actions">
      <button
        type="button"
        className={`to-top${showBackToTop ? ' is-visible' : ''}`}
        aria-label="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0 })}
      >
        <ArrowUp />
      </button>

      <a
        href="https://wa.me/qr/7MADDXZXMDE7J1"
        className="whatsapp-btn"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp (opens in a new tab)"
      >
        <WhatsApp />
      </a>
    </div>
  )
}
