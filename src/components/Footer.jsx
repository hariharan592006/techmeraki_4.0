import React from "react";
import "./Footer.css";
import {
  Mail,
  MapPin,
  Linkedin,
  Instagram,
  Phone
} from "lucide-react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* CONTACT */}

        <div className="footer-column">
          <h3>Contact</h3>

          <div className="footer-item">
            <Mail size={18} />
            <span>techmeraki@gmail.com</span>
          </div>

          <div className="footer-item">
            <MapPin size={18} />
            <span>PSNA College of Engineering & Technology</span>
          </div>

          <div className="footer-item">
            <Linkedin size={18} />
            <span>LinkedIn</span>
          </div>

          <div className="footer-item">
            <Instagram size={18} />
            <span>Instagram</span>
          </div>

        </div>


        {/* EVENT COORDINATOR */}

        <div className="footer-column">
          <h3>Event Coordinators</h3>

          <p className="name">Nithya R</p>
          <p>III Year AI&DS</p>

          <div className="footer-item">
            <Phone size={16}/>
            <span>+91 93854 11013</span>
          </div>

          <p className="name">Harihara Sudhan A</p>
          <p>III Year AI&DS</p>

          <div className="footer-item">
            <Phone size={16}/>
            <span>+91 99408 70299</span>
          </div>

        </div>


        {/* STAFF COORDINATOR */}

        <div className="footer-column">
          <h3>Staff Coordinator</h3>

          <p className="name">Mrs Deepa N</p>
          <p>AP / AI&DS</p>

          <div className="footer-item">
            <Phone size={16}/>
            <span>+91 78100 99173</span>
          </div>

          <div className="footer-item">
            <Phone size={16}/>
            <span>+91 89407 13415</span>
          </div>

        </div>

      </div>

      {/* BOTTOM */}

      <div className="footer-bottom">
        © 2025 Tech Meraki | PSNA College of Engineering and Technology
      </div>

    </footer>
  );
}

export default Footer;