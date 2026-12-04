
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

// import "../scss/portofolioDetails.scss";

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
  "Responsive",
  "Repairs",
  "Auto Parts",
  "Oil",
  "Dealer",
  "Oil Change",
  "Body Color",
];

const colors = [
  "#e94f70",
  "#9bc34d",
  "#7256c5",
  "#ffffff",
  "#ff0000",
  "#ffff00",
];

const description =
  "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione.";

const testimonials = [
  {
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    name: "Jacob William",
    designation: "Founder, Browni Co.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    name: "Jacob William",
    designation: "Founder, Browni Co.",
  },
];

const testimonialCovers = [
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&h=300&fit=crop",
  "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=500&h=300&fit=crop",
];

function PortofolioDetails() {
  return (
    <div className="portfolio-details-page">

      {/* Page Header */}
      <div className="portfolio-details-header">
        <Container>
          <div className="text-center">
            <h4>Portfolio Details</h4>

            <div className="portfolio-breadcrumb">
              <Link to="/">Home</Link>
              <span>›</span>
              <span>Portfolio Details</span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Content */}
      <Container className="portfolio-main-container pb-5 mb-4">
        <Row>

          {/* Left Content */}
          <Col md={9} className="portfolio-left-content">

            {/* Main Image */}
            <div className="portfolio-main-image">
              <img
                src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900&h=550&fit=crop"
                alt="Beautiful pink flower bouquet"
              />
            </div>

            {/* First Description */}
            <div className="portfolio-intro">
              <div className="portfolio-letter">L</div>

              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit
                esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>

            {/* Description */}
            <div className="portfolio-description">
              <p>{description}</p>
            </div>

            {/* Testimonial Cards */}
            <Row className="portfolio-testimonial-row">
              {testimonials.map((item, index) => (
                <Col md={6} key={item.name + index}>
                  <div className="portfolio-testimonial">

                    <img
                      src={testimonialCovers[index]}
                      alt="Flower arrangement"
                      className="testimonial-cover"
                    />

                    <div className="testimonial-card-body">
                      <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit, sed do eiusmod tempor incididunt ut labore et
                        dolore magna aliqua.
                      </p>

                      <div className="testimonial-author">
                        <img src={item.image} alt={item.name} />

                        <div>
                          <h6>{item.name}</h6>
                          <span>{item.designation}</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </Col>
              ))}
            </Row>

            {/* Second Description */}
            <div className="portfolio-description portfolio-second-description">
              <p>{description}</p>
            </div>

            {/* Flower Gallery */}
            <Row className="portfolio-gallery">
              <Col md={6}>
                <img
                  src="https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500&h=330&fit=crop"
                  alt="Flower decoration"
                />
                <span>Image Caption</span>
              </Col>

              <Col md={6}>
                <img
                  src="https://images.unsplash.com/photo-1520763185298-1b434c919102?w=500&h=330&fit=crop"
                  alt="Red tulips"
                />
              </Col>
            </Row>

            {/* Third Description */}
            <div className="portfolio-description portfolio-last-description">
              <p>{description}</p>
              <p>{description.slice(0, 330)}</p>
            </div>

          </Col>

          {/* Right Sidebar */}
          <Col md={3} className="portfolio-sidebar">

            {/* Categories */}
            <div className="sidebar-widget">
              <h5>Categories</h5>

              <ul className="category-list">
                {categories.map((category, index) => (
                  <li key={`${category}-${index}`}>
                    <Link to="#">{category}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colors */}
            <div className="sidebar-widget color-widget">
              <h5>Color</h5>

              <div className="color-list">
                {colors.map((color, index) => (
                  <span
                    key={index}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="sidebar-widget tags-widget">
              <h5>Tags</h5>

              <div className="tag-list">
                {tags.map((tag, index) => (
                  <Link to="#" key={tag}>
                    {tag}
                    {index !== tags.length - 1 && " /"}
                  </Link>
                ))}
              </div>
            </div>

          </Col>
        </Row>
      </Container>

    </div>
  );
}

export default PortofolioDetails;
