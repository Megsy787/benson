const navigation = [
  { name: 'Work', href: '#projects' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <a href="#home" className="footer-wordmark" aria-label="Benson Chome — back to top">
          Benson <em>Chome</em>
        </a>

        <div className="footer-grid">
          <p>
            Cinematographer, Visual Storyteller, and Creative Director based in Nairobi, Kenya.
            Delivering high-impact visual narratives for every production.
          </p>

          <nav className="footer-col" aria-label="Footer">
            <h2>Navigation</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.name}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2>Get in touch</h2>
            <ul>
              <li>
                <a href="mailto:bensonchome80@gmail.com">bensonchome80@gmail.com</a>
              </li>
              <li>
                <a href="tel:+254713806508">+254 713 806 508</a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/benson-chome-343a84373"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://wa.me/qr/7MADDXZXMDE7J1" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>Nairobi, Kenya</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Benson Chome. All rights reserved.</p>
          <p>Cinematographer &amp; Visual Storyteller</p>
        </div>
      </div>
    </footer>
  )
}
