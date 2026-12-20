import "./CareerSection.css";

import {
  BriefcaseBusiness,
  MonitorPlay,
  Clock3,
  ArrowRight
} from "lucide-react";

function CareerSection() {

  return (

    <section className="career-section">

      {/* BACKGROUND GLOW */}

      <div className="career-glow one"></div>

      <div className="career-glow two"></div>

      {/* LEFT */}

      <div className="career-left">

        <span className="career-tag">
          Career Focused Learning
        </span>

        <h2>
          Build Skills That
          Companies Actually Need
        </h2>

        <p>
          Learn industry level technologies with practical
          projects, mentorship, live sessions and modern
          career focused learning experience designed for
          ambitious students and working professionals.
        </p>

        <div className="career-points">

          <div className="career-card">

            <div className="career-icon">
              <MonitorPlay />
            </div>

            <div>

              <h3>
                Live Projects
              </h3>

              <p>
                Build portfolio ready projects with
                practical development workflow.
              </p>

            </div>

          </div>

          <div className="career-card">

            <div className="career-icon">
              <BriefcaseBusiness />
            </div>

            <div>

              <h3>
                Placement Guidance
              </h3>

              <p>
                Resume building, interviews and
                complete mentorship support.
              </p>

            </div>

          </div>

          <div className="career-card">

            <div className="career-icon">
              <Clock3 />
            </div>

            <div>

              <h3>
                Flexible Learning
              </h3>

              <p>
                Weekend and evening batches
                for students and professionals.
              </p>

            </div>

          </div>

        </div>

        <button className="career-btn">

          Explore Careers

          <ArrowRight size={18} />

        </button>

      </div>

      {/* RIGHT */}

      <div className="career-right">

        <div className="career-dashboard">

          <div className="dashboard-header">

            <div>

              <h3>
                Career Dashboard
              </h3>

              <span>
                Real Time Progress Tracking
              </span>

            </div>

            <div className="live-status">
              LIVE
            </div>

          </div>

          <div className="dashboard-main-image">

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
              alt="students"
            />

            <div className="image-overlay"></div>

          </div>

          <div className="career-stats">

            <div className="stat-card">

              <h2>12K+</h2>

              <p>Students Enrolled</p>

            </div>

            <div className="stat-card">

              <h2>320+</h2>

              <p>Industry Projects</p>

            </div>

            <div className="stat-card">

              <h2>96%</h2>

              <p>Placement Support</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default CareerSection;