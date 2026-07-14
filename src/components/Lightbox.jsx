import { useEffect } from "react";

import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

import "../styles/lightbox.css";

const Lightbox = ({
  images,
  selectedImage,
  setSelectedImage,
}) => {

  const previousImage = () => {

    setSelectedImage((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );

  };

  const nextImage = () => {

    setSelectedImage((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );

  };

  useEffect(() => {

    const handleKeyDown = (e) => {

      if (e.key === "Escape") {

        setSelectedImage(null);

      }

      if (e.key === "ArrowLeft") {

        previousImage();

      }

      if (e.key === "ArrowRight") {

        nextImage();

      }

    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

  }, []);

  return (

    <div
      className="lightbox"
      onClick={() => setSelectedImage(null)}
    >

      <button
        className="close-btn"
        onClick={() => setSelectedImage(null)}
      >
        <FiX />
      </button>

      <button
        className="nav-btn left"
        onClick={(e) => {

          e.stopPropagation();

          previousImage();

        }}
      >
        <FiChevronLeft />
      </button>

      <img
        src={images[selectedImage].image}
        alt={images[selectedImage].title}
        className="lightbox-image"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        className="nav-btn right"
        onClick={(e) => {

          e.stopPropagation();

          nextImage();

        }}
      >
        <FiChevronRight />
      </button>

      <div
        className="lightbox-info"
        onClick={(e) => e.stopPropagation()}
      >

        <h2>
          {images[selectedImage].title}
        </h2>

        <p>
          {images[selectedImage].description}
        </p>

      </div>

    </div>

  );

};

export default Lightbox;