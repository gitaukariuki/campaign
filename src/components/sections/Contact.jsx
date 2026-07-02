import {
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaXTwitter
} from "react-icons/fa6";

import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="container">

        <div className="text-center">

          <span className="section-tag">
            Get In Touch
          </span>

          <h2>
            Campaign Office
          </h2>

        </div>

        <div className="contact-grid">

          <div className="contact-card">

            <FaPhone size={32} />

            <h3>Phone</h3>

            <p>+254 700 000000</p>

          </div>

          <div className="contact-card">

            <FaEnvelope size={32} />

            <h3>Email</h3>

            <p>info@campaign.co.ke</p>

          </div>

          <div className="contact-card">

            <FaLocationDot size={32} />

            <h3>Office</h3>

            <p>
              Tebere Ward<br />
              Mwea<br />
              Kirinyaga
            </p>

          </div>

        </div>

        <div className="socials">

          <FaFacebookF />

          <FaWhatsapp />

          <FaInstagram />

          <FaXTwitter />

        </div>

      </div>

    </section>
  );
}

export default Contact;