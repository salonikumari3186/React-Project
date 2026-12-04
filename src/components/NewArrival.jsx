import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Carousel, Modal, Button } from "react-bootstrap";


function ProductCard({
  image,
  name,
  price,
  oldPrice,
  badge,
  onAction,
}) {
  const product = { image, name, price, oldPrice };

  return (
    <div className="new-arrival-card">
      <div className="product-image-wrapper">

        {badge && (
          <span className={`product-badge ${badge === "HOT" ? "hot" : "discount"}`}>
            {badge}
          </span>
        )}

        <Link
          to="/shop-details"
          state={{ product }}
          className="product-image-link"
          aria-label={`View details for ${name}`}
        >
          <img src={image} alt={name} className="img-fluid" />
        </Link>

        <div className="product-icons">
          <button
            type="button"
            title="Quick View"
            aria-label="Quick View"
            onMouseEnter={() => onAction(product, "preview")}
            onFocus={() => onAction(product, "preview")}
            onClick={() => onAction(product, "preview")}
          >
            <i className="bi bi-search"></i>
          </button>

          <button
            title="Add to Cart"
            onClick={() => onAction(product, "cart")}
          >
            <i className="bi bi-cart-plus"></i>
          </button>

          <button
            type="button"
            title="Quick View"
            aria-label="Quick View"
            onClick={() => onAction(product, "preview")}
          >
            <i className="bi bi-shuffle"></i>
          </button>
        </div>
      </div>

      <h6 className="mt-3">{name}</h6>

      <div>
        <span className="text-dark fw-bold">{price}</span>

        {oldPrice && (
          <span className="text-secondary text-decoration-line-through ms-2">
            {oldPrice}
          </span>
        )}
      </div>
    </div>
  );
}

  



