import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from "react-icons/fa";
import "./ContactSection.css";

export default function Contact() {
  return (
    <section className="contact-section">
      <div className="contact-left">
        <h1>CONTACT</h1>

        <div className="contact-item">
          <FaMapMarkerAlt className="icon" />
          <h3>ADDRESS</h3>
          <p>123 Victoria Street, NYC USA</p>
        </div>

        <div className="contact-item">
          <FaPhoneAlt className="icon" />
          <h3>CONTACT</h3>
          <p>(111) 222-3345</p>
          <p>info@glamify.com</p>
        </div>

        <div className="contact-item">
          <FaClock className="icon" />
          <h3>HOURS</h3>
          <p>MON-FRI : 8am - 8pm</p>
          <p>SAT-SUN : 11am - 7pm</p>
        </div>
      </div>

      <div className="contact-right">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=New+York&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}