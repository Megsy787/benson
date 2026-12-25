import Image from 'next/image'
import Reveal from '@/components/Reveal'
import { ArrowDown } from '@/components/Icons'

const skillGroups = [
  {
    title: 'Cinematography & Camera',
    skills: [
      'Camera Operation',
      'Focus Pulling',
      'Lighting Design',
      'Gimbal',
      'Composition',
      'Visual Aesthetics',
    ],
  },
  {
    title: 'Post-Production',
    skills: ['Video Editing', 'Adobe Premiere Pro', 'Color Grading'],
  },
  {
    title: 'Direction & Live',
    skills: [
      'Creative Directing',
      'Live Streaming',
      'Video Switching',
      'Crew Leadership',
      'Production Planning',
    ],
  },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <Reveal as="figure" className="about-figure">
            <div className="about-photo">
              <Image
                src="/static/ben3.jpeg"
                alt="Benson Chome Makau looking through the viewfinder of a broadcast camera on a parade ground"
                fill
                sizes="(max-width: 960px) 100vw, 40vw"
              />
            </div>
            <figcaption>On location — Manyani, Kenya</figcaption>
          </Reveal>

          <Reveal className="about-copy">
            <p className="eyebrow">About</p>
            <h2 className="section-title">
              Every frame, a blend of storytelling and <em>technical excellence.</em>
            </h2>

            <div className="about-text">
              <p>
                I am a dedicated visual professional with a passion for{' '}
                <strong>Cinematography</strong> and <strong>Creative Direction</strong>. My journey
                has taken me from the energy of live award shows like the Tukuza Awards to
                specialized VIP camera operations for high-profile events in Manyani.
              </p>
              <p>
                Whether I am directing a live stream, producing a cinematic project, or capturing
                the perfect still, my focus is on delivering a narrative that resonates. I thrive
                on the challenge of high-pressure environments, ensuring every production is
                seamless and visually stunning.
              </p>
            </div>

            <dl className="facts">
              <div>
                <dt>Name</dt>
                <dd>Benson Chome Makau</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>Nairobi, Kenya</dd>
              </div>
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
            </dl>

            <a
              href="/static/Benson_Chome_CV.pdf"
              className="btn btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV
              <ArrowDown className="icon-down" />
            </a>
          </Reveal>
        </div>

        <div className="skills">
          <Reveal>
            <p className="eyebrow">Skills</p>
            <h3 className="skills-title">Technical expertise</h3>
          </Reveal>

          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <Reveal key={group.title} className="skill-group" delay={i * 0.08}>
                <h4>{group.title}</h4>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
