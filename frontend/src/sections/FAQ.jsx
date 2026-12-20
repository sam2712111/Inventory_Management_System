import "./FAQ.css";

function FAQ() {
  return (
    <section className="faq-section">

      <div className="faq-heading">

        <span>Frequently Asked Questions</span>

        <h2>
          Everything You Need To Know
        </h2>

      </div>

      <div className="faq-container">

        <div className="faq-item">
          <h3>Do you provide placement support?</h3>

          <p>
            Yes. We provide interview preparation, resume guidance,
            mock interviews and portfolio support.
          </p>
        </div>

        <div className="faq-item">
          <h3>Are courses beginner friendly?</h3>

          <p>
            Absolutely. Courses are structured for beginners,
            students and working professionals.
          </p>
        </div>

        <div className="faq-item">
          <h3>Will classes be live?</h3>

          <p>
            Yes. Interactive live sessions with mentors and
            practical project based learning.
          </p>
        </div>

        <div className="faq-item">
          <h3>Can working professionals join?</h3>

          <p>
            Yes. Flexible schedules are available for professionals.
          </p>
        </div>

      </div>

    </section>
  );
}

export default FAQ;