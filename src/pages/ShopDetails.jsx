
import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Button,
  Modal,
  Image,
} from "react-bootstrap";

import { Link } from "react-router-dom";

import {
  FaStar,
  FaRegStar,
  FaHeart,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaCheckCircle,
  FaShoppingCart,
  FaSearchPlus,
  FaRandom,
} from "react-icons/fa";

 import "../scss/ShopDetails.scss";

const productImages = [
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=700",
  "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=700",
  "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=700",
  "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=700",
];

const relatedProducts = [
  {
    id: 1,
    name: "PINK FLOWER TREE",
    price: 18,
    oldPrice: 21,
    badge: "10%",
    image: productImages[0],
  },
  {
    id: 2,
    name: "PREMIUM JOYFUL",
    price: 18,
    badge: "HOT",
    image: productImages[3],
  },
  {
    id: 3,
    name: "THE WHITE ROSE",
    price: 16,
    oldPrice: 19,
    badge: "12%",
    image: productImages[1],
  },
  {
    id: 4,
    name: "RED ROSE BOUQUET",
    price: 20,
    badge: "HOT",
    image: productImages[2],
  },
];

function ShopDetails() {
  const [activeImage, setActiveImage] = useState(productImages[0]);
  const [selectedColor, setSelectedColor] = useState("#e95070");
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(2);
  const [activeTab, setActiveTab] = useState("Description");
  const [showCart, setShowCart] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [wishlist, setWishlist] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState({
    name: "Pink Flower Tree Red",
    price: 49,
    image: productImages[0],
  });

  const colors = [
    "#e95070",
    "#9bc34d",
    "#7256c5",
    "#ffffff",
    "#ff0000",
    "#ffff00",
  ];

  const sizes = ["S", "M", "L", "XL", "XXL"];

  // Add To Cart
  const openCart = (product) => {
    setSelectedProduct({
      name: product.name,
      price: Number(product.price),
      image: product.image,
    });

    setShowPreview(false);
    setShowCart(true);
  };

  // Main Product Add To Cart
  const handleMainAddToCart = () => {
    openCart({
      name: "Pink Flower Tree Red",
      price: 49,
      image: activeImage,
    });
  };

  // Quick Preview
  const openPreview = (product) => {
    setSelectedProduct({
      name: product.name,
      price: Number(product.price),
      image: product.image,
    });

    setShowPreview(true);
  };

  return (
    <div className="shop-details-page">

      {/* Page Header */}
      <div className="shop-details-header">
        <Container>
          <div className="text-center">
            <h4>Products</h4>

            <div className="shop-details-breadcrumb">
              <Link to="/">Home</Link>
              <span>›</span>
              <span>Products</span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Product Section */}
      <Container className="shop-details-container">
        <Row className="shop-details-row">

          {/* Product Images */}
          <Col md={6}>
            <div className="shop-product-gallery">

              <div className="shop-product-thumbnails">
                {productImages.map((image, index) => (
                  <button
                    type="button"
                    key={index}
                    className={
                      activeImage === image
                        ? "shop-thumbnail active"
                        : "shop-thumbnail"
                    }
                    onClick={() => setActiveImage(image)}
                  >
                    <Image
                      src={image}
                      alt={`Flower ${index + 1}`}
                    />
                  </button>
                ))}
              </div>

              <div className="shop-main-image">
                <Image
                  src={activeImage}
                  alt="Pink Flower Tree Red"
                />
              </div>

            </div>
          </Col>

          {/* Product Information */}
          <Col md={6}>
            <div className="shop-product-information">

              <h2>Pink Flower Tree Red</h2>

              <div className="shop-price-rating">
                <span>$49.00</span>
                <del>$65.00</del>

                <div className="shop-rating">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaRegStar />
                  <small>(95 Reviews)</small>
                </div>
              </div>

              <p className="shop-description">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Dignissimos repellendus repudiandae incidunt quidem
                pariatur expedita, quo quis modi tempore non.
              </p>

              {/* Colors */}
              <div className="shop-option">
                <h6>Color</h6>

                <div className="shop-colors">
                  {colors.map((color, index) => (
                    <button
                      type="button"
                      key={index}
                      style={{ backgroundColor: color }}
                      className={
                        selectedColor === color ? "selected" : ""
                      }
                      onClick={() => setSelectedColor(color)}
                    />
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="shop-option shop-size-option">
                <h6>Size</h6>

                <div className="shop-sizes">
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={
                        selectedSize === size ? "selected" : ""
                      }
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cart Actions */}
              <div className="shop-cart-actions">

                <div className="shop-quantity">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                  >
                    -
                  </button>

                  <span>{String(quantity).padStart(2, "0")}</span>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => prev + 1)
                    }
                  >
                    +
                  </button>
                </div>

                <Button
                  className="shop-add-cart"
                  onClick={handleMainAddToCart}
                >
                  <FaShoppingCart /> ADD TO CART
                </Button>

                <button
                  type="button"
                  className={
                    wishlist
                      ? "shop-wishlist active"
                      : "shop-wishlist"
                  }
                  onClick={() => setWishlist(!wishlist)}
                >
                  <FaHeart />
                </button>

              </div>

              {/* Share */}
              <div className="shop-share">
                <strong>Share:</strong>
                <Link to="#"><FaFacebookF /></Link>
                <Link to="#"><FaTwitter /></Link>
                <Link to="#"><FaPinterestP /></Link>
                <Link to="#"><FaInstagram /></Link>
              </div>

              {/* Product Meta */}
              <div className="shop-meta">
                <p><span>SKU:</span> 12345</p>
                <p><span>Categories:</span> Flower</p>
                <p><span>Tags:</span> Love, Flower, Heart</p>
              </div>

            </div>
          </Col>
        </Row>

        {/* Product Tabs */}
        <div className="shop-tabs">

          <div className="shop-tab-buttons">
            {["Description", "Reviews", "Shipping"].map((tab) => (
              <button
                type="button"
                key={tab}
                className={activeTab === tab ? "active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="shop-tab-content">

            {activeTab === "Description" && (
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit,
                sed do eiusmod tempor incididunt ut labore et dolore magna
                aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                ullamco laboris nisi ut aliquip ex ea commodo consequat.
                Duis aute irure dolor in reprehenderit in voluptate velit
                esse cillum dolore eu fugiat nulla pariatur.
              </p>
            )}

            {activeTab === "Reviews" && (
              <div className="text-center">
                <h6>Customer Reviews</h6>
                <p>There are 95 reviews for this product.</p>
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaRegStar />
              </div>
            )}

            {activeTab === "Shipping" && (
              <p>
                Your flower order will be carefully packed and delivered
                to your address.
              </p>
            )}

          </div>
        </div>
      </Container>

      {/* Related Products */}
      <Container className="shop-related-products">

        <h3 className="text-center mb-4">Related Products</h3>

        <Row>
          {relatedProducts.map((product) => (
            <Col md={3} sm={6} key={product.id}>

              <div className="shop-related-card">

                <div className="shop-related-image">

                  <Image
                    src={product.image}
                    alt={product.name}
                  />

                  <span className={product.badge === "HOT" ? "hot" : ""}>
                    {product.badge}
                  </span>

                  {/* Hover Icons */}
                  <div className="shop-related-hover">

                    <button
                      type="button"
                      title="Add to Cart"
                      onClick={() => openCart(product)}
                    >
                      <FaShoppingCart />
                    </button>

                    <button
                      type="button"
                      title="Search"
                      onClick={() => {
                        setActiveImage(product.image);
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                        });
                      }}
                    >
                      <FaSearchPlus />
                    </button>

                    <button
                      type="button"
                      title="Quick Preview"
                      onClick={() => openPreview(product)}
                    >
                      <FaRandom />
                    </button>

                  </div>
                </div>

                {/* Product Information */}
                <div className="shop-related-info">

                  <div className="shop-related-stars">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaRegStar />
                  </div>

                  <h6>{product.name}</h6>

                  <div className="shop-related-price">
                    ${product.price.toFixed(2)}

                    {product.oldPrice && (
                      <del>${product.oldPrice.toFixed(2)}</del>
                    )}
                  </div>

                </div>

              </div>
            </Col>
          ))}
        </Row>
      </Container>


      {/* Add To Cart Success Modal */}
      <Modal
        show={showCart}
        onHide={() => setShowCart(false)}
        centered
        className="shop-cart-modal"
        dialogClassName="shop-cart-modal-dialog"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            <FaCheckCircle className="shop-success-icon" />
            Product Added Successfully!
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <div className="shop-success-message">
            <FaCheckCircle />
            <h5>Successfully Added to Cart!</h5>
            <p>Your product has been added to your shopping cart.</p>
          </div>

          <div className="shop-modal-product">

            <Image
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div className="shop-modal-product-info">

              <h5>{selectedProduct.name}</h5>

              <p>
                Price: ${selectedProduct.price.toFixed(2)}
              </p>

              <p>
                Color:
                <span
                  className="shop-modal-color"
                  style={{ backgroundColor: selectedColor }}
                />
              </p>

              <p>Size: {selectedSize}</p>
              <p>Quantity: {quantity}</p>

              <h6>
                Total: $
                {(selectedProduct.price * quantity).toFixed(2)}
              </h6>

            </div>
          </div>

        </Modal.Body>

        <Modal.Footer>

          <Button
            className="shop-continue-btn"
            onClick={() => setShowCart(false)}
          >
            CONTINUE SHOPPING
          </Button>

          <Button
            className="shop-view-btn"
            onClick={() => setShowCart(false)}
          >
            ADD TO CART
          </Button>

        </Modal.Footer>
      </Modal>

      {/* Quick Preview Modal */}
      <Modal
        show={showPreview}
        onHide={() => setShowPreview(false)}
        centered
        className="shop-preview-modal"
        dialogClassName="shop-preview-dialog"
      >
        <Modal.Header closeButton>
          <Modal.Title>Quick Preview</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <div className="shop-preview-content">

            <Image
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />

            <div>
              <h5>{selectedProduct.name}</h5>

              <h6>
                ${selectedProduct.price.toFixed(2)}
              </h6>

              <p>
                Beautiful flower collection for your special moments.
              </p>

              <Button
                className="shop-add-cart"
                onClick={() => openCart(selectedProduct)}
              >
                <FaShoppingCart /> ADD TO CART
              </Button>
            </div>

          </div>
        </Modal.Body>
      </Modal>

    </div>
  );
}

export default ShopDetails;
