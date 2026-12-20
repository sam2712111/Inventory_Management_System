import "./WhyChoose.css";

import {
  Rocket,
  Laptop,
  Target,
  GraduationCap,
  Globe,
  Award
} from "lucide-react";

function WhyChoose() {

  const features = [

    {
      icon: <Rocket size={34} />,
      title: "Industry Ready Skills",
      desc:
        "Learn modern technologies and tools used by top companies and real world production teams."
    },

    {
      icon: <Laptop size={34} />,
      title: "Live Project Training",
      desc:
        "Build premium portfolio projects with practical implementation and real development workflow."
    },

    {
      icon: <Target size={34} />,
      title: "Career Support",
      desc:
        "Get placement guidance, resume building, mock interviews and portfolio improvement support."
    },

    {
      icon: <GraduationCap size={34} />,
      title: "Expert Mentors",
      desc:
        "Learn directly from experienced industry mentors and professional developers."
    },

    {
      icon: <Globe size={34} />,
      title: "Flexible Learning",
      desc:
        "Weekend and flexible class schedules designed for students and working professionals."
    },

    {
      icon: <Award size={34} />,
      title: "Premium Experience",
      desc:
        "Modern learning environment with advanced infrastructure and interactive support."
    }

  ];

  return (

    <section className="why-section">

      <div className="why-bg-circle one"></div>

      <div className="why-bg-circle two"></div>

      <div className="why-top">

        <span className="why-tag">
          WHY CHOOSE US
        </span>

        <h2>
          Modern Learning Experience
          Designed For Future Careers
        </h2>

        <p>
          We combine industry focused learning,
          practical implementation, premium mentorship
          and modern education infrastructure to help
          students and professionals grow faster.
        </p>

      </div>

      <div className="why-grid">

        {features.map((item, index) => (

          <div className="why-card" key={index}>

            <div className="why-icon">
              {item.icon}
            </div>

            <h3>
              {item.title}
            </h3>

            <p>
              {item.desc}
            </p>

            <div className="card-glow"></div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default WhyChoose;