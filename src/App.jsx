import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BrandLogos from "./components/BrandLogos";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ShopGrid from "./pages/ShopGrid";
import ShopLeftSidebar from "./pages/ShopLeftSidebar";
import ShopRightSidebar from "./pages/ShopRightSidebar";
import ShopDetails from "./pages/ShopDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import MyAccount from "./pages/MyAccount";
import OrderTracking from "./pages/OrderTracking";
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import Contact from "./pages/Contact";

import Portfolio from "./pages/Portfolio";
import Portfolio02 from "./pages/Portfolio02";

import PortofolioDetails from "./pages/PortofolioDetails.jsx";

import NewsGrid from "./pages/NewsGrid";
import News from "./pages/News";
import BlogLeftSidebar from "./pages/BlogLeftSidebar";
import NewsRightSidebar from "./pages/NewsRightSidebar";
import NewsDetails from "./pages/NewsDetails";

import About from "./pages/About";
import Faq from "./pages/Faq";
import GoogleMapLocation from "./pages/GoogleMapLocation";
import NotFound from "./pages/NotFound";
import CommingSoon from "./pages/CommingSoon";

import "./pages/Home.css";
import "./components/Navigation.css";







import "./scss/Main.scss";

function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <BrowserRouter>
      <div className="w-100 min-vh-100 bg-white">
        <Header />

        <Navigation onHomeStyleChange={setActiveIndex} />

        <Routes>
          <Route
            path="/"
            element={
              <Home activeIndex={activeIndex} setActiveIndex={setActiveIndex} />
            }
          />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop-grid" element={<ShopGrid />} />
          <Route path="/shop-left-sidebar" element={<ShopLeftSidebar />} />
          <Route path="/shop-right-sidebar" element={<ShopRightSidebar />} />
          <Route path="/shop-details" element={<ShopDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />

          <Route path="/track-order" element={<OrderTracking />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-account" element={<MyAccount />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio-02" element={<Portfolio02 />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/portfolioDetails" element={<PortofolioDetails />} />
          {/* NEWS PAGES */}
          <Route path="/news" element={<News />} />
          <Route path="/news-grid" element={<NewsGrid />} />
          <Route path="/news-right-sidebar" element={<NewsRightSidebar />} />
            <Route path="/news-details" element={<NewsDetails />} />
          <Route path="/blog-left-sidebar" element={<BlogLeftSidebar />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/google-map-location" element={<GoogleMapLocation />} />
          <Route path="/coming-soon" element={<CommingSoon />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <BrandLogos />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
