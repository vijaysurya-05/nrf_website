import { useState } from "react";

import creations from "../data/creations";

import Lightbox from "../components/Lightbox";

import "../styles/gallery.css";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main className="gallery-page">

      <section className="gallery-hero">

        <h1>Our Creations</h1>

        <p>
          Every stitch tells a story of elegance, precision and timeless
          craftsmanship. Explore our handcrafted creations made with passion
          and attention to every detail.
        </p>

      </section>

      <section className="gallery-grid">

        {creations.map((item, index) => (

          <div
            key={item.id}
            className="gallery-item"
            onClick={() => setSelectedImage(index)}
          >

            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
            />

            <div className="gallery-overlay">

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <span className="gallery-view">
                Click to View
              </span>

            </div>

          </div>

        ))}

      </section>

      {selectedImage !== null && (

        <Lightbox
          images={creations}
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />

      )}

    </main>
  );
};

export default Gallery;