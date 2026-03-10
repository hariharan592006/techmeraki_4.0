import React from "react";
import "./EventHighlights.css";
import { Users, Trophy, Award } from "lucide-react";

const EventHighlights = () => {
  return (
    <section className="highlights-section">

      <div className="highlights-wrapper">

        <h2 className="highlight-title">Event Highlights</h2>

        <div className="highlight-container">

          <div className="highlight-card">
            <Users size={42} className="highlight-icon" />
            <h3>Students</h3>
            <p>200+ Participants</p>
          </div>

          <div className="highlight-card">
            <Trophy size={42} className="highlight-icon" />
            <h3>Events</h3>
            <p>5+ Events</p>
          </div>

          <div className="highlight-card">
            <Award size={42} className="highlight-icon" />
            <h3>Prizes</h3>
            <p>Exciting prizes</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default EventHighlights;