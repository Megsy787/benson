import Reveal from '@/components/Reveal'

const experiences = [
  {
    id: 1,
    title: 'Accountant',
    company: 'SkyFaiba',
    location: 'Nairobi',
    period: '2024 – Present',
    description: [
      'Expertly manage complex bank and ledger reconciliations to ensure accuracy, maintain data integrity, and resolve discrepancies.',
      'Streamline accounts payable processes, optimizing working capital and maintaining positive supplier relationships.',
      'Oversee accounts receivable cycles, effectively reducing outstanding debts and improving cash flow.',
      'Conduct internal audits and generate detailed financial reports for executive decision-making and regulatory compliance.',
      'Collaborate on formulating comprehensive annual budgets and track actual performance.',
      'Manage inventory control, ensuring accurate stock reconciliation and effective safeguarding of assets.',
    ],
  },
  {
    id: 2,
    title: 'Video Producer',
    company: 'Reconciliation at the Cross Ministry',
    location: 'Nairobi',
    period: '2023 – Present',
    description: [
      'Operate professional camera systems to capture high-quality cinematic visuals under varying lighting conditions.',
      'Lead creative and technical teams on set to execute artistic visions and deliver compelling visual narratives.',
      'Manage complex live broadcasts and multi-camera productions, engineering and operating video switchers.',
      'Assemble and refine raw footage into polished final cuts using advanced post-production software for pacing, color grading, and sound design.',
    ],
  },
  {
    id: 3,
    title: 'Freelance Camera Operator',
    company: 'Independent Projects',
    location: 'Kenya',
    period: 'Completed',
    description: [
      'Tukuza Award: Served as a core Camera Operator, capturing high-quality live event footage for the prestigious award ceremony.',
      'Manyani NSY Graduation: Operated professional camera equipment executing precise framing and focus for event broadcasting and archiving.',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Career</p>
          <h2 className="section-title">Professional experience</h2>
        </Reveal>

        <ol className="exp-list">
          {experiences.map((exp) => (
            <Reveal as="li" key={exp.id} className="exp-row">
              <p className="exp-period">{exp.period}</p>
              <div className="exp-role">
                <h3>{exp.title}</h3>
                <p>
                  {exp.company} — {exp.location}
                </p>
              </div>
              <ul className="exp-points">
                {exp.description.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
