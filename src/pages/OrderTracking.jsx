import { useState } from "react";
import {
    Container,
    Form,
    Button,
    Alert
} from "react-bootstrap";


// import "../scss/OrderTracking.scss";

function OrderTracking() {

    const [orderId, setOrderId] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleTrackOrder = (e) => {
        e.preventDefault();

        if (!orderId || !email) {
            setMessage("Please enter your Order ID and Billing Email.");
            return;
        }

        setMessage(
            "Your tracking request has been submitted. Connect your order system to view the actual order status."
        );
    };

    return (
        <>
            {/* <PageBanner title="Order Tracking" /> */}
           <div className="shop-page-title text-center">
                <h2>Order Tracking</h2>
                <p>
                <span>Home</span> &gt; Order Tracking
                </p>
            </div>


            <section className="order-tracking-section">
                <Container>

                    <div className="tracking-content">

                        <p className="tracking-description">
                            To track your order please enter your Order ID
                            in the box below and press the 'Track Order'
                            button. This was given to you on your receipt
                            and in the confirmation email you should have
                            received.
                        </p>

                        <Form onSubmit={handleTrackOrder}>

                            <Form.Group className="tracking-form-group">
                                <Form.Label>
                                    Order ID
                                </Form.Label>

                                <Form.Control
                                    type="text"
                                    placeholder="Found in your order confirmation email."
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="tracking-form-group">
                                <Form.Label>
                                    Billing email
                                </Form.Label>

                                <Form.Control
                                    type="email"
                                    placeholder="Email you used during checkout."
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </Form.Group>

                            <Button
                                type="submit"
                                className="track-order-btn"
                            >
                                TRACK ORDER
                            </Button>

                            {message && (
                                <Alert
                                    variant="info"
                                    className="tracking-message"
                                >
                                    {message}
                                </Alert>
                            )}

                        </Form>

                    </div>

                </Container>
            </section>
        </>
    );
}

export default OrderTracking;