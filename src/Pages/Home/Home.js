import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* HERO SECTION */}

      <section className="hero-section">

        <div className="hero-content">

          <h1>
            Empowering Innovation with Vision X
          </h1>

          <p>
            We build modern websites, scalable applications,
            digital solutions, and innovative technology
            experiences for startups and businesses.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Explore Services
            </button>

            <button className="secondary-btn">
              Contact Us
            </button>
          </div>

        </div>

      </section>

      {/* SERVICES SECTION */}

      <section className="services-section">

        <h2>Our Services</h2>

        <div className="services-grid">

          <div className="service-card">
            <h3>Web Development</h3>

            <p>
              Responsive and high-performance websites
              built using modern technologies.
            </p>
          </div>

          <div className="service-card">
            <h3>App Development</h3>

            <p>
              Mobile and desktop applications designed
              for performance and scalability.
            </p>
          </div>

          <div className="service-card">
            <h3>UI/UX Design</h3>

            <p>
              Clean, engaging, and user-focused interface
              and experience design.
            </p>
          </div>

          <div className="service-card">
            <h3>Cloud Solutions</h3>

            <p>
              Secure cloud infrastructure and deployment
              solutions for businesses.
            </p>
          </div>

        </div>

      </section>

      {/* WHY CHOOSE US */}

      <section className="why-section">

        <h2>Why Choose Vision X?</h2>

        <div className="why-grid">

          <div className="why-card">
            <h3>Modern Technology</h3>
            <p>
              We use modern frameworks and scalable
              architectures.
            </p>
          </div>

          <div className="why-card">
            <h3>Creative Team</h3>
            <p>
              Skilled developers and designers focused
              on innovation.
            </p>
          </div>

          <div className="why-card">
            <h3>Fast Delivery</h3>
            <p>
              Efficient workflows to deliver quality
              projects on time.
            </p>
          </div>

        </div>

      </section>

      {/* CTA SECTION */}

      <section className="cta-section">

        <h2>Ready to Build Something Amazing?</h2>

        <p>
          Partner with Vision X and transform your ideas
          into reality.
        </p>

        <button className="cta-btn">
          Get Started
        </button>

      </section>

    </div>
  );
}

export default Home;