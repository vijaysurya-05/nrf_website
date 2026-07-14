import { Link } from "react-router-dom";

import craftsmanship from "../data/craftsmanship";

const OurWork = () => {
  return (
    <section
      id="about"
      className="our-work"
      data-aos="fade-up"
    >
      <div className="section-title">
        <span></span>

        <h2>Our Work</h2>

        <span></span>
      </div>

      <p className="our-work-text">
        Every stitch reflects precision, creativity and attention to detail.
        Explore a glimpse of our handcrafted creations.
      </p>

      <div className="craft-grid">
        {craftsmanship.map((item) => (
          <div
            className="craft-card"
            key={item.id}
          >
            <img
              src={item.image}
              alt={item.title}
            />

            <div className="craft-overlay">
              <h3>{item.title}</h3>

              <p>{item.category}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="our-work-btn-container">

        <Link
          to="/gallery"
          className="our-work-btn"
        >
          Explore Our Creations →
        </Link>

      </div>
    </section>
  );
};

export default OurWork;