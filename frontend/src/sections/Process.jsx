import "./Process.css";

function Process() {
  return (
    <section className="process-section">

      <div className="process-heading">
        <span>Simple Learning Process</span>

        <h2>
          Your Journey Starts Here
        </h2>
      </div>

      <div className="process-grid">

        <div className="process-card">
          <h3>01</h3>
          <h4>Choose Course</h4>
          <p>
            Explore industry focused programs.
          </p>
        </div>

        <div className="process-card">
          <h3>02</h3>
          <h4>Start Learning</h4>
          <p>
            Learn through live interactive classes.
          </p>
        </div>

        <div className="process-card">
          <h3>03</h3>
          <h4>Build Projects</h4>
          <p>
            Work on portfolio level real projects.
          </p>
        </div>

        <div className="process-card">
          <h3>04</h3>
          <h4>Get Career Support</h4>
          <p>
            Crack interviews confidently.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Process;