
import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Image
} from "react-bootstrap";

import { Link } from "react-router-dom";

import {
  FaRegComment,
  FaSearch,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram
} from "react-icons/fa";

// import "../scss/NewsDetails.scss";

const recentPosts = [
  {
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=200",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    date: "Nov 18, 2027"
  },
  {
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=200",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    date: "Nov 18, 2027"
  },
  {
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=200",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    date: "Nov 18, 2027"
  },
  {
    image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=200",
    title: "Lorem ipsum dolor sit cing elit, sed do.",
    date: "Nov 18, 2027"
  }
];

const comments = [
  {
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    date: "20th May 2027",
    margin: ""
  },
  {
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    date: "21th May 2027",
    margin: "comment-reply"
  },
  {
    image: "https://randomuser.me/api/portraits/men/68.jpg",
    date: "25th May 2027",
    margin: ""
  }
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
  "Other"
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
  "Body Color"
];

function NewsDetails() {
  const [search, setSearch] = useState("");

  const [commentData, setCommentData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [posted, setPosted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCommentData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setPosted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!commentData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!commentData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(commentData.email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!commentData.subject.trim()) {
      newErrors.subject = "Subject is required";
    }

    if (!commentData.message.trim()) {
      newErrors.message = "Comment is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setPosted(true);

      setCommentData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    }
  };

  const filteredRecentPosts = recentPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="news-details-page">

      {/* PAGE HEADER */}
      <section className="blog-page-header text-align-center">
        <Container>
          <h4>Blog</h4>

          <div className="blog-breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Blog</span>
          </div>
        </Container>
      </section>

      {/* MAIN CONTENT */}
      <Container className="blog-details-container">
        <Row className="g-4">

          {/* LEFT BLOG ARTICLE */}
          <Col lg={8} md={8}>

            <article className="blog-article">

              <div className="blog-post-meta">
                <span>Nov 18, 2027</span>
                <span><FaRegComment /> 2</span>
              </div>

              <h2>
                Lorem ipsum dolor sit amet, consectetur adipisic
                elit, sed do eiusmod tempor.
              </h2>

              <div className="blog-title-line"></div>

              <Image
                className="blog-feature-image"
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900"
                alt="Flower bouquet"
              />

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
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
                voluptatem accusantium doloremque laudantium.
              </p>

              {/* TWO IMAGES */}
              <Row className="blog-image-row">
                <Col md={6}>
                  <Image
                    src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600"
                    alt="Pink flowers"
                  />
                </Col>

                <Col md={6}>
                  <Image
                    src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600"
                    alt="White flowers"
                  />
                </Col>
              </Row>

              <small className="blog-image-caption">
                Image Caption Here
              </small>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>

              {/* QUOTE */}
              <blockquote className="blog-quote">
                <p>
                  Viral dreamcatcher keytar typewriter, easthetic offal
                  umami. Aesthetic polaroid pug pitchfork post-ironic.
                </p>
                <span>Author Name</span>
              </blockquote>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam.
              </p>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>

              {/* IMAGE WITH TEXT */}
              <div className="blog-image-text">
                <Image
                  src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400"
                  alt="Rose bouquet"
                />

                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                  sed do eiusmod tempor incididunt ut labore et dolore magna
                  aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                  ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  Duis aute irure dolor in reprehenderit in voluptate velit
                  esse cillum dolore eu fugiat nulla pariatur.
                </p>
              </div>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam.
              </p>

              <h6>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </h6>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Consectetur expedita velit laboriosam est ipsa laborum
                assumenda, consectetur adipisci, reprehenderit ut nobis
                blanditiis perspiciatis!
              </p>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Culpa, amet, fuga omnis eligendi sed cupiditate molestiae
                animi autem tempore optio corporis. Recusandae, quia.
              </p>

            </article>

            {/* TAGS AND SHARE */}
            <div className="blog-tags-share">
              <div>
                <strong>Tags:</strong>
                <span>Popular / Business / ux</span>
              </div>

              <div className="blog-share">
                <strong>Share:</strong>
                <Link to="#"><FaFacebookF /></Link>
                <Link to="#"><FaTwitter /></Link>
                <Link to="#"><FaPinterestP /></Link>
                <Link to="#"><FaInstagram /></Link>
              </div>
            </div>

            {/* PREVIOUS NEXT */}
            <div className="blog-post-navigation">

              <div className="blog-previous-post">
                <Image src={recentPosts[1].image} alt="Previous post" />

                <div>
                  <small>Previous Post</small>
                  <h6>Lorem ipsum dolor ame conse ctetur adiu.</h6>
                </div>
              </div>

              <div className="blog-next-post">
                <div>
                  <small>Next Post</small>
                  <h6>Adipisicing elit sed do eiusmod tempor.</h6>
                </div>

                <Image src={recentPosts[2].image} alt="Next post" />
              </div>

            </div>

            {/* COMMENTS */}
            <div className="blog-comments">
              <h5>03 Comments</h5>

              {comments.map((comment, index) => (
                <div
                  className={`blog-comment ${comment.margin}`}
                  key={index}
                >
                  <Image src={comment.image} alt="Comment author" />

                  <div className="blog-comment-content">
                    <div className="blog-comment-header">
                      <div>
                        <h6>Adam Smit</h6>
                        <small>{comment.date}</small>
                      </div>

                      <button type="button">Reply</button>
                    </div>

                    <p>
                      Lorem ipsum dolor sit amet, consectetur adipisicing
                      elit. Doloribus, omnis fugit corporis iste magnam
                      ratione.
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* COMMENT FORM */}
            <div className="blog-comment-form">
              <h5>Leave A Comment</h5>

              <Form onSubmit={handleSubmit} noValidate>
                <Row>
                  <Col md={4}>
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Name:"
                      value={commentData.name}
                      onChange={handleChange}
                      isInvalid={!!errors.name}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Col>

                  <Col md={4}>
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Email:"
                      value={commentData.email}
                      onChange={handleChange}
                      isInvalid={!!errors.email}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Col>

                  <Col md={4}>
                    <Form.Control
                      type="text"
                      name="subject"
                      placeholder="Subject:"
                      value={commentData.subject}
                      onChange={handleChange}
                      isInvalid={!!errors.subject}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.subject}
                    </Form.Control.Feedback>
                  </Col>
                </Row>

                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  placeholder="Type your comments..."
                  value={commentData.message}
                  onChange={handleChange}
                  isInvalid={!!errors.message}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.message}
                </Form.Control.Feedback>

                <Form.Check
                  type="checkbox"
                  label="Save my name, email, and website in this browser for the next time I comment."
                  className="blog-save-info"
                />

                <Button type="submit" className="blog-post-comment-btn">
                  POST COMMENT
                </Button>

                {posted && (
                  <p className="blog-success-message">
                    Your comment has been submitted successfully!
                  </p>
                )}
              </Form>
            </div>

          </Col>

          {/* RIGHT SIDEBAR */}
          <Col lg={4} md={4}>
            <aside className="blog-sidebar">

              {/* SEARCH */}
              <div className="blog-sidebar-box blog-search-box">
                <Form onSubmit={(e) => e.preventDefault()}>
                  <div className="blog-search-input">
                    <Form.Control
                      type="text"
                      placeholder="Search"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />

                    <button type="submit" aria-label="Search">
                      <FaSearch />
                    </button>
                  </div>
                </Form>
              </div>

              {/* AUTHOR */}
              <div className="blog-sidebar-box blog-author-box">
                <Image
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
                  alt="Author"
                />

                <h6>Rosalina D. Williamson</h6>
                <small>Head of Company, SEO</small>
              </div>

              {/* RECENT POSTS */}
              <div className="blog-sidebar-box blog-recent-posts">
                <h5>Recent Post</h5>

                {filteredRecentPosts.map((post, index) => (
                  <div className="blog-recent-item" key={index}>
                    <Image src={post.image} alt={post.title} />

                    <div>
                      <small>
                        {post.date} <FaRegComment /> 2
                      </small>

                      <h6>{post.title}</h6>
                      <span></span>
                    </div>
                  </div>
                ))}

                {filteredRecentPosts.length === 0 && (
                  <p>No recent posts found.</p>
                )}
              </div>

              {/* CATEGORIES */}
              <div className="blog-sidebar-box blog-categories">
                <h5>Categories</h5>

                <ul>
                  {categories.map((category, index) => (
                    <li key={`${category}-${index}`}>
                      <Link to="#">{category}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* TAGS */}
              <div className="blog-sidebar-box blog-sidebar-tags">
                <h5>Tags</h5>

                <div>
                  {tags.map((tag, index) => (
                    <Link to="#" key={`${tag}-${index}`}>
                      {tag} /
                    </Link>
                  ))}
                </div>
              </div>

            </aside>
          </Col>

        </Row>
      </Container>

      {/* FOOTER NAVIGATION */}
      <footer className="blog-footer-navbar">
        <Container>
          <Row className="align-items-center">

            <Col md={4}>
              <Link to="/" className="blog-footer-logo">
                fiama<span>.</span>
              </Link>
            </Col>

            <Col md={8}>
              <nav className="blog-footer-links">
                <Link to="/">HOME</Link>
                <Link to="/pages">PAGES</Link>
                <Link to="/shop">SHOP</Link>
                <Link to="/portfolio">PORTFOLIO</Link>
                <Link to="/news">NEWS</Link>
                <Link to="/contact">CONTACT</Link>
              </nav>
            </Col>

          </Row>
        </Container>
      </footer>

    </main>
  );
}

export default NewsDetails;
