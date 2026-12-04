import { useState } from "react";
import {
    Container,
    Row,
    Col,
    Form,
    Button,
    Collapse,
    Table
} from "react-bootstrap";

// import "../scss/Checkout.scss";



function Checkout() {

     const cart = [];
    const cartTotal = 0;

    const [showLogin, setShowLogin] = useState(false);
    const [showCoupon, setShowCoupon] = useState(false);
    const [createAccount, setCreateAccount] = useState(false);
    const [payment, setPayment] = useState("cod");

    const shipping = cart.length > 0 ? 15 : 0;
    const vat = 0;
    const total = Number(cartTotal || 0) + shipping + vat;

    return (
        <>
           <div className="text-center py-4">
            <h2>Checkout</h2>
            </div>

            <section className="checkout-section">
                <Container>

                    {/* Returning Customer */}

                    <div className="checkout-notice">
                        Returning customer?{" "}
                        <span onClick={() => setShowLogin(!showLogin)}>
                            Click here to login
                        </span>
                    </div>

                    <Collapse in={showLogin}>
                        <div className="checkout-toggle-box">
                            <Form>
                                <Row>
                                    <Col md={6}>
                                        <Form.Control
                                            type="email"
                                            placeholder="Email address"
                                        />
                                    </Col>

                                    <Col md={6}>
                                        <Form.Control
                                            type="password"
                                            placeholder="Password"
                                        />
                                    </Col>
                                </Row>

                                <Button className="checkout-btn mt-3">
                                    Login
                                </Button>
                            </Form>
                        </div>
                    </Collapse>

                    {/* Coupon */}

                    <div className="checkout-notice">
                        Have a coupon?{" "}
                        <span onClick={() => setShowCoupon(!showCoupon)}>
                            Click here to enter your code
                        </span>
                    </div>

                    <Collapse in={showCoupon}>
                        <div className="checkout-toggle-box">
                            <Form>
                                <Row>
                                    <Col md={8}>
                                        <Form.Control
                                            placeholder="Coupon code"
                                        />
                                    </Col>

                                    <Col md={4}>
                                        <Button className="checkout-btn w-100">
                                            Apply Coupon
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>
                        </div>
                    </Collapse>

                    {/* Billing Details */}

                    <Row className="checkout-heading-row">
                        <Col md={6}>
                            <h5 className="checkout-heading">
                                Billing Details
                            </h5>
                        </Col>
                    </Row>

                    <div className="billing-box">

                        <h6>Personal Information</h6>

                        <Form>

                            <Row>
                                <Col md={6}>
                                    <div className="checkout-input-icon">
                                        <Form.Control
                                            placeholder="First name"
                                            required
                                        />
                                        <i className="bi bi-person-fill"></i>
                                    </div>
                                </Col>

                                <Col md={6}>
                                    <div className="checkout-input-icon">
                                        <Form.Control
                                            placeholder="Last name"
                                            required
                                        />
                                        <i className="bi bi-person-fill"></i>
                                    </div>
                                </Col>

                                <Col md={6}>
                                    <div className="checkout-input-icon">
                                        <Form.Control
                                            type="email"
                                            placeholder="email address"
                                            required
                                        />
                                        <i className="bi bi-envelope-fill"></i>
                                    </div>
                                </Col>

                                <Col md={6}>
                                    <div className="checkout-input-icon">
                                        <Form.Control
                                            type="tel"
                                            placeholder="phone number"
                                            required
                                        />
                                        <i className="bi bi-telephone-fill"></i>
                                    </div>
                                </Col>

                                <Col md={6}>
                                    <div className="checkout-input-icon">
                                        <Form.Control
                                            placeholder="Company name (optional)"
                                        />
                                        <i className="bi bi-globe"></i>
                                    </div>
                                </Col>

                                <Col md={6}>
                                    <div className="checkout-input-icon">
                                        <Form.Control
                                            placeholder="Company address (optional)"
                                        />
                                        <i className="bi bi-globe"></i>
                                    </div>
                                </Col>
                            </Row>

                            {/* Country */}

                            <Form.Group className="checkout-country">
                                <Form.Label>Country</Form.Label>

                                <Form.Select required defaultValue="">
                                    <option value="" disabled>
                                        Select Country
                                    </option>
                                    <option value="India">India</option>
                                    <option value="USA">United States</option>
                                    <option value="UK">United Kingdom</option>
                                    <option value="Canada">Canada</option>
                                    <option value="Australia">Australia</option>
                                </Form.Select>
                            </Form.Group>

                            {/* Address */}

                            <Form.Group className="checkout-address">
                                <Form.Label>Address</Form.Label>

                                <Row>
                                    <Col md={6}>
                                        <Form.Control
                                            placeholder="House number and street name"
                                            required
                                        />
                                    </Col>

                                    <Col md={6}>
                                        <Form.Control
                                            placeholder="Apartment, suite, unit etc. (optional)"
                                        />
                                    </Col>
                                </Row>
                            </Form.Group>

                            {/* City State Zip */}

                            <Row className="checkout-location-row">

                                <Col md={4}>
                                    <Form.Label>Town / City</Form.Label>
                                    <Form.Control
                                        placeholder="City"
                                        required
                                    />
                                </Col>

                                <Col md={4}>
                                    <Form.Label>State</Form.Label>
                                    <Form.Control
                                        placeholder="State"
                                        required
                                    />
                                </Col>

                                <Col md={4}>
                                    <Form.Label>Zip</Form.Label>
                                    <Form.Control
                                        placeholder="Zip"
                                        required
                                    />
                                </Col>

                            </Row>

                            {/* Create Account */}

                            <Form.Check
                                type="checkbox"
                                label="Create an account?"
                                className="checkout-account"
                                checked={createAccount}
                                onChange={(e) =>
                                    setCreateAccount(e.target.checked)
                                }
                            />

                            {createAccount && (
                                <Form.Group className="mb-3">
                                    <Form.Label>Create Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Create your password"
                                    />
                                </Form.Group>
                            )}

                            {/* Order Notes */}

                            <Form.Group className="checkout-notes">
                                <Form.Label>
                                    Order Notes (optional)
                                </Form.Label>

                                <div className="checkout-textarea">
                                    <Form.Control
                                        as="textarea"
                                        rows={4}
                                        placeholder="Notes about your order, e.g. special notes for delivery."
                                    />

                                    <i className="bi bi-pencil-fill"></i>
                                </div>
                            </Form.Group>

                        </Form>
                    </div>

                    {/* Payment and Cart Total */}

                    <Row className="checkout-bottom">

                        <Col lg={6}>
                            <h5 className="checkout-heading">
                                Payment Method
                            </h5>

                            <div className="payment-box">

                                <div className="payment-option">
                                    <Form.Check
                                        type="radio"
                                        name="payment"
                                        id="cod"
                                        checked={payment === "cod"}
                                        onChange={() => setPayment("cod")}
                                        label="Cash on delivery"
                                    />

                                    {payment === "cod" && (
                                        <div className="payment-description">
                                            Pay with cash upon delivery.
                                        </div>
                                    )}
                                </div>

                                <div className="payment-option">
                                    <Form.Check
                                        type="radio"
                                        name="payment"
                                        id="paypal"
                                        checked={payment === "paypal"}
                                        onChange={() => setPayment("paypal")}
                                        label="PayPal"
                                    />

                                    {payment === "paypal" && (
                                        <div className="payment-description">
                                            Pay securely using PayPal.
                                        </div>
                                    )}

                                    <div className="payment-cards">
                                        <span>VISA</span>
                                        <span>MasterCard</span>
                                        <span>PayPal</span>
                                    </div>
                                </div>

                            </div>

                            <p className="checkout-privacy">
                                Your personal data will be used to process
                                your order, support your experience throughout
                                this website, and for other purposes described
                                in our privacy policy.
                            </p>

                            <Button
                                type="button"
                                className="checkout-order-btn"
                                onClick={() => {
                                    document.getElementById("checkout-form")?.requestSubmit();
                                }}
                            >
                                PLACE ORDER
                            </Button>
                        </Col>

                        <Col lg={6}>
                            <h5 className="checkout-heading">
                                Cart Totals
                            </h5>

                            <div className="checkout-cart-total">

                                <Table className="checkout-total-table">
                                    <tbody>

                                        {cart.map((item, index) => (
                                            <tr key={item.id || index}>
                                                <td>
                                                    {item.name || item.title || item.product?.name || "Product"}{" "}
                                                    <strong>× {item.quantity || 1}</strong>
                                                </td>

                                                <td className="text-end">
                                                    ${(Number(item.price || item.product?.price || 0) * (item.quantity || 1)).toFixed(2)}
                                                </td>
                                            </tr>
                                        ))}

                                        {cart.length === 0 && (
                                            <tr>
                                                <td colSpan={2}>
                                                    Your cart is empty.
                                                </td>
                                            </tr>
                                        )}

                                        <tr>
                                            <td>Shipping and Handling</td>
                                            <td className="text-end">
                                                ${shipping.toFixed(2)}
                                            </td>
                                        </tr>

                                        <tr>
                                            <td>Vat</td>
                                            <td className="text-end">
                                                ${vat.toFixed(2)}
                                            </td>
                                        </tr>

                                        <tr className="checkout-grand-total">
                                            <td>Order Total</td>
                                            <td className="text-end">
                                                ${total.toFixed(2)}
                                            </td>
                                        </tr>

                                    </tbody>
                                </Table>

                            </div>
                        </Col>

                    </Row>

                </Container>
            </section>
        </>
    );
}

export default Checkout;