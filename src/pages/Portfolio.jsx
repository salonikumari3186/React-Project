
import React, { useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
// import "../scss/Portfolio.scss";
import flower9 from "../assets/flower9.jpg";

function Portfolio() {

  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = ["ALL", "YELLOW", "RED", "WHITE", "PINK"];

  const portfolioImages = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
      title: "Beautiful Flowers",
      category: "YELLOW"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102",
      title: "Flower Bouquet",
      category: "RED"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e",
      title: "Pink Flowers",
      category: "PINK"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321",
      title: "Natural Flowers",
      category: "WHITE"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      title: "Flower Garden",
      category: "YELLOW"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7",
      title: "Rose Collection",
      category: "RED"
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551",
      title: "Fresh Bouquet",
      category: "WHITE"
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1502691876148-a84978e59af8",
      title: "Floral Design",
      category: "PINK"
    },
    {
      id: 9,
      image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e",
      title: "Green Nature",
      category: "PINK"
    },
    {
      id: 10,
      image: flower9,
      title: "Flower Decoration",
      category: "YELLOW"
    },
    {
      id: 11,
      image: flower9,
      title: "Garden Flowers",
      category: "WHITE"
    },
    {
      id: 12,
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946",
      title: "Floral Beauty",
      category: "WHITE"
    },
    {
      id: 13,
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102",
      title: "Flower Art",
      category: "YELLOW"
    },
    {
      id: 14,
      image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e",
      title: "Pink Bouquet",
      category: "PINK"
    },
    {
      id: 15,
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      title: "Natural Beauty",
      category: "RED"
    },
    {
      id: 16,
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7",
      title: "Fresh Flowers",
      category: "WHITE"
    }
  ];

  const filteredImages =
    activeCategory === "ALL"
      ? portfolioImages
      : portfolioImages.filter(
          (item) => item.category === activeCategory
        );

  return (
    <>
      {/* Page Heading */}
      <div className="shop-page-title text-center">
        <h2>Portfolio</h2>
        <p>
          <span>Home</span> &gt; Portfolio
        </p>
      </div>

      {/* Portfolio Section */}
      <section className="portfolio-section">
        <Container>

          {/* Category Filter Buttons */}
          <div className="portfolio-filter">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Portfolio Images */}
          <Row className="portfolio-row">
            {filteredImages.map((item) => (
              <Col
                lg={3}
                md={4}
                sm={6}
                xs={6}
                key={item.id}
              >
                <div className="portfolio-item">

                  <img
                    src={
                      item.image.startsWith("http")
                        ? `${item.image}?auto=format&fit=crop&w=600&q=80`
                        : item.image
                    }
                    alt={item.title}
                  />

                  <div className="portfolio-overlay">
                    <h5>{item.title}</h5>
                  </div>

                </div>
              </Col>
            ))}
          </Row>

          {/* Learn More Button */}
          <div className="portfolio-learn-more text-center">
            <Button
              as={Link}
              to="/portfolio-details"
              className="portfolio-btn"
            >
              LEARN MORE +
            </Button>
          </div>

        </Container>
      </section>
    </>
  );
}

export default Portfolio;
