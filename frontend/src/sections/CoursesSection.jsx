import "./CoursesSection.css";

import {
  FaArrowRight,
  FaClock,
  FaUsers,
  FaStar,
} from "react-icons/fa";

const courses = [
  {
    title: "Full Stack Development",
    desc: "Master MERN Stack with real production level applications and deployment workflow.",
    students: "2.5K Students",
    duration: "6 Months",
    level: "Advanced",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "UI UX Design",
    desc: "Create modern digital experiences with Figma, animations and premium interfaces.",
    students: "1.8K Students",
    duration: "4 Months",
    level: "Beginner",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Data Science & AI",
    desc: "Learn Machine Learning, Python and AI with industry focused practical training.",
    students: "3K Students",
    duration: "8 Months",
    level: "Professional",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Cyber Security",
    desc: "Build ethical hacking and cyber defense skills with live security projects.",
    students: "1.2K Students",
    duration: "5 Months",
    level: "Advanced",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Cloud Computing",
    desc: "Master AWS, DevOps and scalable cloud infrastructure for enterprise applications.",
    students: "2K Students",
    duration: "7 Months",
    level: "Professional",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
  },

  {
    title: "Digital Marketing",
    desc: "Learn SEO, Meta Ads, branding and growth strategies for modern businesses.",
    students: "4K Students",
    duration: "3 Months",
    level: "Beginner",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
];

const CoursesSection = () => {
  return (
    <section className="courses-section">

      <div className="courses-blur blur-one"></div>
      <div className="courses-blur blur-two"></div>

      <div className="section-heading">

        <span>PREMIUM LEARNING EXPERIENCE</span>

        <h2>
          Learn Future Ready Skills
          <br />
          With Industry Experts
        </h2>

        <p>
          Discover immersive career focused programs crafted for students,
          creators and professionals who want to dominate the digital era.
        </p>

      </div>

      <div className="courses-grid">

        {courses.map((course, index) => (

          <div className="course-card" key={index}>

            <div
              className="course-image"
              style={{
                backgroundImage: `url(${course.image})`,
              }}
            >

              <div className="image-overlay"></div>

              <div className="course-top">

                <div className="duration-badge">
                  <FaClock />
                  <span>{course.duration}</span>
                </div>

                <div className="rating-badge">
                  <FaStar />
                  <span>{course.rating}</span>
                </div>

              </div>

              <div className="level-badge">
                {course.level}
              </div>

            </div>

            <div className="course-content">

              <div className="students">

                <FaUsers />

                <span>{course.students}</span>

              </div>

              <h3>{course.title}</h3>

              <p>{course.desc}</p>

              <button className="explore-btn">

                Explore Program

                <FaArrowRight />

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default CoursesSection;