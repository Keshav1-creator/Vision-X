import "./Internship.css";

function Internship() {
  return (
    <div className="internship-page">

      {/* HERO SECTION */}

      <section className="internship-hero">

        <h1>Internship Program</h1>

        <p>
          Start your professional journey with Vision X.
          Work on real-world projects, learn modern technologies,
          and grow with experienced mentors.
        </p>

        <button className="apply-btn">
          Apply Now
        </button>

      </section>

      {/* BENEFITS SECTION */}

      <section className="benefits-section">

        <h2>Why Join Our Internship?</h2>

        <div className="benefits-grid">

          <div className="benefit-card">
            <div className="benefit-icon">💻</div>

            <h3>Real Projects</h3>

            <p>
              Gain hands-on experience by working
              on real client and company projects.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">👨‍🏫</div>

            <h3>Expert Mentorship</h3>

            <p>
              Learn directly from skilled developers,
              designers, and industry professionals.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">🚀</div>

            <h3>Skill Development</h3>

            <p>
              Improve your technical, communication,
              and teamwork skills.
            </p>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon">📜</div>

            <h3>Certificate</h3>

            <p>
              Receive an internship completion
              certificate from Vision X.
            </p>
          </div>

        </div>

      </section>

      {/* DOMAINS SECTION */}

      <section className="domains-section">

        <h2>Internship Domains</h2>

        <div className="domains-grid">

          <div className="domain-box">
            Frontend Development
          </div>

          <div className="domain-box">
            Backend Development
          </div>

          <div className="domain-box">
            Full Stack Development
          </div>

          <div className="domain-box">
            UI/UX Design
          </div>

          <div className="domain-box">
            Mobile App Development
          </div>

          <div className="domain-box">
            Cloud & DevOps
          </div>

        </div>

      </section>

      {/* PROCESS SECTION */}

      <section className="process-section">

        <h2>Application Process</h2>

        <div className="process-grid">

          <div className="process-card">
            <span>1</span>

            <h3>Apply Online</h3>

            <p>
              Submit your application and resume.
            </p>
          </div>

          <div className="process-card">
            <span>2</span>

            <h3>Interview</h3>

            <p>
              Attend a short interview with our team.
            </p>
          </div>

          <div className="process-card">
            <span>3</span>

            <h3>Start Internship</h3>

            <p>
              Begin working on exciting projects
              and learning opportunities.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Internship;