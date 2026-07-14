import testimonials from "../data/testimonials";
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <section
  id="testimonials"
  className="testimonials"
  data-aos="fade-up"
>

      <div className="section-title">
        <span></span>
        <h2>Customer Stories</h2>
        <span></span>
      </div>

      <p className="testimonial-subtitle">
        Every outfit tells a story.
        Here's what our clients have to say.
      </p>

      <div className="testimonial-grid">

        {testimonials.map((item) => (

          <div
            className="testimonial-card"
            key={item.id}
          >

            <div className="stars">

              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />

            </div>

            <p className="review">

              "{item.review}"

            </p>

            <div className="customer">

              <h3>{item.name}</h3>

              <span>{item.location}</span>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
};

export default Testimonials;