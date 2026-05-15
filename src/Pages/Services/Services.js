import "./Services.css";

function Services() {
  return (
    <div className="services-page">

      {/* HERO SECTION */}

      <section className="services-hero">

        <h1>Our Services</h1>

        <p>
          Vision X delivers modern digital solutions
          designed to help businesses grow, innovate,
          and succeed in the digital world.
        </p>

      </section>

      {/* SERVICES GRID */}

      <section className="services-container">

        <div className="service-box">
          <div className="service-icon">🌐</div>

          <h2>Web Development</h2>

          <p>
            Professional responsive websites and web
            applications built with modern technologies.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">📱</div>

          <h2>App Development</h2>

          <p>
            High-performance mobile and desktop
            applications for startups and enterprises.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">🎨</div>

          <h2>UI/UX Design</h2>

          <p>
            Modern, user-friendly, and visually engaging
            interface and experience design.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">☁️</div>

          <h2>Cloud Solutions</h2>

          <p>
            Secure cloud hosting, deployment,
            and scalable infrastructure management.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">⚙️</div>

          <h2>Software Solutions</h2>

          <p>
            Custom software systems tailored to
            business workflows and productivity.
          </p>
        </div>

        <div className="service-box">
          <div className="service-icon">📈</div>

          <h2>Digital Marketing</h2>

          <p>
            SEO, branding, social media management,
            and online growth strategies.
          </p>
        </div>

      </section>

      {/* PROCESS SECTION */}

      <section className="process-section">

        <h2>How We Work</h2>

        <div className="process-grid">

          <div className="process-card">
            <span>01</span>
            <h3>Planning</h3>

            <p>
              Understanding business requirements
              and project goals.
            </p>
          </div>

          <div className="process-card">
            <span>02</span>
            <h3>Design</h3>

            <p>
              Creating modern and intuitive
              user experiences.
            </p>
          </div>

          <div className="process-card">
            <span>03</span>
            <h3>Development</h3>

            <p>
              Building scalable and efficient
              digital solutions.
            </p>
          </div>

          <div className="process-card">
            <span>04</span>
            <h3>Launch</h3>

            <p>
              Deploying and maintaining
              reliable products.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Services;