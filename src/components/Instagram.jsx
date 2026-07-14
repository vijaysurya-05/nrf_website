import gallery from "../data/gallery";
import { FaInstagram } from "react-icons/fa";

const instagramLink =
  "https://www.instagram.com/new_rich_fashions/";

const Instagram = () => {
  return (
    <section
      id="gallery"
      className="instagram"
      data-aos="fade-up"
    >

      <div className="section-title">

        <span></span>

        <h2>Follow Our Journey</h2>

        <span></span>

      </div>

      <p className="instagram-subtitle">
        From custom blouse stitching to elegant embroidery,
        discover the latest creations from Our Boutique.
      </p>

      <div className="instagram-grid">

        {gallery.map((item) => (

          <a
            key={item.id}
            href={instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="instagram-card"
          >

            <img
              src={item.image}
              alt="Aura Boutique"
            />

            <div className="instagram-overlay">

              <FaInstagram />

              <span>View on Instagram</span>

            </div>

          </a>

        ))}

      </div>

      <a
        href={instagramLink}
        target="_blank"
        rel="noopener noreferrer"
        className="instagram-btn"
      >
        Follow @NewRichFashions
      </a>

    </section>
  );
};

export default Instagram;