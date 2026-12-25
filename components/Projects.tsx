'use client'

import { useState } from 'react'
import type { CSSProperties } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from '@/components/Icons'

type Category = 'live' | 'cinematic' | 'stills'

type Project = {
  id: number
  title: string
  description: string
  category: Category
  image: string
  alt: string
  tags: string[]
  link: string | null
  /** Wide cards take two thirds of a row; the rest take one third. */
  wide?: boolean
  /** CSS object-position for the crop. */
  position?: string
  /** Optional punch-in on the image, with the point to zoom towards. */
  zoom?: number
  origin?: string
}

// Ordered so the "All" view tiles as wide + narrow, narrow + wide, wide + narrow.
const projects: Project[] = [
  {
    id: 7,
    title: '80+1 Covenant Years',
    description:
      'Served as the main photographer for this milestone celebration — capturing every heartfelt moment, portrait, and memory of a landmark day with precision and artistry.',
    category: 'stills',
    image: '/static/80-plus-1-web.jpg',
    alt: 'A congregation with raised hands facing a stage of leaders at the 80+1 Covenant Years celebration',
    tags: ['Main Photographer', 'Portraiture', 'Event Coverage'],
    link: 'https://bigben98.pixieset.com/801yearscovenantyears/',
    wide: true,
    position: '50% 30%',
  },
  {
    id: 1,
    title: 'Manyani KWS Cadet Graduation',
    description:
      'VIP Camera Operations for high-profile graduation ceremony involving national leadership.',
    category: 'live',
    image: '/static/ben3.jpeg',
    alt: 'Benson operating a broadcast camera on a tripod at the Manyani parade ground',
    tags: ['Live Switching', 'Camera Op'],
    link: null,
    zoom: 1.35,
    origin: '42% 40%',
  },
  {
    id: 2,
    title: 'Tukuza Awards Kenya',
    description:
      'Multi-camera coverage of the prestigious Tukuza Awards at KICC, capturing award-winning moments.',
    category: 'live',
    image: '/static/ben2.jpeg',
    alt: 'Benson framing a shot on a cinema camera beside the stage at the Tukuza Awards',
    tags: ['Event Coverage', 'Live Streaming'],
    link: null,
    position: '50% 100%',
  },
  {
    id: 3,
    title: 'Creative Narrative Direction',
    description:
      'Directing and producing high-quality cinematic content with a focus on powerful storytelling.',
    category: 'cinematic',
    image: '/static/vid.jpeg',
    alt: 'A hand adjusting the touchscreen of a rigged cinema camera',
    tags: ['Directing', 'Storytelling'],
    link: null,
    wide: true,
  },
  {
    id: 5,
    title: 'Production Logistics',
    description:
      'Coordinating complex shoots and ensuring every technical aspect aligns with the creative vision.',
    category: 'cinematic',
    image: '/static/production-logistics.jpeg',
    alt: 'An on-camera monitor showing two musicians being filmed',
    tags: ['Production', 'Leadership'],
    link: null,
    wide: true,
  },
  {
    id: 4,
    title: 'Visual Perspectives',
    description:
      'Exploring human connection and environmental beauty through high-resolution still photography.',
    category: 'stills',
    image: '/static/ben2.jpeg',
    alt: 'Close view of Benson checking focus on his camera',
    tags: ['Portraiture', 'Composition'],
    link: null,
    zoom: 1.75,
    origin: '58% 33%',
  },
]

const categoryLabel: Record<Category, string> = {
  live: 'Live event',
  cinematic: 'Cinematic',
  stills: 'Photography',
}

const filters: { id: 'all' | Category; name: string }[] = [
  { id: 'all', name: 'All' },
  { id: 'live', name: 'Live events' },
  { id: 'cinematic', name: 'Cinematic' },
  { id: 'stills', name: 'Photography' },
]

const count = (id: 'all' | Category) =>
  id === 'all' ? projects.length : projects.filter((p) => p.category === id).length

export default function Projects() {
  const [filter, setFilter] = useState<'all' | Category>('all')

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head section-head--split">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">
            Live broadcasts, cinematic projects <em>and stills.</em>
          </h2>
          <p className="section-lede">
            A showcase of my work in video production — combining the visionary storytelling of
            a director with technical precision.
          </p>
        </div>

        <div className="work-toolbar" role="group" aria-label="Filter work by type">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className="filter-btn"
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.name}
              <sup>{count(f.id)}</sup>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            className={`work-grid${filter === 'all' ? '' : ' is-filtered'}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {visible.map((project) => (
              <article
                key={project.id}
                className={`work-card${project.wide ? ' work-card--wide' : ''}`}
              >
                <div className="work-media">
                  <div
                    className="work-media-inner"
                    style={
                      {
                        '--zoom': project.zoom ?? 1,
                        '--origin': project.origin ?? 'center',
                      } as CSSProperties
                    }
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1320px) 66vw, 880px"
                      style={{ objectPosition: project.position ?? 'center' }}
                    />
                  </div>
                  <span className="frame-lines" aria-hidden></span>
                </div>

                <div className="work-body">
                  <p className="work-kicker">
                    <span>{categoryLabel[project.category]}</span>
                    <span>{project.tags.join(' · ')}</span>
                  </p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      View gallery
                      <ArrowUpRight />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
