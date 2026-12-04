
import React from "react";
import { Link } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Card,
} from "react-bootstrap";

import {
  FaTruck,
  FaUndo,
  FaLock,
  FaGift,
  FaPlay,
  FaChevronLeft,
  FaChevronRight,
  FaRegComment,
} from "react-icons/fa";

// Images
import bellflower from "../assets/flower9.jpg";
import pinkFlower from "../assets/flower9.jpg";
import whiteFlower from "../assets/flower9.jpg";
import redFlower from "../assets/flower9.jpg";
import purpleFlower from "../assets/flower9.jpg";

// SCSS
// import "../scss/About.scss";


/* =========================================
   SERVICES
========================================= */

const services = [
  {
    icon: <FaTruck />,
    title: "Free shipping",
    description: "On all orders over $49.00",
  },
  {
    icon: <FaUndo />,
    title: "15 days returns",
    description: "Moneyback guarantee",
  },
  {
    icon: <FaLock />,
    title: "Secure checkout",
    description: "Protected by Paypal",
  },
  {
    icon: <FaGift />,
    title: "Offer & gift here",
    description: "On all orders over",
  },
];

/* =========================================
   TESTIMONIALS
========================================= */

const testimonials = [
  {
    name: "Kelian Anderson",
    role: "Our Client",
    initials: "KA",
    text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    name: "Sarah Johnson",
    role: "Our Client",
    initials: "SJ",
    text: "Our experience with Fiama has been wonderful. The flowers are beautiful, the service is excellent and every order feels special.",
  },
  {
    name: "Michael Brown",
    role: "Our Client",
    initials: "MB",
    text: "Amazing collection, beautiful arrangements and a very smooth shopping experience. I would definitely recommend Fiama.",
  },
];

const clientImages = [
  "src/assets/Assoreted_rose.png",
  "src/assets/Assoreted_rose.png",
  "src/assets/Assoreted_rose.png",
];

/* =========================================
   LATEST NEWS
========================================= */

const newsItems = [
  {
    image: pinkFlower,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    image: whiteFlower,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    image: redFlower,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    image: purpleFlower,
    date: "Nov 20, 2027",
    comments: 4,
    title: "Beautiful flowers for your special moments",
  },
  {
    image: bellflower,
    date: "Nov 22, 2027",
    comments: 3,
    title: "Discover the beauty of fresh flower arrangements",
  },
  {
    image: pinkFlower,
    date: "Nov 25, 2027",
    comments: 5,
    title: "Send beautiful flowers to someone you love",
  },
];

/* =========================================
   ABOUT PAGE
========================================= */

function About() {
  const testimonial = testimonials[0];

  return (
    <main className="fiama-about">

      {/* PAGE TITLE */}

      <section className="about-breadcrumb">
        <Container>
          <h1>About Us</h1>

          <div className="about-breadcrumb-links">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>About Us</span>
          </div>
        </Container>
      </section>

      {/* SERVICE STRIP */}

      <section className="about-services">
        <Container>
          <Row className="g-4">

            {services.map((service, index) => (
              <Col xs={12} sm={6} lg={3} key={index}>
                <div className="about-service-item">

                  <div className="about-service-icon">
                    {service.icon}
                  </div>

                  <div>
                    <h6>{service.title}</h6>
                    <p>{service.description}</p>
                  </div>

                </div>
              </Col>
            ))}

          </Row>
        </Container>
      </section>

      {/* ABOUT DESCRIPTION */}

      <section className="about-description">
        <Container>

          <h2>Fiama - Powerful Theme for Shop</h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation
            ullamco laboris nisi ut aliquip ex ea commodo consequat.
            Duis aute irure dolor in reprehenderit in voluptate velit
            esse cillum dolore eu fugiat nulla pariatur.
          </p>

          <p>
            Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            Sed ut perspiciatis unde omnis iste natus error sit
            voluptatem accusantium doloremque laudantium, totam rem
            aperiam, eaque ipsa quae ab illo inventore veritatis et
            quasi architecto beatae vitae dicta sunt explicabo.
          </p>

        </Container>
      </section>

      {/* FLOWER VIDEO BANNER */}

      <section className="about-video-section">
        <Container>

          <div
            className="about-video-banner"
            style={{
              backgroundImage: `url(${bellflower})`,
            }}
          >
            <span
              className="about-video-play"
              aria-label="Video play icon"
            >
              <FaPlay />
            </span>
          </div>

        </Container>
      </section>

      {/* CLIENT SAYS */}

      <section className="about-testimonials">
        <Container>

          <div className="about-section-title">
            <h2>client says</h2>
            <span></span>
          </div>

          <div className="about-testimonial-slider">

            {/* CUSTOMER PHOTOS */}

            <div className="about-client-avatars">

              {clientImages.map((image, index) => (
                <div
                  key={index}
                  className={`about-client-avatar ${
                    index === 1 ? "active" : ""
                  }`}
                >
                  <img
                    src={image}
                    alt={`Fiama customer ${index + 1}`}
                  />

                  <span>
                    {testimonials[index].initials}
                  </span>
                </div>
              ))}

            </div>

            {/* STATIC REVIEW */}

            <div className="about-testimonial-content">

              <p>{testimonial.text}</p>

              <h5>{testimonial.name}</h5>

              <span>{testimonial.role}</span>

            </div>

            {/* STATIC ARROWS */}

            <span
              className="about-testimonial-arrow left"
              aria-label="Previous testimonial"
            >
              <FaChevronLeft />
            </span>

            <span
              className="about-testimonial-arrow right"
              aria-label="Next testimonial"
            >
              <FaChevronRight />
            </span>

          </div>

        </Container>
      </section>

      {/* SHOP YOUR FLOWER OFFER BANNER */}

      <section className="about-deal-section">
        <Container>

          <div
            className="about-deal-banner"
            style={{
              backgroundImage: `url(${purpleFlower})`,
            }}
          >

            <div className="about-deal-content">

              <span>Deal of the day</span>

              <h2>
                Shop Your Flower
                <br />
                Best Offer- $12
              </h2>

              <Link
                to="/shop"
                className="about-shop-button"
              >
                Shop Now
              </Link>

            </div>

          </div>

        </Container>
      </section>

      {/* LATEST NEWS */}

      <section className="about-latest-news">
        <Container>

          <div className="about-section-title">
            <h2>latest news</h2>
            <span></span>
          </div>

          <Row className="g-4">

            {newsItems.map((news, index) => (
              <Col md={4} xs={12} key={index}>

                <Card className="about-news-card">

                  <Link
                    to="/blog"
                    className="about-news-image"
                  >
                    <Card.Img
                      src={news.image}
                      alt={news.title}
                    />
                  </Link>

                  <Card.Body>

                    <div className="about-news-meta">

                      <span>{news.date}</span>

                      <span>
                        <FaRegComment />
                        {news.comments}
                      </span>

                    </div>

                    <Link
                      to="/blog"
                      className="about-news-title"
                    >
                      {news.title}
                    </Link>

                    <Link
                      to="/blog"
                      className="about-news-read-more"
                    >
                      READ MORE
                    </Link>

                  </Card.Body>

                </Card>

              </Col>
            ))}

          </Row>

        </Container>
      </section>

      {/* <BrandStrip /> */}

    </main>
  );
}

export default About;