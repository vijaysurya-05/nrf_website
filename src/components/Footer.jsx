import {
  FiMapPin,
  FiPhone,
  FiMail,
} from "react-icons/fi";

import {
  FaInstagram,
  FaWhatsapp,
  FaFacebookF,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer
  className="footer"
  data-aos="fade"
>

      <div className="footer-container">

        <div className="footer-column">

          <h2>AURA</h2>

          <p>
            Boutique & Tailoring Studio
          </p>

          <span>
            Crafting elegance with precision,
            passion and timeless craftsmanship.
          </span>

        </div>

        <div className="footer-column">

          <h3>Quick Links</h3>

          <ul>

            <li>Home</li>
            <li>Services</li>
            <li>Gallery</li>
            <li>About</li>
            <li>Contact</li>

          </ul>

        </div>

        <div className="footer-column">

          <h3>Contact</h3>

          <p>

            <FiMapPin />

            Mangalore, Karnataka

          </p>

          <p>

            <FiPhone />

            +91 XXXXX XXXXX

          </p>

          <p>

            <FiMail />

            aura@email.com

          </p>

        </div>

        <div className="footer-column">

          <h3>Business Hours</h3>

          <p>Monday - Saturday</p>

          <p>9:00 AM - 7:00 PM</p>

          <p>Sunday Closed</p>

          <div className="socials">

            <FaInstagram />

            <FaWhatsapp />

            <FaFacebookF />

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 Aura Boutique.
        All Rights Reserved.

      </div>

    </footer>
  );
};

export default Footer;