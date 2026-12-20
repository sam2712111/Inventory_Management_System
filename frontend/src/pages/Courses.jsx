import "./Courses.css";
import CoursesSection from "../sections/CoursesSection";
import CTA from "../sections/CTA";

function Courses() {
  return (
    <section className="courses">

  

        {/* HEADER */}
   <CoursesSection />

      

      {/* CTA SECTION (your existing component) */}
      <CTA />

    </section>
  );
}

export default Courses;