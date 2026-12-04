
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Modal,
  Button
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";

import ProductCardDetails from "./ProductCardDetails";

// import "../scss/Shop.scss";

function Shop() {

  const [showPopup, setShowPopup] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [popupType, setPopupType] = useState("");

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const [price, setPrice] = useState(50);
  const [activeSize, setActiveSize] = useState("");

  const navigate = useNavigate();


  const products = [
    {
      image: "src/assets/lorem_flower.jpg",
      images: [
        "src/assets/lorem_flower.jpg",
        "src/assets/Herar_desires.png",
        "src/assets/Pink_flower.png",
        "src/assets/The_wihite_rose.png"
      ],
      name: "PREMIUM JOYFUL",
      price: "$16",
      badge: "HOT"
    },
    {
      image: "src/assets/Herar_desires.png",
      images: [
        "src/assets/Herar_desires.png",
        "src/assets/Pink_flower.png",
        "src/assets/The_wihite_rose.png",
        "src/assets/Rose_surprise.png"
      ],
      name: "PINK FLOWER TREE",
      price: "$18",
      oldPrice: "$21",
      badge: "10%"
    },
    {
      image: "src/assets/Pink_flower.png",
      images: [
        "src/assets/Pink_flower.png",
        "src/assets/Red_Rose.png",
        "src/assets/Assoreted_rose.png",
        "src/assets/flower10.jpg"
      ],
      name: "RED ROSE BOUQUET",
      price: "$16",
      badge: "HOT"
    },
    {
      image: "src/assets/The_wihite_rose.png",
      images: [
        "src/assets/The_wihite_rose.png",
        "src/assets/Rose_surprise.png",
        "src/assets/premium_joyful.png",
        "src/assets/pexels-marina.jpg"
      ],
      name: "WHITE ROSE",
      price: "$22",
      oldPrice: "$25",
      badge: "10%"
    },
    {
      image: "src/assets/Rose_surprise.png",
      images: [
        "src/assets/Rose_surprise.png",
        "src/assets/lorem_flower.jpg",
        "src/assets/Red_Rose.png",
        "src/assets/Assoreted_rose.png"
      ],
      name: "ROSE SURPRISE",
      price: "$16",
      badge: "HOT"
    },
    {
      image: "src/assets/premium_joyful.png",
      images: [
        "src/assets/premium_joyful.png",
        "src/assets/Pink_flower.png",
        "src/assets/Herar_desires.png",
        "src/assets/flower10.jpg"
      ],
      name: "PINK FLOWER TREE",
      price: "$18",
      oldPrice: "$21",
      badge: "10%"
    },
    {
      image: "src/assets/Red_Rose.png",
      images: [
        "src/assets/Red_Rose.png",
        "src/assets/Rose_surprise.png",
        "src/assets/The_wihite_rose.png",
        "src/assets/lorem_flower.jpg"
      ],
      name: "RED ROSE",
      price: "$16",
      badge: "HOT"
    },
    {
      image: "src/assets/Assoreted_rose.png",
      images: [
        "src/assets/Assoreted_rose.png",
        "src/assets/Herar_desires.png",
        "src/assets/Pink_flower.png",
        "src/assets/pexels-valya.jpg"
      ],
      name: "ASSORTED ROSE",
      price: "$18",
      oldPrice: "$21",
      badge: "10%"
    },
    {
      image: "src/assets/flower10.jpg",
      images: [
        "src/assets/flower10.jpg",
        "src/assets/lorem_flower.jpg",
        "src/assets/Red_Rose.png",
        "src/assets/Rose_surprise.png"
      ],
      name: "FLOWER BOUQUET",
      price: "$16",
      badge: "HOT"
    },
    {
      image: "src/assets/pexels-marina.jpg",
      images: [
        "src/assets/pexels-marina.jpg",
        "src/assets/pexels-valya.jpg",
        "src/assets/Pink_flower.png",
        "src/assets/The_wihite_rose.png"
      ],
      name: "PINK FLOWER TREE",
      price: "$22",
      oldPrice: "$25",
      badge: "10%"
    },
    {
      image: "src/assets/Assoreted_rose.png",
      images: [
        "src/assets/Assoreted_rose.png",
        "src/assets/Red_Rose.png",
        "src/assets/Rose_surprise.png",
        "src/assets/lorem_flower.jpg"
      ],
      name: "PREMIUM JOYFUL",
      price: "$16",
      badge: "HOT"
    },
    {
      image: "src/assets/pexels-valya.jpg",
      images: [
        "src/assets/pexels-valya.jpg",
        "src/assets/pexels-marina.jpg",
        "src/assets/Herar_desires.png",
        "src/assets/Pink_flower.png"
      ],
      name: "PINK FLOWER TREE",
      price: "$18",
      oldPrice: "$21",
      badge: "10%"
    }
  ];


  // Product Action
  const handleProductAction = (product, type) => {
    setSelectedProduct(product);
    setPopupType(type);

    if (type === "preview") {
      setSelectedSize("M");
      setQuantity(1);
    }

    setShowPopup(true);
  };

  // Add to Cart from Preview
  const handleAddToCart = () => {
    setSelectedProduct({
      ...selectedProduct,
      size: selectedSize,
      quantity: quantity
    });

    setPopupType("cart");
  };

  return (
    <div className="shop-page">

      {/* Shop Heading */}
      <div className="shop-page-title text-center">
        <h2>Shop</h2>
        <p>
          <span>Home</span> &gt; Shop Left sidebar
        </p>
      </div>

      <Container className="shop-container">

        <Row>

          {/* LEFT SIDEBAR */}
          <Col lg={3} md={4} className="mb-4">

            <div className="shop-sidebar">

              <div className="sidebar-widget">

                <h5>Search Products</h5>

                <div className="shop-search">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search here..."           
                    
                  />

                  <button type="button">
                    <i className="bi bi-search"></i>
                  </button>
                </div>

              </div>

              {/* Categories */}
              <div className="sidebar-widget">
                <h5>Categories</h5>

                <ul className="category-list">
                  <li>Flower Bouquet <span>(12)</span></li>
                  <li>Fresh Flowers <span>(08)</span></li>
                  <li>Wedding Flowers <span>(06)</span></li>
                  <li>Rose Collection <span>(10)</span></li>
                  <li>Special Flowers <span>(05)</span></li>
                </ul>
              </div>

              {/* Price */}
              <div className="sidebar-widget">
                <h5>Price</h5>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="form-range"
                />

                <div className="d-flex justify-content-between">
                  <span>$0</span>
                  <span>${price}</span>
                </div>
              </div>

              {/* Size */}
              <div className="sidebar-widget">
                <h5>Size</h5>

                <div className="sidebar-sizes">
                  {["S", "M", "L", "XL", "XXL"].map((size) => (
                    <button
                      key={size}
                      className={activeSize === size ? "active" : ""}
                      onClick={() =>
                        setActiveSize(activeSize === size ? "" : size)
                      }
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </Col>

          {/* RIGHT PRODUCT SECTION */}
          <Col lg={9} md={8}>

            {/* Toolbar */}
            <div className="shop-toolbar">
              <p>Showing 9 of 20 results</p>

              <div className="shop-toolbar-right">

                <select className="form-select shop-sorting">
                  <option>Default sorting</option>
                  <option>Sort by popularity</option>
                  <option>Sort by price: low to high</option>
                  <option>Sort by price: high to low</option>
                </select>

                <button className="shop-view-btn active">
                  <i className="bi bi-grid-3x3-gap-fill"></i>
                </button>

                <button className="shop-view-btn">
                  <i className="bi bi-list"></i>
                </button>

              </div>
            </div>

            {/* Product Grid */}
            <Row>
              {products.map((item, index) => (
                <Col lg={4} md={6} sm={6} xs={6} key={index}>
                 <ProductCardDetails
                    image={item.image}
                    name={item.name}
                    price={item.price}
                    oldPrice={item.oldPrice}
                    badge={item.badge}
                 onAction={(product, type) => {
                    if (type === "preview") {
                      navigate("/shop-details", {
                        state: {
                          product: {
                            ...product,
                            images: item.images
                          }
                        }
                      });
                    } else {
                      handleProductAction(product, type);
                    }
                  }}
            
                 
                  />
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            <div className="shop-pagination">
              <button><i className="bi bi-chevron-left"></i></button>
              <button>1</button>
              <button className="active">2</button>
              <button>3</button>
              <button>...</button>
              <button><i className="bi bi-chevron-right"></i></button>
            </div>

          </Col>
        </Row>
      </Container>

      {/* PRODUCT MODAL */}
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

                  <div className="col-md-6 mb-3 mb-md-0">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="img-fluid"
                    />
                  </div>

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

                    {/* QUANTITY AND BUTTONS */}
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
                        className="px-4 py-2"
                        onClick={handleAddToCart}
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

    </div>
  );
}

export default Shop;
