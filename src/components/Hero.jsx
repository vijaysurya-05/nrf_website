import { Link } from "react-scroll";
import { FiArrowRight } from "react-icons/fi";

const Hero = () => {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <p className="subtitle">
          CUSTOM TAILORING & DESIGN
        </p>

        <h1>
          Crafted
          <br />
          For Every
          <br />
          Occasion
        </h1>

        <p className="description">
          Designer blouse stitching, custom dresses and
          elegant embroidery crafted with precision,
          creativity and attention to every detail.
        </p>

        <Link
          to="contact"
          smooth={true}
          duration={700}
          offset={-80}
        >

          <button className="hero-btn">

            <span>
              BOOK A CONSULTATION
            </span>

            <FiArrowRight className="arrow" />

          </button>

        </Link>

      </div>

    </section>
  );
};

export default Hero;