import { Link } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Accordion,
} from "react-bootstrap";

import { FaPlay } from "react-icons/fa";

import promoThree from "../assets/flower10.jpg";



// import "../scss/Faq.scss";

/* =========================================
   FAQ DATA
========================================= */

const faqData = [
  {
    question: "How to buy a product?",
    answer:
      "Browse our products, select your favourite item, choose the quantity and click Add to Cart. You can then review your cart and proceed to checkout.",
  },
  {
    question: "How can i make refund from your website?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Scelerisque eleifend donec pretium vulputate sapien nec sagittis. Proin libero nunc consequat interdum. Condimentum lacinia quis vel eros donec ac. Mauris sit amet massa vitae tortor. Quisque id diam vel quam elementum pulvinar. Gravida in fermentum et sollicitudin ac orci phasellus. Facilisis gravida neque convallis a cras semper. Non arcu risus quis varius quam quisque id.",
    video: true,
  },
  {
    question: "I am a new user. How should I start?",
    answer:
      "Create your account, browse our collection and add your favourite products to your cart or wishlist. You are ready to shop!",
  },
  {
    question: "Returns and refunds",
    answer:
      "If you are not satisfied with your purchase, contact our support team for assistance with returns and refunds.",
  },
  {
    question: "Are my details secured?",
    answer:
      "We take customer privacy seriously and work to keep your personal information secure.",
  },
  {
    question: "Sale code is not working",
    answer:
      "Please check the spelling, expiry date and terms of your discount code. If the problem continues, contact our support team.",
  },
  {
    question: "How do I make payment by my credit card",
    answer:
      "Choose your preferred payment option at checkout, enter your card details and follow the instructions to complete your payment.",
  },
];

/* =========================================
   SIDEBAR CATEGORIES
========================================= */

const categories = [
  "Clothing",
  "Bags",
  "Shoes",
  "Jewelry",
  "Accessories",
  "Food / Drink Store",
  "Gift Store",
  "Accessories",
  "Watch",
  "Uncategorized",
  "Other",
];

/* =========================================
   SIDEBAR TAGS
========================================= */

const tags = [
  "Popular",
  "design",
  "ux",
  "usability",
  "develop",
  "icon",
  "Car",
  "Service",
  "Repairs",
  "Auto Parts",
  "Oil",
  "Dealer",
  "Oil Change",
  "Body Color",
];

/* =========================================
   FAQ PAGE
========================================= */

function FAQ() {
  return (
    <div className="fiama-faq-page">

      {/* PAGE TITLE */}

      <div className="faq-breadcrumb">
        <Container>
          <h1>FAQ</h1>

          <div className="faq-breadcrumb-links">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>FAQ</span>
          </div>
        </Container>
      </div>

      {/* FAQ CONTENT */}

      <Container className="faq-main-container">
        <Row className="g-4">

          {/* LEFT FAQ SECTION */}

          <Col lg={8}>

            <Accordion
              className="fiama-faq-accordion"
              defaultActiveKey="1"
            >
              {faqData.map((faq, index) => (
                <Accordion.Item
                  eventKey={String(index)}
                  key={index}
                >

                  {/* QUESTION BUTTON */}

                  <Accordion.Header>
                    {faq.question}
                  </Accordion.Header>

                  {/* ANSWER CONTENT */}

                  <Accordion.Body>

                    {faq.video ? (
                      <div className="faq-answer-with-video">

                        <div className="faq-video-thumbnail">

                          <img
                            src={promoThree}
                            alt="FAQ video thumbnail"
                          />

                          <span
                            className="faq-play-button"
                            aria-label="Play FAQ video"
                          >
                            <FaPlay />
                          </span>

                        </div>

                        <p>{faq.answer}</p>

                      </div>
                    ) : (
                      <p>{faq.answer}</p>
                    )}

                  </Accordion.Body>

                </Accordion.Item>
              ))}
            </Accordion>

            {/* SUPPORT SECTION */}

            <div className="faq-support">

              <h5>
                Still need help? Reach out to support 24/7:
              </h5>

              <Link
                to="/contact"
                className="faq-contact-button"
              >
                Contact Us
              </Link>

              <div className="faq-support-phone">
                <span className="faq-phone-icon">☎</span>
                <a href="tel:+0123456789">
                  +0123-456-789
                </a>
              </div>

            </div>

          </Col>

          {/* RIGHT SIDEBAR */}

          <Col lg={4}>

            <aside className="faq-sidebar">

              {/* CATEGORIES */}

              <div className="faq-sidebar-widget">

                <h5>Categories</h5>

                <ul className="faq-category-list">

                  {categories.map((category, index) => (
                    <li key={index}>
                      <Link to="/shop">
                        {category}
                      </Link>
                    </li>
                  ))}

                </ul>

              </div>

              {/* COLOR */}

              <div className="faq-sidebar-widget">

                <h5>Color</h5>

                <div className="faq-color-list">

                  {[
                    "#e34e78",
                    "#91bd55",
                    "#7055bd",
                    "#ffffff",
                    "#ed0000",
                    "#fff000",
                  ].map((color, index) => (
                    <span
                      key={index}
                      className="faq-color-circle"
                      style={{
                        backgroundColor: color,
                      }}
                      aria-label={`Color ${index + 1}`}
                    />
                  ))}

                </div>

              </div>

              {/* TAGS */}

              <div className="faq-sidebar-widget">

                <h5>Tags</h5>

                <div className="faq-tags">

                  {tags.map((tag, index) => (
                    <span key={index}>

                      <Link to="/shop">
                        {tag}
                      </Link>

                      {index !== tags.length - 1 && (
                        <span className="faq-tag-separator">
                          {" / "}
                        </span>
                      )}

                    </span>
                  ))}

                </div>

              </div>

            </aside>

          </Col>

        </Row>
      </Container>

   

    </div>
  );
}

export default FAQ;