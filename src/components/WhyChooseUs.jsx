const features = [
  {
    icon: "✂️",
    title: "Perfect Fit",
    text: "Every outfit is stitched to your exact measurements, ensuring comfort, confidence and elegance.",
  },

  {
    icon: "🧵",
    title: "Premium Craftsmanship",
    text: "Every stitch is carefully finished with precision and attention to detail.",
  },

  {
    icon: "🎨",
    title: "Custom Designs",
    text: "Your ideas inspire every design. We tailor every piece to match your unique style.",
  },

  {
    icon: "🤝",
    title: "Personal Consultation",
    text: "From fabric selection to the final fitting, we work closely with every client.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
  className="why-section"
  data-aos="fade-up"
>

      <div className="section-title">

        <span></span>

        <h2>Why Clients Trust Us</h2>

        <span></span>

      </div>

      <p className="why-subtitle">
        Every creation reflects our dedication to quality,
        craftsmanship and personal attention.
      </p>

      <div className="why-grid">

        {features.map((feature) => (

          <div
            className="why-card"
            key={feature.title}
          >

            <div className="why-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.text}</p>

          </div>

        ))}

      </div>

    </section>
  );
};

export default WhyChooseUs;