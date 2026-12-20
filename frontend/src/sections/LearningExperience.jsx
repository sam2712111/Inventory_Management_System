import "./LearningExperience.css";

import {
  MonitorPlay,
  BriefcaseBusiness,
  BadgeCheck,
  UserRound,
  ArrowRight
} from "lucide-react";

const LearningExperience = () => {

  return (

    <section className="learning-section">

      {/* LEFT SIDE */}

      <div className="learning-left">

        <div className="experience-badge">
          Future Ready Education
        </div>

        <h2>
          Practical Learning
          <br />
          With Real Experience
        </h2>

        <p>
          Learn through interactive classes,
          live mentorship, practical assignments
          and real industry workflows designed
          for students and professionals.
        </p>

        <div className="experience-points">

          <div className="point-card">

            <div className="point-icon">
              <MonitorPlay />
            </div>

            <div>
              <h4>Live Interactive Sessions</h4>

              <span>
                Real time classes with premium learning support.
              </span>
            </div>

          </div>

          <div className="point-card">

            <div className="point-icon">
              <BriefcaseBusiness />
            </div>

            <div>
              <h4>Industry Projects</h4>

              <span>
                Work on real world production level projects.
              </span>
            </div>

          </div>

          <div className="point-card">

            <div className="point-icon">
              <BadgeCheck />
            </div>

            <div>
              <h4>Professional Certification</h4>

              <span>
                Build strong portfolios and certifications.
              </span>
            </div>

          </div>

        </div>

        <button className="experience-btn">

          Explore Learning

          <ArrowRight size={18} />

        </button>

      </div>

      {/* RIGHT SIDE */}

      <div className="learning-right">

        <div className="dashboard-wrapper">

          <div className="dashboard-header">

            <div>
              <h3>Learning Dashboard</h3>

              <span>Modern Education System</span>
            </div>

            <div className="status-live">
              LIVE
            </div>

          </div>

          <div className="dashboard-stats">

            <div className="stat-box">

              <div className="stat-icon">
                <UserRound />
              </div>

              <h2>12K+</h2>

              <p>Students</p>

            </div>

            <div className="stat-box">

              <div className="stat-icon">
                <MonitorPlay />
              </div>

              <h2>320+</h2>

              <p>Classes</p>

            </div>

            <div className="stat-box">

              <div className="stat-icon">
                <BriefcaseBusiness />
              </div>

              <h2>150+</h2>

              <p>Projects</p>

            </div>

            <div className="stat-box">

              <div className="stat-icon">
                <BadgeCheck />
              </div>

              <h2>98%</h2>

              <p>Success Rate</p>

            </div>

          </div>

          <div className="dashboard-chart">

            <div className="chart-line"></div>

            <div className="chart-bars">

              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>

            </div>

          </div>

        </div>

        <div className="glow-circle one"></div>

        <div className="glow-circle two"></div>

      </div>

    </section>
  );
};

export default LearningExperience;