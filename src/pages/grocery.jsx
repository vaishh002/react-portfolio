import React from "react";
import { ArrowLeft } from "lucide-react";

const Grocery = () => {
  return (
    <div className="store-wrapper">

      {/* HEADER / HERO */}
      <div className="store-hero">
       <button className="back-btn" onClick={() => window.history.back()}>
          <ArrowLeft size={20} />
        </button>

        <div className="hero-content">
          <div className="hero-icon">🏬</div>
          <h1>
            Welcome to <br />
            <span>All-in-One General Store</span>
          </h1>
          <p>📍 Sawad Bhandar</p>
        </div>
      </div>

      {/* INFO CARDS */}
      <div className="info-grid">

        <div className="info-card">
          <h3>📍 Our Location</h3>
          <p>B-1, Near Connaught Place</p>
          <p>B-Block, Central Place</p>
          <p>New Delhi</p>
        </div>

        <div className="info-card">
          <h3>💚 We're Happy to Serve</h3>
          <p>Fresh Fruits</p>
          <p>Organic Vegetables</p>
          <p>Daily Essentials</p>
        </div>

        <div className="info-card">
          <h3>⭐ Why Choose Us</h3>
          <p>Best Quality Products</p>
          <p>Unbeatable Prices</p>
          <p>Friendly Service</p>
        </div>

      </div>

      {/* OFFER BANNER */}
      <div className="offer-banner">
        <div className="offer-left">
          🎁 Exciting Offer Only on Monday
          <h2>Get discount upto 10%</h2>
        </div>
        <button className="shop-btn">Shop Now</button>
      </div>

      {/* RATING CARD */}
      <div className="rating-section">
        <div className="rating-card">
          <h2>Rate Your Experience</h2>
          <p>Your feedback helps us improve!</p>
          <div className="stars">⭐⭐⭐⭐⭐</div>
          <input placeholder="Enter your phone number" />
          <button className="rating-btn">Submit Rating</button>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="products-section">
        <h1>Welcome To My Store</h1>
        <p>Explore our wide range of products</p>

        <div className="product-grid">

          <div className="product-card fruits">
            <h3>🍎 Fruits</h3>
            <p>
              Banana, Mango, Orange, Strawberry, Coconut,
              Apple, Cherry, Guava, Pineapple, Watermelon
            </p>
          </div>

          <div className="product-card vegetables">
            <h3>🥕 Vegetables</h3>
            <p>
              Carrot, Broccoli, Cauliflower, Corn,
              Cucumber, Tomato, Onion, Green Pepper
            </p>
          </div>

          <div className="product-card other">
            <h3>🛒 Other Items</h3>
            <p>
              Milk, Cheese, Rice, Juice, Soda,
              Tea, Coffee, Flour, Sugar, Bread, Eggs
            </p>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className="store-footer">
        <div className="footer-grid">

          <div>
            <h4>About Our Store</h4>
            <p>
              All-in-One General Store is your friendly neighborhood shop
              offering fresh fruits, vegetables and daily essentials.
            </p>
          </div>

          <div>
            <h4>Contact Us</h4>
            <p>📞 +91 9876543210</p>
            <p>✉ support@allinone.store</p>
            <p>📍 B-1, Connaught Place, New Delhi</p>
          </div>

          <div>
            <h4>Store Timings</h4>
            <p>Mon–Sat: 8 AM – 9 PM</p>
            <p>Sunday: 9 AM – 5 PM</p>
            <p>Open on all Holidays</p>
          </div>

        </div>

        <div className="footer-bottom">
          © 2026 All-in-One General Store. All rights reserved.
        </div>
      </div>

    </div>
  );
};

export default Grocery;
