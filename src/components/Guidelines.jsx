import React from "react";
import "./Guidelines.css";
import {
  IdCard,
  Clock,
  MapPin,
  BadgeCheck,
  Shield,
  Award,
  Coffee,
  IndianRupee
} from "lucide-react";

const Guidelines = () => {
  return (
    <section className="guidelines-section">

      <div className="guidelines-container">

        <h2 className="guidelines-title">GENERAL GUIDELINES & RULES</h2>
        <p className="guidelines-subtitle">TECH MERAKI 3.0</p>

        <div className="guidelines-grid">

          <div className="guide-card">
            <IdCard className="guide-icon" />
            <h4>College ID</h4>
            <p>Participants must carry their college ID card for verification.</p>
          </div>

          <div className="guide-card">
            <Clock className="guide-icon" />
            <h4>Punctuality</h4>
            <p>All events will commence at the scheduled time. Participants must be punctual.</p>
          </div>

          <div className="guide-card">
            <Clock className="guide-icon" />
            <h4>Reporting Time</h4>
            <p>All participants must report by 8:45 AM on March 20, 2025.</p>
          </div>

          <div className="guide-card">
            <IdCard className="guide-icon" />
            <h4>Event Tags</h4>
            <p>Participants must collect their event tags from the registration desk.</p>
          </div>

          <div className="guide-card">
            <Award className="guide-icon" />
            <h4>Jury's Decision</h4>
            <p>The jury's decision will be final and binding in all matters.</p>
          </div>

          <div className="guide-card">
            <Shield className="guide-icon" />
            <h4>Dress Code</h4>
            <p>Formal wear is mandatory for all participants.</p>
          </div>

          <div className="guide-card">
            <Shield className="guide-icon" />
            <h4>Code of Conduct</h4>
            <p>The use of prohibited substances is strictly banned.</p>
          </div>

          <div className="guide-card">
            <BadgeCheck className="guide-icon" />
            <h4>Awards & Certificates</h4>
            <p>Prizes will be awarded to winners and certificates to all participants.</p>
          </div>

          <div className="guide-card">
            <Coffee className="guide-icon" />
            <h4>Lunch & Refreshments</h4>
            <p>Lunch and refreshments will be provided to all registered participants.</p>
          </div>

        </div>

        {/* Registration Fee */}

        <div className="info-card">
          <div className="info-title">
            <IndianRupee className="info-icon"/>
            <h3>Registration Fee</h3>
          </div>

          <p>₹ 300/- per head for both technical and non-technical events.</p>
        </div>

        {/* Venue */}

        <div className="info-card">
          <div className="info-title">
            <MapPin className="info-icon"/>
            <h3>Venue</h3>
          </div>

          <p>SRL Auditorium, PSNA College of Engineering and Technology</p>
        </div>

        <p className="closing-text">
          Ensure adherence to the rules for a smooth and successful symposium experience!
        </p>

      </div>

    </section>
  );
};

export default Guidelines;