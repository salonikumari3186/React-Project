
import React from "react";
import { Container, Row, Col, Image, Form } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  FaSearch,
  FaRegComments,
} from "react-icons/fa";

// import "../scss/News.scss";

const newsData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1496065187959-7f07b8353c55?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=700",
    title: "Lorem ipsum dolor sit amet con adipiscing elit sed",
    date: "Nov 18, 2027",
    comments: 2,
  },
];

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

const recentPosts = [
  {
    id: 1,
    image: newsData[0].image,
    date: "Nov 18, 2027",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    comments: 2,
  },
  {
    id: 2,
    image: newsData[1].image,
    date: "Nov 18, 2027",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    comments: 2,
  },
  {
    id: 3,
    image: newsData[2].image,
    date: "Nov 18, 2027",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    comments: 2,
  },
  {
    id: 4,
    image: newsData[3].image,
    date: "Nov 18, 2027",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    comments: 2,
  },
];

function NewsRightSidebar() {
  return (
    <div className="news-grid-page">

      {/* Page Title */}
      <div className="news-page-header">
        <Container>
          <h2>Blog</h2>

          <div className="news-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Blog</span>
          </div>
        </Container>
      </div>

      {/* Blog Content */}
      <Container className="news-blog-container">
        <Row>

          {/* Left Side Blog Posts */}
          <Col lg={8} md={8}>
            <Row className="news-posts-row">

              {newsData.map((news) => (
                <Col md={6} sm={6} xs={12} key={news.id}>
                  <div className="news-blog-card">

                    <Link
                      to="/news-details"
                      className="news-blog-image"
                    >
                      <Image
                        src={news.image}
                        alt={news.title}
                        fluid
                      />
                    </Link>

                    <div className="news-post-meta">
                      <span>{news.date}</span>

                      <span className="news-comment">
                        <FaRegComments />
                        {news.comments}
                      </span>
                    </div>

                    <h4>
                      <Link to="/news-details">
                        {news.title}
                      </Link>
                    </h4>

                    <div className="news-pink-line" />

                  </div>
                </Col>
              ))}

            </Row>
          </Col>

          {/* Right Sidebar */}
          <Col lg={4} md={4}>
            <aside className="news-sidebar">


                {/* Search */}
                <div className="news-sidebar-box news-search-box">
                    <Form
                        onSubmit={(e) => e.preventDefault()}
                        className="news-search-form"
                    >
                        <Form.Control
                        type="search"
                        placeholder="Search"
                        />

                        <button type="submit" aria-label="Search">
                        <FaSearch />
                        </button>
                    </Form>
                </div>


           
            
     

              {/* Author Profile */}
              <div className="news-sidebar-box news-author-box">
                <Image
                  src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=500"
                  alt="Rosalina D. Williamson"
                  fluid
                />

                <h6>Rosalina D. Williamson</h6>
                <p>Head of Company, SEO</p>
              </div>

              {/* Recent Posts */}
              <div className="news-sidebar-box news-recent-box">
                <h5>Recent Post</h5>

                {recentPosts.map((post) => (
                  <div className="news-recent-item" key={post.id}>
                    <Link to="/news-details" className="news-recent-image">
                      <Image src={post.image} alt={post.title} />
                    </Link>

                    <div className="news-recent-content">
                      <div className="news-recent-meta">
                        <span>{post.date}</span>
                        <span>
                          <FaRegComments />
                          {post.comments}
                        </span>
                      </div>

                      <Link
                        to="/news-details"
                        className="news-recent-title"
                      >
                        {post.title}
                      </Link>

                      <div className="news-recent-line" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Categories */}
              <div className="news-sidebar-box news-categories-box">
                <h5>Categories</h5>

                <ul>
                  {categories.map((category, index) => (
                    <li key={index}>
                      <Link to="/news">{category}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags */}
              <div className="news-sidebar-box news-tags-box">
                <h5>Tags</h5>

                <div className="news-tags">
                  {[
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
                  ].map((tag, index) => (
                    <Link to="/news" key={index}>
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>

            </aside>
          </Col>

        </Row>

        {/* Pagination */}
        <div className="news-pagination">
          <button type="button">‹</button>
          <button type="button">1</button>
          <button type="button" className="active">2</button>
          <button type="button">3</button>
          <button type="button">...</button>
          <button type="button">›</button>
        </div>

      </Container>

    </div>
  );
}

export default NewsRightSidebar;
