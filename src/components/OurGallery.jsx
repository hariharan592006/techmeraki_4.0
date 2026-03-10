import React, { useState, useEffect } from "react";
import "./OurGallery.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

/* SAMPLE IMAGE IMPORTS */
import img1 from "../images/techmeraki.jpg";

const carouselImages = [img1, img1, img1, img1];

const galleryData = {
  2023: [img1, img1, img1, img1, img1, img1, img1, img1],
  2024: [img1, img1, img1, img1, img1, img1, img1],
  2025: [img1, img1, img1, img1, img1, img1, img1],
  2026: [img1, img1, img1, img1, img1, img1]
};

function OurGallery() {

  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeYear, setActiveYear] = useState("2025");
  const [visibleCount, setVisibleCount] = useState(6);

  /* AUTO SLIDE */

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === carouselImages.length - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const images = galleryData[activeYear];

  return (
    <section className="gallery-section">

      <div className="gallery-container">

        <h2 className="gallery-title">Our Gallery</h2>
        <p className="gallery-subtitle">
          Explore moments from our events and workshops
        </p>

        {/* CAROUSEL */}

        <div className="gallery-carousel">

          <button
            className="carousel-btn left"
            onClick={() =>
              setCurrentSlide(
                currentSlide === 0
                  ? carouselImages.length - 1
                  : currentSlide - 1
              )
            }
          >
            <ChevronLeft />
          </button>

          <img
            src={carouselImages[currentSlide]}
            alt="gallery"
            className="carousel-image"
          />

          <button
            className="carousel-btn right"
            onClick={() =>
              setCurrentSlide(
                currentSlide === carouselImages.length - 1
                  ? 0
                  : currentSlide + 1
              )
            }
          >
            <ChevronRight />
          </button>

        </div>

        {/* YEAR FILTER */}

        <div className="year-filter">

          {Object.keys(galleryData).map((year) => (
            <button
              key={year}
              className={
                activeYear === year ? "year-btn active" : "year-btn"
              }
              onClick={() => {
                setActiveYear(year);
                setVisibleCount(6);
              }}
            >
              {year}
            </button>
          ))}

        </div>

        {/* GRID */}

        <div className="gallery-grid">

          {images.slice(0, visibleCount).map((img, index) => (
            <img key={index} src={img} alt="gallery" />
          ))}

        </div>

        {/* SHOW MORE */}

        {visibleCount < images.length && (
          <button
            className="show-more-btn"
            onClick={() => setVisibleCount(visibleCount + 6)}
          >
            Show More
          </button>
        )}

      </div>

    </section>
  );
}

export default OurGallery;