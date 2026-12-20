import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="testimonial-heading">
        <span>Student Success Stories</span>

        <h2>
          Loved By Students & Professionals
        </h2>
      </div>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <p>
            The learning experience completely changed my career.
            The mentorship and projects helped me get placed.
          </p>

          <h4>Rahul Sharma</h4>
          <span>Frontend Developer</span>
        </div>

        <div className="testimonial-card">
          <p>
            Modern teaching methods, practical assignments and
            incredible support from mentors.
          </p>

          <h4>Ananya Roy</h4>
          <span>UI UX Designer</span>
        </div>

        <div className="testimonial-card">
          <p>
            Perfect for working professionals. Flexible schedule
            and industry relevant learning.
          </p>

          <h4>Priyanshu Das</h4>
          <span>MERN Developer</span>
        </div>

      </div>

    </section>
  );
}

export default Testimonials;