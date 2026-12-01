import "./Footer.css";
import { FaFacebook, FaInstagram, FaPinterest } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-top">

        <div className="footer-about">
          <h1>GLAMIFY</h1>
          <p>
            At our salon we prioritise your unique experience.
            We take the time to know you and your needs.
            Our goal is to create a sustainable, luxurious
            experience that makes you feel great.
          </p>
        </div>

        <div className="newsletter">
          <h3>Subscribe to our newsletter</h3>

          <form className="subscribe-form">
            <input
              type="email"
              placeholder="name@email.com"
            />

            <button type="submit">
              Subscribe  
            </button>
          </form>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <div>
          <h3>Pages</h3>

          <a href="/">Services</a>
          <a href="/">About</a>
          <a href="/">Contact</a>
          <a href="/">Blog</a>
        </div>

        <div>
          <h3>Contact</h3>

          <p>123 Victoria Street</p>
          <p>NYC USA</p>
          <p>(111) 222-3345</p>
          <p>info@glamify.com</p>

          <div className="social">
            <FaFacebook />
            <FaInstagram />
            <FaPinterest />
          </div>
        </div>

        <div>
          <h3>Opening hours</h3>

          <p>MON-FRI : 8am - 8pm</p>
          <p>SAT-SUN : 11am - 7pm</p>
        </div>

      </div>

      <p className="copyright">
        ©2023 Glamify Salon
      </p>

    </footer>
  );
}