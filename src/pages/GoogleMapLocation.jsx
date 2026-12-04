import React from "react";
import { Link } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Form,
} from "react-bootstrap";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCalendarAlt,
  FaGlobe,
  FaExpand,
} from "react-icons/fa";

// import "../scss/GoogleMapLocation.scss";

/* =========================================
   LOCATIONS DATA
========================================= */

const locations = [
  {
    id: 1,
    state: "Alabama",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 2,
    state: "Alabama",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 3,
    state: "Alabama",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 4,
    state: "Alabama",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 5,
    state: "Alabama",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 6,
    state: "Alabama",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 7,
    state: "Boston",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 8,
    state: "Boston",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 9,
    state: "Boston",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 10,
    state: "New York",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 11,
    state: "New York",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
  {
    id: 12,
    state: "New York",
    city: "Boston, New York",
    address: "5815 S. Coulter Street Amarillo, TX 79109",
    phone: "0123456789",
    map: "Boston, New York",
  },
];

const states = ["Alabama", "Boston", "New York"];

const mapPins = [
  { top: "12%", left: "16%" },
  { top: "22%", left: "46%" },
  { top: "17%", left: "68%" },
  { top: "28%", left: "76%" },
  { top: "45%", left: "36%" },
  { top: "47%", left: "16%" },
  { top: "57%", left: "58%" },
  { top: "76%", left: "40%" },
  { top: "78%", left: "83%" },
  { top: "9%", left: "79%" },
];

/* =========================================
   GOOGLE MAP LOCATIONS
========================================= */

function GoogleMapLocations() {
  const groupedLocations = states.map((state) => ({
    state,
    items: locations.filter(
      (location) => location.state === state
    ),
  }));

  return (
    <main className="fiama-map-locations">

      {/* PAGE TITLE */}

      <section className="map-page-breadcrumb">
        <Container>

          <h1>Google Map Locations</h1>

          <div className="map-breadcrumb-links">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Google Map Locations</span>
          </div>

        </Container>
      </section>

      {/* GOOGLE MAP */}

      <section className="google-map-section">

        <div className="google-map-frame">

          <iframe
            title="Fiama Google Map Locations"
            src="https://maps.google.com/maps?q=Newark%2C%20New%20Jersey&t=&z=11&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          {/* STATIC LOCATION PINS */}

          <div className="map-custom-pins">

            {mapPins.map((pin, index) => (
              <span
                key={index}
                className="map-custom-pin"
                style={{
                  top: pin.top,
                  left: pin.left,
                }}
                title={`Location ${index + 1}`}
              >
                <FaMapMarkerAlt />
              </span>
            ))}

          </div>

          {/* STATIC FULLSCREEN ICON */}

          <span
            className="map-fullscreen-button"
            aria-label="Map fullscreen icon"
          >
            <FaExpand />
          </span>

          {/* STATIC MAP FILTER */}

          <div className="map-view-filter">

            <Form.Select
              value="View All"
              disabled
              aria-label="Map location filter"
            >
              <option>View All</option>
              <option>Alabama</option>
              <option>Boston</option>
              <option>New York</option>
            </Form.Select>

          </div>

        </div>

      </section>

      {/* NEARBY LOCATIONS */}

      <section className="nearby-location-section">
        <Container>

          <h2 className="nearby-location-title">
            Find your nearby location<span>.</span>
          </h2>

          {/* STATIC STATE SELECT */}

          <div className="nearby-state-filter">

            <strong>Your State</strong>

            <Form.Select
              value="All"
              disabled
              aria-label="Select your state"
            >
              <option value="All">Select A State</option>

              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </Form.Select>

          </div>

          {/* ALL LOCATION GROUPS */}

          {groupedLocations.map((group) => (
            <div
              className="location-state-group"
              key={group.state}
            >

              <div className="location-state-heading">
                {group.state}
              </div>

              <Row className="g-3">

                {group.items.map((location) => (
                  <Col
                    xs={12}
                    sm={6}
                    lg={4}
                    key={location.id}
                  >

                    <div className="location-card">

                      <h5>{location.city}</h5>

                      {/* ADDRESS */}

                      <div className="location-card-info">

                        <span className="location-info-icon">
                          <FaMapMarkerAlt />
                        </span>

                        <p>{location.address}</p>

                      </div>

                      {/* PHONE */}

                      <div className="location-card-info">

                        <span className="location-info-icon">
                          <FaPhoneAlt />
                        </span>

                        <span>{location.phone}</span>

                      </div>

                      {/* STATIC ACTION BUTTONS */}

                      <div className="location-card-actions">

                        <span className="location-action-button">
                          <FaCalendarAlt />
                          Get An Appointment
                        </span>

                        <span className="location-action-button">
                          <FaGlobe />
                          View Website
                        </span>

                      </div>

                    </div>

                  </Col>
                ))}

              </Row>

            </div>
          ))}

        </Container>
      </section>

    </main>
  );
}

export default GoogleMapLocations;