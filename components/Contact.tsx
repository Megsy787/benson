'use client'

import { useState } from 'react'
import Reveal from '@/components/Reveal'
import { ArrowUpRight } from '@/components/Icons'

type Status = 'idle' | 'loading' | 'success' | 'error'

const emptyForm = { name: '', email: '', subject: '', message: '' }

const statusMessage: Record<Status, string> = {
  idle: '',
  loading: '',
  success: 'Message sent — thank you. I will get back to you shortly.',
  error: 'That did not send. Please try again, or email me directly.',
}

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm)
  const [status, setStatus] = useState<Status>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const response = await fetch('https://formsubmit.co/ajax/bensonchome80@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to send')

      setFormData(emptyForm)
      setStatus('success')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  const isLoading = status === 'loading'

  return (
    <section id="contact" className="section">
      <div className="container contact-grid">
        <Reveal className="contact-copy">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">
            Ready to bring your vision to life? <em>Let&apos;s create together.</em>
          </h2>
          <p>
            Whether you need a cinematographer for your next production or a photographer for an
            event, I am here to help.
          </p>

          <dl className="contact-lines">
            <div>
              <dt>Email</dt>
              <dd>
                <a href="mailto:bensonchome80@gmail.com">bensonchome80@gmail.com</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href="tel:+254713806508">+254 713 806 508</a>
              </dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Nairobi, Kenya</dd>
            </div>
          </dl>

          <div className="socials">
            <a
              href="https://www.linkedin.com/in/benson-chome-343a84373"
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight />
            </a>
            <a
              href="https://wa.me/qr/7MADDXZXMDE7J1"
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
              <ArrowUpRight />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                required
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Your email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-subject">
                Subject <span>(optional)</span>
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                autoComplete="off"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="form-foot">
              <button type="submit" className="btn btn-primary" disabled={isLoading}>
                {isLoading ? 'Sending…' : 'Send message'}
                {!isLoading && <ArrowUpRight />}
              </button>
              <p
                className={`form-status${status === 'success' ? ' is-success' : ''}${
                  status === 'error' ? ' is-error' : ''
                }`}
                role="status"
                aria-live="polite"
              >
                {statusMessage[status]}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
