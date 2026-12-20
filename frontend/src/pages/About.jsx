import "./About.css";

function About() {
  return (
    <section className="about">

      <div className="about-container">

        <div className="about-header">

          <span className="about-tag">
            About Our Institution
          </span>

          <h1>
            Institution Management System
          </h1>

          <p className="intro">
            A dedicated digital platform designed to support modern educational institutions
            with efficient academic and administrative management solutions.
          </p>

        </div>

        <div className="about-body">

          <div className="about-block">
            <h2>Who We Are</h2>
            <p>
              Institution Management System is a structured academic management platform
              developed to simplify institutional operations. We aim to support schools,
              colleges, and training centers with a reliable and organized digital system.
            </p>
          </div>

          <div className="about-block">
            <h2>What We Do</h2>
            <p>
              We provide tools for managing students, staff, attendance, examinations,
              academic records, and communication. Our system ensures smooth coordination
              between all departments of an institution.
            </p>
          </div>

          <div className="about-block">
            <h2>Our Purpose</h2>
            <p>
              Our purpose is to reduce manual workload in educational institutions and
              replace traditional processes with efficient, transparent, and digital workflows.
            </p>
          </div>

        </div>

        <div className="about-footer">

          <div className="info-box">
            <h3>Reliability</h3>
            <p>Stable and consistent system performance for daily operations.</p>
          </div>

          <div className="info-box">
            <h3>Efficiency</h3>
            <p>Reduces administrative workload and improves productivity.</p>
          </div>

          <div className="info-box">
            <h3>Security</h3>
            <p>Ensures safe handling of institutional data and records.</p>
          </div>

          <div className="info-box">
            <h3>Scalability</h3>
            <p>Suitable for small to large educational institutions.</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;