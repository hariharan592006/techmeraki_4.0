import React, { useState } from "react";
import "./Achievements.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

import img1 from "../images/techmeraki-poster.png";
import img2 from "../images/techmeraki.jpg";

const Achievements = () => {

  const images = [
    img1,
    img2,
    img1,
    img1,
    img1,
    img1
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((current + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  return (
    <section className="achievements-section">

      <div className="achievements-wrapper">

        <h2 className="achievements-title">Achievements</h2>

        <div className="carousel">

          <button className="arrow left" onClick={prevSlide}>
            <ChevronLeft size={32} />
          </button>

          <img
            src={images[current]}
            alt="achievement"
            className="carousel-image"
          />

          <button className="arrow right" onClick={nextSlide}>
            <ChevronRight size={32} />
          </button>

        </div>

        {/* dots */}

        <div className="dots">
          {images.map((_, index) => (
            <span
              key={index}
              className={index === current ? "dot active" : "dot"}
              onClick={() => setCurrent(index)}
            ></span>
          ))}
        </div>

      </div>

    </section>
  );
};

export default Achievements;