import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <h1>About Vision X</h1>

        <p>
          Vision X is a modern digital company focused on building
          innovative, scalable, and impactful technology solutions
          for startups, businesses, and organizations.
        </p>
      </section>

      {/* MISSION + VISION */}
      <section className="about-cards">

        <div className="about-card">
          <h2>Our Mission</h2>

          <p>
            To empower businesses through cutting-edge technology,
            creative design, and scalable digital solutions.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>

          <p>
            To become a globally recognized technology company
            delivering innovation, quality, and transformation.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Values</h2>

          <p>
            Innovation, integrity, teamwork, creativity,
            and customer satisfaction drive everything we build.
          </p>
        </div>

      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">

        <h2>Why Choose Vision X?</h2>

        <div className="why-us-grid">

          <div className="why-box">
            <h3>Modern Technology</h3>
            <p>
              We use modern tools and frameworks to build
              high-performance applications.
            </p>
          </div>

          <div className="why-box">
            <h3>Creative Design</h3>
            <p>
              Our UI/UX approach focuses on clean,
              responsive, and engaging experiences.
            </p>
          </div>

          <div className="why-box">
            <h3>Expert Team</h3>
            <p>
              We collaborate with passionate developers,
              designers, and innovators.
            </p>
          </div>

          <div className="why-box">
            <h3>Client Focused</h3>
            <p>
              We prioritize client goals and build
              solutions tailored to business needs.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default About;