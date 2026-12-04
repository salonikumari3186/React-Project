
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Container,
  Row,
  Col,
  Form,
  Image,
} from "react-bootstrap";

import {
  FaSearch,
  FaRegComment,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

// import "../scss/BlogLeftSidebar.scss";

const blogPosts = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1455659817273-f96807779a8a?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit amet con adipisicing elit sed",
  },
];

const recentPosts = [
  {
    id: 1,
    image: blogPosts[0].image,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit cing elit, sed do.",
  },
  {
    id: 2,
    image: blogPosts[1].image,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit cing elit, sed do.",
  },
  {
    id: 3,
    image: blogPosts[2].image,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit cing elit, sed do.",
  },
  {
    id: 4,
    image: blogPosts[3].image,
    date: "Nov 18, 2027",
    comments: 2,
    title: "Lorem ipsum dolor sit cing elit, sed do.",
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

function BlogLeftSidebar() {
  const [search, setSearch] = useState("");

  const filteredPosts = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="blog-left-page">

      {/* PAGE HEADER */}
      <section className="blog-left-header">
        <Container>
          <h1>Blog Left Sidebar</h1>

          <div className="blog-left-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Blog Left Sidebar</span>
          </div>
        </Container>
      </section>

      {/* BLOG CONTENT */}
      <Container className="blog-left-container">
        <Row className="g-4">

          {/* LEFT SIDEBAR */}
          <Col lg={3} md={4}>

            {/* SEARCH */}
            <div className="blog-sidebar-box blog-search-widget">
              <Form onSubmit={(e) => e.preventDefault()}>
                <div className="blog-search-input">
                  <Form.Control
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                  <FaSearch />
                </div>
              </Form>
            </div>

            {/* AUTHOR PROFILE */}
            <div className="blog-sidebar-box blog-author-widget">
              <Image
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
                alt="Author"
                fluid
              />

              <h5>Rosalina D. Williamson</h5>
              <p>Head of Company, SEO</p>
            </div>

            {/* RECENT POSTS */}
            <div className="blog-sidebar-box blog-recent-widget">
              <h4>Recent Post</h4>

              {recentPosts.map((post) => (
                <div className="blog-recent-item" key={post.id}>
                  <Image src={post.image} alt="Recent post" />

                  <div className="blog-recent-content">
                    <div className="blog-recent-meta">
                      <span>{post.date}</span>
                      <span>
                        <FaRegComment /> {post.comments}
                      </span>
                    </div>

                    <Link to="/blog-details">
                      {post.title}
                    </Link>

                    <span className="blog-recent-line"></span>
                  </div>
                </div>
              ))}
            </div>

            {/* CATEGORIES */}
            <div className="blog-sidebar-box blog-category-widget">
              <h4>Categories</h4>

              <ul>
                {categories.map((category, index) => (
                  <li key={`${category}-${index}`}>
                    <Link to="/blog-left-sidebar">{category}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* TAGS */}
            <div className="blog-sidebar-box blog-tags-widget">
              <h4>Tags</h4>

              <div className="blog-tags-list">
                {tags.map((tag, index) => (
                  <Link to="/blog-left-sidebar" key={`${tag}-${index}`}>
                    {tag}
                  </Link>
                ))}
              </div>
            </div>

          </Col>

          {/* RIGHT BLOG CARDS */}
          <Col lg={9} md={8}>
            <Row className="g-4">

              {filteredPosts.map((post) => (
                <Col lg={6} sm={6} xs={12} key={post.id}>

                  <article className="blog-left-card">

                    <Link
                      to="/blog-details"
                      className="blog-left-card-image"
                    >
                      <Image
                        src={post.image}
                        alt={post.title}
                        fluid
                      />
                    </Link>

                    <div className="blog-left-card-content">

                      <div className="blog-card-meta">
                        <span>{post.date}</span>

                        <span>
                          <FaRegComment /> {post.comments}
                        </span>
                      </div>

                      <h3>
                        <Link to="/blog-details">
                          {post.title}
                        </Link>
                      </h3>

                      <span className="blog-card-line"></span>

                    </div>

                  </article>

                </Col>
              ))}

            </Row>

            {filteredPosts.length === 0 && (
              <p className="blog-no-result">No blog posts found.</p>
            )}

            {/* PAGINATION */}
            {filteredPosts.length > 0 && (
              <div className="blog-left-pagination">
                <button type="button" aria-label="Previous page">
                  <FaChevronLeft />
                </button>
                <button type="button">1</button>
                <button type="button" className="active">2</button>
                <button type="button">3</button>
                <button type="button">...</button>
                <button type="button" aria-label="Next page">
                  <FaChevronRight />
                </button>
              </div>
            )}

          </Col>

        </Row>
      </Container>

    </main>
  );
}

export default BlogLeftSidebar;
