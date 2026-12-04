
import React from "react";
import { Container, Row, Col, Image, } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  // FaUser,
  // FaFolderOpen,
  FaComments,
  // FaArrowRight,
} from "react-icons/fa";

// import "../scss/NewsGrid.scss";

const newsData = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",

    category: "Flower",
    title: "Flower Arrangements For Your Special Moments",
    description:
      "Discover beautiful flower arrangements and bring natural beauty to your home and special occasions.",
    author: "Admin",
    comments: 5,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700",

    category: "Gardening",
    title: "How To Take Care Of Fresh Flowers",
    description:
      "Learn simple tips and tricks to keep your favorite flowers fresh, beautiful and healthy for longer.",
    author: "Admin",
    comments: 8,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=700",

    category: "Tips & Ideas",
    title: "Beautiful Flowers To Decorate Your Home",
    description:
      "Make your home look more attractive with colorful flowers and creative decoration ideas.",
    author: "Admin",
    comments: 3,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700",

    category: "Indoor Plants",
    title: "Best Indoor Plants For Your Living Room",
    description:
      "Give your living space a refreshing look with beautiful indoor plants and natural greenery.",
    author: "Admin",
    comments: 6,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700",

    category: "Flower",
    title: "Choose The Perfect Flowers For Every Occasion",
    description:
      "Find the perfect flowers for birthdays, anniversaries and all your memorable celebrations.",
    author: "Admin",
    comments: 4,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700",
 
    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
  {
    id: 7,
    image:
      "src/assets/flowers7.jpg",

    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
  {
    id: 8,
    image:
      "src/assets/Red_Rose.png",

    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
  {
    id: 9,
    image:
      "src/assets/Tulip_flower6.jpg",

    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
  {
    id: 10,
    image:
      "src/assets/flower9.jpg",
    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
  {
    id: 11,
    image:
      "src/assets/flower10.jpg",

    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
   {
    id: 12,
    image:
      "src/assets/flowers7.jpg",
    category: "Gardening",
    title: "Simple Gardening Ideas For Beginners",
    description:
      "Start your gardening journey with these easy ideas and create your own beautiful flower garden.",
    author: "Admin",
    comments: 7,
  },
];


function NewsGrid() {
  return (
    <div className="news-grid-page">

      {/* Page Header */}
      <div className="news-page-header">
        <Container>
          <div className="text-center">
            <h2>News Grid</h2>

            <div className="news-breadcrumb">
              <Link to="/">Home</Link>
              <span>›</span>
              <span>News Grid</span>
            </div>
          </div>
        </Container>
      </div>

      {/* News Grid */}
      <Container className="news-grid-container">
        <Row>
          {newsData.map((news) => (
            <Col lg={3} md={4} sm={6} xs={12} key={news.id}>
              <div className="news-grid-card">

                <div className="news-grid-image">

                  <Link to="/news-details">
                    <Image
                      src={news.image}
                      alt="News"

                    />
                  </Link>

                  <div className="news-date">
                    <strong>{news.date}</strong>
                    <span>{news.month}</span>
                  </div>
                </div>  

                <div className="news-grid-content">

                <div className="news-grid-meta">
                  <span>
                    12 Nov
                  </span>

                  <span>
                    <FaComments /> 3
                  </span>
                </div>

                <h4>
                  <Link to="/news-details">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  </Link>
                </h4>
               
              </div>
             
              </div>
            </Col>
          ))}
        </Row>

        <div className="news-pagination">
          <button>‹</button>
          <button className="active">1</button>
          <button>2</button>
          <button>3</button>
          <button>›</button>
        </div>
      </Container>

   

    </div>
  );
}

export default NewsGrid;
