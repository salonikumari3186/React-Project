
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Table,
  Button,
  Form
} from "react-bootstrap";
import { Link } from "react-router-dom";
// import "../scss/Cart.scss";

function Cart() {

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Red Rose Bouquet",
      image: "src/assets/Pink_flower.png",
      price: 16,
      quantity: 1
    },
    {
      id: 2,
      name: "Pink Flower Tree",
      image: "src/assets/Herar_desires.png",
      price: 18,
      quantity: 2
    },
    {
      id: 3,
      name: "Beautiful Flower",
      image: "src/assets/lorem_flower.jpg",
      price: 20,
      quantity: 1
    }
  ]);

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [updated, setUpdated] = useState(false);

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
    setUpdated(false);
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
    setUpdated(false);
  };

  // Remove Product
  const removeItem = (id) => {
    setCartItems(items =>
      items.filter(item => item.id !== id)
    );
    setUpdated(false);
  };

  // Subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Coupon Apply
  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "FLOWER10") {
      setDiscount(subtotal * 0.10);
      setCouponMessage("Coupon applied successfully!");
    } else {
      setDiscount(0);
      setCouponMessage("Invalid coupon code!");
    }
  };

  // Cart Total
  const shipping = cartItems.length > 0 ? 5 : 0;
  const vat = (subtotal - discount) * 0.05;
  const orderTotal = subtotal - discount + shipping + vat;

  // Update Cart
  const updateCart = () => {
    setUpdated(true);
  };

  return (
    <Container className="py-5">

        <div className="shop-page-title text-center">
            <h2>Shop</h2>
            <p>
            <span>Home</span> &gt; Shop Left sidebar
            </p>
        </div>

      {cartItems.length === 0 ? (

        <div className="text-center py-5">
          <h4>Your Cart is Empty!</h4>

          <Link to="/shop">
            <Button variant="danger" className="mt-3">
              Continue Shopping
            </Button>
          </Link>
        </div>

      ) : (

        <>
          {/* CART TABLE */}

          <Table responsive className="cart-table text-center align-middle">

            <thead>
              <tr>
                <th>Remove</th>
                <th>Image</th>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map(item => (

                <tr key={item.id}>

                  <td>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="border-0 bg-transparent text-danger fs-4"
                      title="Remove Product"
                    >
                      ×
                    </button>
                  </td>

                  <td>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{
                        width: "85px",
                        height: "85px",
                        objectFit: "cover"
                      }}
                    />
                  </td>

                  <td>{item.name}</td>

                  <td>${item.price.toFixed(2)}</td>

                  <td>
                    <div className="d-flex justify-content-center align-items-center gap-2">

                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => decreaseQuantity(item.id)}
                      >
                        −
                      </Button>

                      <span>{item.quantity}</span>

                      <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() => increaseQuantity(item.id)}
                      >
                        +
                      </Button>

                    </div>
                  </td>

                  <td>
                    ${(item.price * item.quantity).toFixed(2)}
                  </td>

                </tr>

              ))}
            </tbody>

          </Table>

          {/* COUPON AND UPDATE CART */}

          <Row className="align-items-center mt-4 mb-5">

            <Col md={7} className="mb-3 mb-md-0">

              <div className="d-flex gap-2 flex-wrap">

                <Form.Control
                  type="text"
                  placeholder="Enter Coupon Code"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  style={{ maxWidth: "250px" }}
                />

                <Button
                  variant="secondary"
                  className="cart-square-btn"
                  onClick={applyCoupon}
                >
                  APPLY COUPON
                </Button>

              </div>

              {couponMessage && (
                <small
                  className={
                    discount > 0 ? "text-success" : "text-danger"
                  }
                >
                  {couponMessage}
                </small>
              )}

            </Col>

            <Col md={5} className="text-md-end">

              <Button
                variant="danger"
                className="cart-square-btn"
                onClick={updateCart}
              >
                UPDATE CART
              </Button>

              {updated && (
                <div className="text-success mt-2">
                  Cart updated successfully!
                </div>
              )}

            </Col>

          </Row>

          {/* CART TOTAL */}

          <Row className="justify-content-end">

            <Col md={6} lg={5}>

              <div className="border p-4">

                <h4 className="mb-4">Cart Totals</h4>

                <div className="d-flex justify-content-between mb-3">
                  <span>Cart Subtotal</span>
                  <strong>${subtotal.toFixed(2)}</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-3">
                  <span>Shipping</span>
                  <strong>${shipping.toFixed(2)}</strong>
                </div>

                <hr />

                <div className="d-flex justify-content-between mb-3">
                  <span>VAT (5%)</span>
                  <strong>${vat.toFixed(2)}</strong>
                </div>

                {discount > 0 && (
                  <>
                    <hr />
                    <div className="d-flex justify-content-between mb-3 text-success">
                      <span>Coupon Discount</span>
                      <strong>-${discount.toFixed(2)}</strong>
                    </div>
                  </>
                )}

                <hr />

                <div className="d-flex justify-content-between mb-4">
                  <h5>Order Total</h5>
                  <h5 className="text-danger">
                    ${orderTotal.toFixed(2)}
                  </h5>
                </div>

                <Link to="/checkout" className="d-block">
                  <Button
                    variant="danger"
                    className="w-100 rounded-0 py-3"
                  >
                    PROCEED TO CHECKOUT
                  </Button>
                </Link>

              </div>

            </Col>

          </Row>

        </>

      )}

    </Container>
  );
}

export default Cart;
