const services = [
  {
    title: "Blouse Stitching",
    description: "Elegant custom saree blouses tailored perfectly.",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900",
  },

  {
    title: "Dress Stitching",
    description: "Designer dresses stitched exactly to your measurements.",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
  },

  {
    title: "Embroidery",
    description: "Beautiful hand and machine embroidery for every outfit.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="services"
      data-aos="fade-up"
    >

      <div className="section-title">

        <span></span>

        <h2>Our Services</h2>

        <span></span>

      </div>

      <p className="services-subtitle">
        Tailored with precision. Designed with passion.
      </p>

      <div className="category-grid">

        {services.map((item) => (
          <div
            className="category-card"
            key={item.title}
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div className="overlay">

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <button>

                Learn More →

              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Services;