import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <h2>Scholar Node</h2>
          <h2>Institution Management System</h2>
          <p>
            A modern platform built to simplify education management and make
            daily academic operations smoother.
          </p>
        </div>

        <div className="footer-middle">
          <h4>Quick Links</h4>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Features</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer-right">
          <h4>Get in Touch</h4>
          <p>Email: support@ims.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Kolkata, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 IMS. All Rights Reserved.</span>
      </div>
    </footer>
  );
}

export default Footer;