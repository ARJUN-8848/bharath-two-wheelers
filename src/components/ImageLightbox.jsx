
import React, { useEffect, useState } from "react";
import "./ImageLightbox.css";

export default function ImageLightbox({ images, activeIndex, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(activeIndex);
  const [zoomed, setZoomed] = useState(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setZoomed(false);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setZoomed(false);
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") nextImage();
      if (event.key === "ArrowLeft") prevImage();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, images.length]);

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      
      <button
        className="lightbox-close"
        onClick={onClose}
        aria-label="Close image"
      >
        &times;
      </button>

      <button
        className="lightbox-prev"
        onClick={(event) => {
          event.stopPropagation();
          prevImage();
        }}
        aria-label="Previous image"
      >
        &#10094;
      </button>

      <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
        <img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Gallery image ${currentIndex + 1}`}
          className={`lightbox-image ${zoomed ? "zoomed" : ""}`}
          onClick={() => setZoomed((prev) => !prev)}
        />

        <div className="lightbox-counter">
          {currentIndex + 1} / {images.length}
        </div>

        <div className="lightbox-hint">
          CLICK IMAGE TO {zoomed ? "ZOOM OUT" : "ZOOM IN"}
        </div>
      </div>

      <button
        className="lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          nextImage();
        }}
        aria-label="Next image"
      >
        &#10095;
      </button>

    </div>
  );
}
