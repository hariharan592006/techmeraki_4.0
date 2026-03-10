import React from "react";
import "./OurEvents.css";
import { Calendar, MapPin, Clock } from "lucide-react";

import tech1 from "../images/techmeraki.jpg";
import tech2 from"../images/techmeraki.jpg";
import tech3 from "../images/techmeraki.jpg";

import nontech1 from "../images/techmeraki.jpg";
import nontech2 from "../images/techmeraki.jpg";
import nontech3 from "../images/techmeraki.jpg";

const OurEvents = () => {
  return (
    <section className="events-section">

      <div className="events-container">

        <h2 className="events-title">Our Events</h2>
        <p className="events-subtitle">
          Join us for exciting technical and non-technical events throughout the year
        </p>

        {/* TECHNICAL EVENTS */}

        <h3 className="category-title">Technical Events</h3>

        <div className="events-grid">

          <div className="event-card">
            <img src={tech1} alt="Paper Presentation" />

            <div className="event-content">
              <h4>Paper Presentation</h4>

              <div className="event-info">
                <span><Calendar size={16}/> March 20, 2025</span>
                <span><MapPin size={16}/> SRL Auditorium</span>
                <span><Clock size={16}/> 11:00 AM</span>
              </div>

              <p>
                Join us for insightful discussions, networking opportunities,
                and industry-leading speakers.
              </p>
            </div>
          </div>


          <div className="event-card rules-card">

            <h4>Rules & Guidelines</h4>

            <ul>
              <li>3 rounds testing coding, logic, and problem-solving.</li>
              <li>No mobile phones allowed.</li>
              <li>Laptops required for Round 2 & 3.</li>
              <li>Fair play only.</li>
              <li>Strict adherence to time limits.</li>
            </ul>

            <button className="register-btn">Register Now</button>

          </div>


          <div className="event-card">
            <img src={tech3} alt="Kahoot Quiz" />

            <div className="event-content">
              <h4>Kahoot Quiz</h4>

              <div className="event-info">
                <span><Calendar size={16}/> March 20, 2025</span>
                <span><MapPin size={16}/> Athenaeum Block</span>
                <span><Clock size={16}/> 11:00 AM</span>
              </div>

              <p>
                Test your knowledge and compete with fellow participants in
                this exciting quiz competition.
              </p>
            </div>
          </div>

        </div>


        {/* NON TECHNICAL */}

        <h3 className="category-title">Non-Technical Events</h3>

        <div className="events-grid">

          <div className="event-card">
            <img src={nontech1} alt="Spotify" />

            <div className="event-content">
              <h4>Spotify</h4>

              <div className="event-info">
                <span><Calendar size={16}/> March 20, 2025</span>
                <span><MapPin size={16}/> Athenaeum Block</span>
                <span><Clock size={16}/> 12:00 PM</span>
              </div>

              <p>
                Experience live performances, music, and interactive sessions
                by talented artists.
              </p>
            </div>
          </div>


          <div className="event-card rules-card">

            <h4>Rules & Guidelines</h4>

            <ul>
              <li>Each team has 2 members.</li>
              <li>No mobile phones allowed.</li>
              <li>Accuracy and speed determine advancement.</li>
              <li>Fair play only.</li>
            </ul>

            <button className="register-btn">Register Now</button>

          </div>


          <div className="event-card">
            <img src={nontech3} alt="5 Second Rule" />

            <div className="event-content">
              <h4>5 Second Rule</h4>

              <div className="event-info">
                <span><Calendar size={16}/> March 20, 2025</span>
                <span><MapPin size={16}/> Athenaeum Block</span>
                <span><Clock size={16}/> 12:00 PM</span>
              </div>

              <p>
                Think fast and speak faster in this exciting quick-thinking challenge.
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default OurEvents;