import React from "react";
import "./About.css";

import poster from "../images/techmeraki-poster.png";

export default function AboutSection() {
  return (
    <section className="about">

      {/* BLUE BACKGROUND SHAPE */}
      <div className="about-bg"></div>
      <div className="about-circle"></div>

      <div className="about-container">

        {/* LEFT POSTER */}

        <div className="about-left">
          <img
            src={poster}
            alt="Tech Meraki Poster"
            className="poster"
          />
        </div>

        {/* RIGHT CONTENT */}

        <div className="about-right">

          <h2 className="about-title">About Techmeraki</h2>

          <p className="about-text">
            Welcome to TECH MERAKI 3.0
          </p>

          <p className="about-desc">
            A State-level symposium organized by the Department of Artificial
            Intelligence and Data Science, PSNA College of Engineering and
            Technology. This event is all about innovation, creativity, and
            teamwork.
          </p>

          <p className="about-desc">
            Join the brightest minds from different colleges as they compete,
            create, and collaborate in exciting technical competitions,
            fun non-technical challenges, and inspiring Guest talks.
          </p>

          <p className="about-desc">
            TECH MERAKI 3.0 is more than just a symposium — it's a chance to
            learn, explore new ideas, and make an impact!
          </p>

          {/* INFO CARDS */}

          <div className="about-info">

            <div className="info-card">
              <h4>Date</h4>
              <p>April 14, 2026</p>
            </div>

            <div className="info-card">
              <h4>Venue</h4>
              <p>SRL Auditorium, PSNACET</p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}