function NewArrival() {


  const newsItems = [
    { id: 1, image: "src/assets/lorem_flower.jpg", comments: "2 Comments" },
    { id: 2, image: "src/assets/flower9.jpg", comments: "0 Comments" },
    { id: 3, image: "src/assets/garden_flower.jpg", comments: "0 Comments" },
    { id: 4, image: "src/assets/flower10.jpg", comments: "0 Comments" },
    { id: 5, image: "src/assets/flowers7.jpg", comments: "1 Comment" },
  ];

  const newsSlides = [
    newsItems.slice(0, 3),
    newsItems.slice(1, 4),
    newsItems.slice(2, 5),
  ];

  const [showPopup, setShowPopup] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [popupType, setPopupType] = useState("");


  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);


  const handleProductAction = (product, type) => {
    setSelectedProduct(product);
    setPopupType(type);
    setShowPopup(true);
  };


  return (
    <Container className="my-5 py-4">
      <div className="text-center mb-5">
        <h2 className="new-arrival-heading">New Arrivals items</h2>
      </div>

      <Row className="g-4">
       <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/Pink_flower.png"
            name="Pink Rose Bouquet"
            price="$25.00"
            badge="12%"
            oldPrice="$35.00"
            onAction={handleProductAction}
          />
        </Col>

       <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/premium_joyful.png"
            name="White Flower Bouquet"
            price="$30.00"
             badge="HOT"
            onAction={handleProductAction}
          />
        </Col>

       <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/The_wihite_rose.png"
            name="Red Rose Bouquet"
            price="$16.00"
            oldPrice="$19.00"
            badge="15%"
            onAction={handleProductAction}
          />
        </Col>
       <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/Red_Rose.png"
            name="Fresh Flower Bouquet"
            price="$28.00"
            badge="12%"
            onAction={handleProductAction}
          />
        </Col>
      </Row>
      <Row className="g-4 mt-3">
        <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/Herar_desires.png"
            name="Pink Tulip Bouquet"
            price="$28.00"
            badge="10%"
            onAction={handleProductAction}
          />
        </Col>

        <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/Assoreted_rose.png"
            name="White Rose Bouquet"
            price="$32.00"
            badge="HOT"
            onAction={handleProductAction}
          />
        </Col>

        <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/premium_joyful.png"
            name="Fresh Flower Bouquet"
            price="$24.00"
            badge="12%"
            onAction={handleProductAction}
          />
        </Col>

        <Col xs={6} md={3}>
          <ProductCard
            image="src/assets/Rose_surprise.png"
            name="Red Rose Bouquet"
            price="$16.00"
            badge="HOT"
            onAction={handleProductAction}
          />
        </Col>
      </Row>
      <Row className="g-4 mt-4">
        <Col md={6}>
          <div className="hover-flower">
            <img
              src="src/assets/Tulip_flower6.jpg"
              alt="Flower Collection"
              className="img-fluid"
            />
          </div>
        </Col>

        <Col md={6}>
          <div className="hover-flower">
            <img
              src="src/assets/yellow_rose5.jpg"
              alt="Flower Collection"
              className="img-fluid"
            />
          </div>
        </Col>
      </Row>
      <div className="top-products-section mt-5">
        <h2 className="new-arrival-heading text-center mb-4">Top Products</h2>

        <Carousel indicators={false} interval={null}>
          <Carousel.Item>
            <Row className="g-4">
             <Col xs={6} md={3}>
                <ProductCard
                  image="src/assets/premium_joyful.png"
                  name="Fresh Flower Bouquet"
                  price="$24.00"
                  badge="12%"
                  onAction={handleProductAction}
                />
              </Col>

             <Col xs={6} md={3}>
                <ProductCard
                  image="src/assets/The_wihite_rose.png"
                  name="Red Rose Bouquet"
                  price="$16.00"
                  oldPrice="$19.00"
                  badge="15%"
                  onAction={handleProductAction}
                />
              </Col>

             <Col xs={6} md={3}>
                <ProductCard
                  image="src/assets/premium_joyful.png"
                  name="White Flower Bouquet"
                  price="$30.00"
                  badge="HOT"
                  onAction={handleProductAction}
                />
              </Col>

              <Col xs={6} md={3}>
                  <ProductCard
                    image="src/assets/Herar_desires.png"
                    name="Pink Tulip Bouquet"
                    price="$28.00"
                    badge="10%"
                    onAction={handleProductAction}
                  />
              </Col>
            </Row>
          </Carousel.Item>

          <Carousel.Item>
            <Row className="g-4">
              <Col xs={6} md={3}>
                <div className="new-arrival-card">
                  <img
                    src="src/assets/Herar_desires.png"
                    alt="Flower"
                    className="img-fluid"
                  />
                  <h6 className="mt-3">Pink Tulip Bouquet</h6>
                  <p className="text-dark fw-bold">$28.00</p>
                </div>
              </Col>

              <Col xs={6} md={3}>
                <div className="new-arrival-card">
                  <img
                    src="src/assets/Assoreted_rose.png"
                    alt="Flower"
                    className="img-fluid"
                  />
                  <h6 className="mt-3">White Rose Bouquet</h6>
                  <p className="text-dark fw-bold">$32.00</p>
                </div>
              </Col>

              <Col xs={6} md={3}>
                <div className="new-arrival-card">
                  <img
                    src="src/assets/premium_joyful.png"
                    alt="Flower"
                    className="img-fluid"
                  />
                  <h6 className="mt-3">Fresh Flower Bouquet</h6>
                  <p className="text-dark fw-bold">$24.00</p>
                </div>
              </Col>

              <Col xs={6} md={3}>
                <div className="new-arrival-card">
                  <img
                    src="src/assets/Rose_surprise.png"
                    alt="Flower"
                    className="img-fluid"
                  />
                  <h6 className="mt-3">Red Rose Bouquet</h6>
                  <p className="text-dark fw-bold">$16.00</p>
                </div>
              </Col>
            </Row>
          </Carousel.Item>
        </Carousel>

        <Row className="deal-banner mt-5 align-items-center">
          <Col md={6} className="deal-content">
            <h6 className="text-secondary">Deal Of The Day</h6>
            <h3>Shop your FLower Best Offer- $12</h3>
            <button className="btn btn-danger rounded-pill px-4 py-2">
              SHOP NOW
            </button>
          </Col>

          <Col md={6} className="text-center">
            <img
              src="src/assets/flowers.jpg"
              alt="Deal Of The Day Flowers"
              className="img-fluid deal-image"
            />
          </Col>
        </Row>

        <Row className="latest-news-section mt-4">


          <Carousel indicators={false} interval={null} controls={true} wrap={true}>
              {newsSlides.map((slide, index) => (
                <Carousel.Item key={index}>
                  <Row className="g-4">
                    {slide.map((news) => (
                      <Col md={4} xs={4} key={news.id}>
                        <div className="latest-news-card">
                          <img src={news.image} alt="Flowers" className="img-fluid" />

                          <div className="news-meta mt-3">
                            <span>
                              <i className="bi bi-calendar3"></i> Dec 01, 2026
                            </span>
                            <span>
                              <i className="bi bi-chat"></i> {news.comments}
                            </span>
                          </div>

                          <p className="news-title mt-2">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit sed
                          </p>

                          <div className="news-line"></div>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
          </Carousel>
        </Row>
      </div>


    
      <Modal
        show={showPopup}
        onHide={() => setShowPopup(false)}
        centered
        size="lg"
      >
        <Modal.Header closeButton />

        <Modal.Body className="p-4">

          {selectedProduct && (
            <>
              {popupType === "cart" ? (

                // ADD TO CART SUCCESS POPUP
                <div className="text-center p-3">

                  <div className="success-icon mb-3">
                    <i className="bi bi-check-lg"></i>
                  </div>

                  <h5 className="text-success fw-bold">
                    Successfully Added To Your Cart!
                  </h5>

                  <div className="d-flex align-items-center justify-content-center gap-3 my-4">

                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      style={{
                        width: "100px",
                        height: "100px",
                        objectFit: "contain"
                      }}
                    />

                    <div className="text-start">
                      <h6>{selectedProduct.name}</h6>

                      <p className="fw-bold text-danger mb-1">
                        {selectedProduct.price}
                      </p>

                      {selectedProduct.size && (
                        <p className="mb-1">
                          Size: {selectedProduct.size}
                        </p>
                      )}

                      {selectedProduct.quantity && (
                        <p className="mb-0">
                          Quantity: {selectedProduct.quantity}
                        </p>
                      )}
                    </div>

                  </div>

                  <div className="d-flex justify-content-center gap-3 flex-wrap">

                    <Button
                      variant="outline-danger"
                      className="rounded-pill px-4 py-2"
                      onClick={() => setShowPopup(false)}
                    >
                      <i className="bi bi-cart3 me-2"></i>
                      ADD TO CART
                    </Button>

                    <Button
                      variant="danger"
                      className="rounded-pill px-4 py-2"
                      onClick={() => setShowPopup(false)}
                    >
                      <i className="bi bi-credit-card me-2"></i>
                      CHECKOUT
                    </Button>

                  </div>

                </div>

              ) : popupType === "preview" ? (

                // PRODUCT PREVIEW
                <div className="row align-items-center text-start">

                  {/* LEFT SIDE IMAGE */}
                  <div className="col-md-6 mb-3 mb-md-0">

                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="img-fluid"
                    />

                  </div>

                  {/* RIGHT SIDE DETAILS */}
                  <div className="col-md-6">

                    <h4>{selectedProduct.name}</h4>

                    <div className="text-warning mb-2">
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-fill"></i>
                      <i className="bi bi-star-half"></i>

                      <span className="text-secondary ms-2">
                        (4.5)
                      </span>
                    </div>

                    <h5 className="text-danger fw-bold">
                      {selectedProduct.price}
                    </h5>

                    <p className="text-secondary">
                      Beautiful fresh flower bouquet for your special moments.
                    </p>

                    {/* SIZE */}
                    <label className="fw-bold mb-2">
                      Size:
                    </label>

                    <div className="d-flex gap-2 mb-3 flex-wrap">

                      {["S", "M", "L", "XL", "XXL"].map(size => (

                        <button
                          key={size}
                          className={`size-btn ${
                            selectedSize === size ? "active" : ""
                          }`}
                          onClick={() => setSelectedSize(size)}
                        >
                          {size}
                        </button>

                      ))}

                    </div>

                    {/* QUANTITY + ADD TO CART + WISHLIST */}
                    <label className="fw-bold mb-2">
                      Quantity:
                    </label>

                    <div className="d-flex align-items-center gap-2 flex-wrap mb-3">

                      <div className="quantity-box">

                        <button
                          onClick={() =>
                            setQuantity(prev => Math.max(1, prev - 1))
                          }
                        >
                          -
                        </button>

                        <span>{quantity}</span>

                        <button
                          onClick={() =>
                            setQuantity(prev => prev + 1)
                          }
                        >
                          +
                        </button>

                      </div>

                      <Button
                        variant="danger"
                        className=" px-4 py-2"
                        onClick={() =>
                          handleProductAction(
                            {
                              ...selectedProduct,
                              size: selectedSize,
                              quantity: quantity
                            },
                            "cart"
                          )
                        }
                      >
                        ADD TO CART
                      </Button>

                      <button
                        className="wishlist-btn"
                        title="Add to Wishlist"
                        onClick={e =>
                          e.currentTarget.classList.toggle("active")
                        }
                      >
                        <i className="bi bi-heart"></i>
                      </button>

                    </div>

                    {/* SHARE */}
                    <div className="share-product">

                      <strong>Share:</strong>

                      <div className="d-flex gap-3 mt-2">

                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-twitter-x"></i>
                        <i className="bi bi-instagram"></i>
                        <i className="bi bi-pinterest"></i>

                      </div>

                    </div>

                  </div>

                </div>

              ) : (

                // SEARCH POPUP
                <div className="text-center p-3">

                  <h5>{selectedProduct.name}</h5>

                  <h6 className="text-danger">
                    {selectedProduct.price}
                  </h6>

                  <Button
                    variant="secondary"
                    className="rounded-pill px-4 mt-3"
                    onClick={() => setShowPopup(false)}
                  >
                    CLOSE
                  </Button>

                </div>

              )}

            </>
          )}

        </Modal.Body>
      </Modal>


    </Container>
  );
}

export default NewArrival;
