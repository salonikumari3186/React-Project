import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

import comingSoonBg from "../assets/flower10.jpg";

// import "../scss/CommingSoon.scss";

function CommingSoon() {
  return (
    <main
      className="fiama-coming-soon"
      style={{
        backgroundImage: `url(${comingSoonBg})`,
      }}
    >
      <div className="coming-soon-overlay">
        <div className="coming-soon-content">

          {/* TOP TEXT */}
          <p className="coming-soon-subtitle">
            // FLOWER GREETINGS TO YOU
          </p>

          {/* MAIN HEADING */}
          <h1>We Are Coming Soon</h1>

          {/* LAUNCH DATE */}
          <p className="coming-soon-date">
            February 01, 2027
          </p>

          {/* STATIC COUNTDOWN */}
          <div className="coming-soon-countdown">

            <div className="countdown-item">
              <strong>00</strong>
              <span>Days</span>
            </div>

            <div className="countdown-item">
              <strong>00</strong>
              <span>Hrs</span>
            </div>

            <div className="countdown-item">
              <strong>00</strong>
              <span>Mins</span>
            </div>

            <div className="countdown-item">
              <strong>00</strong>
              <span>Secs</span>
            </div>

          </div>

          {/* STATIC EMAIL SUBSCRIPTION DESIGN */}
          <div className="coming-soon-subscribe">

            <h3>Notify me when we launch</h3>

            <div className="coming-soon-form">

              <input
                type="email"
                className="form-control"
                placeholder="Your E-mail..."
                readOnly
              />

              <button type="button" className="btn">
                SUBMIT
              </button>

            </div>

          </div>

          {/* CONTACT BUTTON */}
          <Link
            to="/contact"
            className="coming-soon-contact"
          >
            CONTACT US
          </Link>

          {/* BOTTOM DECORATION */}
          <div className="coming-soon-footer">

            <FaHeart />

            <span>Made with love and flowers</span>

            <FaHeart />

          </div>

        </div>
      </div>
    </main>
  );
}

export default CommingSoon;