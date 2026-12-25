import type { CSSProperties } from 'react'
import Image from 'next/image'
import Timecode from '@/components/Timecode'
import { ArrowUpRight } from '@/components/Icons'

const roles = ['Cinematographer', 'Visual Storyteller', 'Creative Director']

const stats = [
  { value: '3', label: 'Years active' },
  { value: '20', label: 'Productions' },
  { value: '6', label: 'Live events' },
]

const step = (i: number) => ({ '--i': i }) as CSSProperties

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status enter" style={step(0)}>
            <span className="status-dot" aria-hidden></span>
            Available for projects — Nairobi, Kenya
          </p>

          <h1 className="hero-title enter" style={step(1)}>
            <span>Benson</span>
            <span>
              <em>Chome</em>
            </span>
          </h1>

          <ul className="hero-roles enter" style={step(2)}>
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>

          <p className="hero-lede enter" style={step(3)}>
            Transforming ideas into captivating visual narratives. From multi-camera live
            broadcasts to intimate cinematic portraits, I combine technical precision with
            creative vision to deliver high-impact productions.
          </p>

          <div className="hero-cta enter" style={step(4)}>
            <a href="#projects" className="btn btn-primary">
              View my work
              <ArrowUpRight />
            </a>
            <a href="#contact" className="text-link">
              Get in touch
              <ArrowUpRight />
            </a>
          </div>

          <dl className="hero-stats enter" style={step(5)}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  <sup>+</sup>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="viewfinder">
          <Image
            src="/static/ben4.jpeg"
            alt="Portrait of Benson Chome"
            fill
            preload
            sizes="(max-width: 960px) 100vw, 40vw"
          />
          <div className="vf-hud" aria-hidden>
            <span className="frame-lines"></span>
            <div className="vf-row vf-row--top">
              <span className="vf-rec">
                <i></i>
                REC <Timecode />
              </span>
              <span>25 FPS</span>
            </div>
            <span className="vf-cross"></span>
            <div className="vf-row vf-row--bottom">
              <span>Benson Chome</span>
              <span className="vf-wb"></span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  )
}
