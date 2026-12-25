import Reveal from '@/components/Reveal'
import { ArrowUpRight } from '@/components/Icons'

const services = [
  {
    id: 1,
    title: 'Cinematography',
    description:
      'Professional camera operation for films, commercials, music videos, and events. Every shot is crafted with purpose — precise framing, depth, and light to tell your story beautifully.',
    features: ['Camera Operation', 'Lighting Setup', 'Focus Pulling', 'Gimbal Work'],
  },
  {
    id: 2,
    title: 'Photography',
    description:
      'High-resolution still photography for events, portraits, and corporate sessions. I capture authentic moments with a keen eye for composition and visual storytelling.',
    features: ['Event Photography', 'Portrait Sessions', 'Corporate Shoots', 'Gallery Delivery'],
  },
  {
    id: 3,
    title: 'Live Broadcast & Streaming',
    description:
      'End-to-end live production management for events, church services, award shows, and conferences — multi-camera setups with seamless video switching and real-time streaming.',
    features: ['Multi-Camera Setup', 'Video Switching', 'Live Streaming', 'Tech Operations'],
  },
  {
    id: 4,
    title: 'Creative Direction',
    description:
      'Guiding productions from concept to final frame. I work with clients to develop a cohesive visual language — managing teams, timelines, and creative output under pressure.',
    features: ['Concept Development', 'Crew Leadership', 'On-Set Direction', 'Production Planning'],
  },
  {
    id: 5,
    title: 'Video Editing & Post-Production',
    description:
      'Polished, story-driven edits using Adobe Premiere Pro. From rough cut to final delivery — pacing, color grading, and audio sync handled with precision and style.',
    features: ['Video Editing', 'Color Grading', 'Adobe Premiere Pro', 'Final Delivery'],
  },
  {
    id: 6,
    title: 'Event Coverage',
    description:
      'Full-day coverage for graduations, award ceremonies, corporate events, and celebrations. Comprehensive photo and video packages tailored to the scale of your event.',
    features: ['Full-Day Coverage', 'Photo + Video', 'Highlight Reels', 'Same-Week Delivery'],
  },
]

export default function Services() {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <Reveal className="section-head section-head--split">
          <p className="eyebrow">Services</p>
          <h2 className="section-title">
            From behind the lens to <em>behind the scenes.</em>
          </h2>
          <p className="section-lede">
            I bring creative and technical expertise to every production, big or small.
          </p>
        </Reveal>

        <ul className="service-list">
          {services.map((service) => (
            <Reveal as="li" key={service.id} className="service-row">
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features" aria-label={`${service.title} includes`}>
                {service.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>

        <Reveal className="services-cta">
          <p>Have a project in mind?</p>
          <a href="#contact" className="btn btn-primary">
            Let&apos;s talk
            <ArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
