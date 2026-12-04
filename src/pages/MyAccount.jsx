import { useState } from "react";
import {
    Container,
    Row,
    Col,
    Nav,
    Form,
    Button,
    Table
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";


// import "../scss/MyAccount.scss";

function MyAccount() {

    const [activeTab, setActiveTab] = useState("dashboard");
    const navigate = useNavigate();

    const menuItems = [
        {
            id: "dashboard",
            label: "Dashboard",
            icon: "bi-house-fill"
        },
        {
            id: "orders",
            label: "Orders",
            icon: "bi-file-earmark-text-fill"
        },
        {
            id: "downloads",
            label: "Downloads",
            icon: "bi-download"
        },
        {
            id: "addresses",
            label: "Addresses",
            icon: "bi-geo-alt-fill"
        },
        {
            id: "account",
            label: "Account Details",
            icon: "bi-person-fill"
        }
    ];

    const handleLogout = () => {
        navigate("/login");
    };

    const renderContent = () => {

        switch (activeTab) {

            case "dashboard":
                return (
                    <div className="account-dashboard">

                        <div className="account-message">
                            Hello UserName (not UserName?{" "}
                            <span onClick={handleLogout}>Log out</span>)
                        </div>

                        <div className="account-message">
                            From your account dashboard you can view your
                            recent orders, manage your shipping and billing
                            addresses, and edit your password and account
                            details.
                        </div>

                    </div>
                );

            case "orders":
                return (
                    <div className="account-content-box">
                        <h5>Orders</h5>

                        <Table responsive className="account-table">
                            <thead>
                                <tr>
                                    <th>Order</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Total</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>#1001</td>
                                    <td>03 Dec 2026</td>
                                    <td>Processing</td>
                                    <td>$150.00</td>
                                    <td>
                                        <Button
                                            onClick={() => navigate("/order-tracking")}
                                            className="account-action-btn"
                                        >
                                            View
                                        </Button>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                );

            case "downloads":
                return (
                    <div className="account-content-box">
                        <h5>Downloads</h5>
                        <p className="account-download-intro">
                            Your available flower guides and order documents are listed below.
                        </p>
                        <Table responsive className="account-table account-download-table">
                            <thead>
                                <tr>
                                    <th>File</th>
                                    <th>Available</th>
                                    <th>Download</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Flower Care Guide</td>
                                    <td>04 Dec 2026</td>
                                    <td>
                                        <a className="account-download-btn" href="/downloads/flower-care-guide.txt" download>
                                            <i className="bi bi-download me-2"></i>DOWNLOAD
                                        </a>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Order Invoice #1001</td>
                                    <td>03 Dec 2026</td>
                                    <td>
                                        <a className="account-download-btn" href="/downloads/order-invoice-1001.txt" download>
                                            <i className="bi bi-download me-2"></i>DOWNLOAD
                                        </a>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Purchase Summary</td>
                                    <td>03 Dec 2026</td>
                                    <td>
                                        <a className="account-download-btn" href="/downloads/purchase-summary.csv" download>
                                            <i className="bi bi-download me-2"></i>DOWNLOAD
                                        </a>
                                    </td>
                                </tr>
                            </tbody>
                        </Table>
                    </div>
                );

            case "addresses":
                return (
                    <div className="account-content-box">
                        <h5>Addresses</h5>

                        <Row>
                            <Col md={6}>
                                <div className="account-address-box">
                                    <h6>Billing Address</h6>
                                    <p>
                                        You have not set up this type of
                                        address yet.
                                    </p>
                                    <span>Edit</span>
                                </div>
                            </Col>

                            <Col md={6}>
                                <div className="account-address-box">
                                    <h6>Shipping Address</h6>
                                    <p>
                                        You have not set up this type of
                                        address yet.
                                    </p>
                                    <span>Edit</span>
                                </div>
                            </Col>
                        </Row>
                    </div>
                );

            case "account":
                return (
                    <div className="account-content-box">
                        <h5>Account Details</h5>

                        <Form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Account details saved!");
                            }}
                        >
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>First Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="First Name"
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>Last Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Last Name"
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={12}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>Display Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            placeholder="Display Name"
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={12}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control
                                            type="email"
                                            placeholder="Email Address"
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={12}>
                                    <h6 className="account-password-title">
                                        Password Change
                                    </h6>
                                </Col>

                                <Col md={12}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>Current Password</Form.Label>
                                        <Form.Control type="password" />
                                    </Form.Group>
                                </Col>

                                <Col md={12}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>New Password</Form.Label>
                                        <Form.Control type="password" />
                                    </Form.Group>
                                </Col>

                                <Col md={12}>
                                    <Form.Group className="account-form-group">
                                        <Form.Label>
                                            Confirm New Password
                                        </Form.Label>
                                        <Form.Control type="password" />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Button
                                type="submit"
                                className="account-save-btn"
                            >
                                SAVE CHANGES
                            </Button>
                        </Form>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <>
          <div className="shop-page-title text-center">
                <h2>My Account</h2>
                <p>
                <span>Home</span> &gt; My Account
                </p>
            </div>

            <section className="my-account-section">
                <Container>

                    <Row className="account-layout">

                        {/* LEFT SIDEBAR */}

                        <Col lg={3} md={4}>
                            <div className="account-sidebar">

                                <Nav className="account-menu flex-column">

                                    {menuItems.map((item) => (
                                        <Nav.Link
                                            key={item.id}
                                            active={activeTab === item.id}
                                            onClick={() => setActiveTab(item.id)}
                                        >
                                            <span>{item.label}</span>
                                            <i className={`bi ${item.icon}`}></i>
                                        </Nav.Link>
                                    ))}

                                    <Nav.Link onClick={handleLogout}>
                                        <span>Logout</span>
                                        <i className="bi bi-box-arrow-right"></i>
                                    </Nav.Link>

                                </Nav>

                            </div>
                        </Col>

                        {/* RIGHT CONTENT */}

                        <Col lg={9} md={8}>
                            <div className="account-main-content">
                                {renderContent()}
                            </div>
                        </Col>

                    </Row>

                </Container>
            </section>
        </>
    );
}

export default MyAccount;