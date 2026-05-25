
export default function App() {
  return (
    <div>
      <header className="navbar">
        <div className="container nav-content">
          <h1>Rama Industries</h1>
          <nav>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h2>Precision Engineering & Manufacturing Solutions</h2>
          <p>CNC Machining • Fabrication • Industrial Manufacturing</p>
          <button>Get Quote</button>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <h2>About Us</h2>
          <p>
            Rama Industries provides high-quality engineering and manufacturing
            services with modern infrastructure and experienced professionals.
          </p>

          <div className="stats">
            <div className="card">
              <h3>20+</h3>
              <p>Years Experience</p>
            </div>

            <div className="card">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>

            <div className="card">
              <h3>100%</h3>
              <p>Quality Assurance</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section dark">
        <div className="container">
          <h2>Our Services</h2>

          <div className="grid">
            <div className="service-card">
              <h3>CNC Machining</h3>
              <p>Precision machining solutions for industries.</p>
            </div>

            <div className="service-card">
              <h3>Fabrication</h3>
              <p>High-quality metal fabrication services.</p>
            </div>

            <div className="service-card">
              <h3>Industrial Design</h3>
              <p>CAD/CAM and custom engineering solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className="section">
        <div className="container">
          <h2>Workshop Gallery</h2>

          <div className="gallery">
            <img src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop" />
            <img src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1200&auto=format&fit=crop" />
            <img src="https://images.unsplash.com/photo-1581092918484-8313b0c0c5f3?q=80&w=1200&auto=format&fit=crop" />
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container">
          <h2>Contact Us</h2>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message"></textarea>
            <button type="submit">Send Inquiry</button>
          </form>
        </div>
      </section>

      <footer>
        <p>© 2026 Rama Industries. All Rights Reserved.</p>
      </footer>
    </div>
  )
}
