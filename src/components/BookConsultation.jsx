import {
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";

const BookConsultation = () => {
  return (

    <section
      id="contact"
      className="consultation"
      data-aos="zoom-in"
    >

      <h2>
        Ready to Create
        <br />
        Something Beautiful?
      </h2>

      <p>
        Whether it's a bridal blouse,
        designer dress or intricate embroidery,
        we're here to bring your vision to life.
      </p>

      <button>

        BOOK CONSULTATION →

      </button>

      <div className="contact-grid">

        <div className="contact-card">

          <FiPhone />

          <h3>Call Us</h3>

          <span>+91 XXXXX XXXXX</span>

        </div>

        <div className="contact-card">

          <FaWhatsapp />

          <h3>WhatsApp</h3>

          <span>Chat With Us</span>

        </div>

        <div className="contact-card">

          <FiMapPin />

          <h3>Visit Boutique</h3>

          <span>Bangalore, Karnataka</span>

        </div>

      </div>

    </section>

  );
};

export default BookConsultation;