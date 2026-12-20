import "./StatsSection.css";

function StatsSection() {
  return (
    <section className="stats-section">

      <div className="stats-grid">

        <div className="stats-card">
          <h2>10K+</h2>
          <p>Active Students</p>
        </div>

        <div className="stats-card">
          <h2>120+</h2>
          <p>Professional Courses</p>
        </div>

        <div className="stats-card">
          <h2>150+</h2>
          <p>Industry Mentors</p>
        </div>

        <div className="stats-card">
          <h2>95%</h2>
          <p>Placement Support</p>
        </div>

      </div>

    </section>
  );
}

export default StatsSection;