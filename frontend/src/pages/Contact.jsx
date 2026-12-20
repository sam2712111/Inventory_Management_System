import "./Contact.css";

function Contact() {
  return (
    <section className="contact">

      <div className="contact-glow glow-1"></div>
      <div className="contact-glow glow-2"></div>

      <div className="contact-container">

        {/* HEADER */}
        <div className="contact-header">

          <span className="badge">Contact Us</span>

          <h1>
            Get in touch with us
          </h1>

          <p>
            We are here to help you with any questions, support or collaboration requests.
          </p>

        </div>

        {/* CONTACT INFO */}
        <div className="contact-info">

          <div className="info-card">
            <h3>Email</h3>
            <p>support@ims.com</p>
          </div>

          <div className="info-card">
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-card">
            <h3>Location</h3>
            <p>Kolkata, India</p>
          </div>

        </div>

        {/* FORM */}
        <div className="contact-form">

          <form>

            <div className="row">
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>

            <input type="email" placeholder="Email Address" />

            <input type="text" placeholder="Subject" />

            <textarea placeholder="Your Message"></textarea>

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;