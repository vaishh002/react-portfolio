import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";

const Restaurant = () => {

  const [showMenu, setShowMenu] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    date: "",
    time: ""
  });

  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle booking
  const handleBooking = () => {
    const { name, email, phone, address, date, time } = formData;

    if (!name || !email || !phone || !address || !date || !time) {
      setError("Please fill all required fields.");
      return;
    }

    setError("");
    setShowPopup(true);

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      date: "",
      time: ""
    });
  };

  return (
    <div className="dhaba-wrapper">

      {/* HEADER */}
      <div className="dhaba-header">
        <button className="back-btn" onClick={() => window.history.back()}>
          <ArrowLeft size={20} />
        </button>

        {!showMenu && (
          <div className="header-content">
            <h1>🍽 Dhaba Restaurant</h1>
            <p className="tagline">
              Authentic Flavors, Traditional Taste
            </p>
            <span className="location">
              📍 Highway 1, Punjab | 🕒 Open 24/7
            </span>
          </div>
        )}
      </div>

      {/* BOOKING SECTION */}
      {!showMenu && (
        <>
          <div className="dhaba-main">

            {/* LEFT OFFER */}
            <div className="offer-section">
              <div className="offer-circle">
                <div className="offer-inner">
                  <h3>Exciting</h3>
                  <h2>OFFERS!</h2>
                  <p>30% OFF</p>
                  <span>on Family Meals</span>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="form-section">
              <h2>Book Your Table</h2>
              <p>Reserve your spot at our dhaba</p>

              <div className="input-box">
                <span>👤</span>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  placeholder="Full Name"
                />
              </div>

              <div className="input-box">
                <span>✉️</span>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Email Address"
                />
              </div>

              <div className="input-box">
                <span>📞</span>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  type="tel"
                  placeholder="Phone Number"
                />
              </div>

              <div className="input-box">
                <span>📍</span>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  type="text"
                  placeholder="Address"
                />
              </div>

              <div className="row">
                <div className="input-box small">
                  <span>📅</span>
                  <input
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    type="date"
                  />
                </div>

                <div className="input-box small">
                  <span>⏰</span>
                  <input
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    type="time"
                  />
                </div>
              </div>

              <button className="book-btn" onClick={handleBooking}>
                Book Table Now
              </button>

              {error && <p className="error-text">{error}</p>}
            </div>
          </div>

          {/* VIEW MENU BUTTON */}
          <div className="view-menu-container">
            <button
              className="view-menu-btn"
              onClick={() => setShowMenu(true)}
            >
              <div className="menu-icon">☰</div>
              <div className="menu-text">
                <span className="menu-title">View Our Menu</span>
                <span className="menu-subtitle">
                  Discover delicious options
                </span>
              </div>
            </button>
          </div>
        </>
      )}

      {/* MENU SECTION */}
      {showMenu && (
  <div className="menu-wrapper">

    <div className="menu-header">
      <button
        className="close-menu-btn"
        onClick={() => setShowMenu(false)}
      >
        🍽 Close Menu
      </button>

      <div className="menu-badge">
        ● Menu is now visible below
      </div>
    </div>

    <div className="menu-title-section">
      <h1>Our Delicious Menu</h1>
      <p>Authentic taste that brings back memories</p>
    </div>

    <div className="menu-grid">

      {[
        { name: "Butter Chicken", price: 320, rating: 4.8, time: "20 min", popular: true },
        { name: "Dal Makhani", price: 280, rating: 4.7, time: "15 min", popular: true },
        { name: "Naan", price: 60, rating: 4.6, time: "5 min" },
        { name: "Paneer Tikka", price: 350, rating: 4.9, time: "25 min", popular: true },
        { name: "Biryani", price: 420, rating: 4.8, time: "35 min", popular: true },
        { name: "Lassi", price: 80, rating: 4.5, time: "2 min" },
        { name: "Tandoori Roti", price: 40, rating: 4.4, time: "8 min" },
        { name: "Rajma Chawal", price: 250, rating: 4.6, time: "18 min" },
        { name: "Chole Bhature", price: 200, rating: 4.7, time: "22 min", popular: true },
        { name: "Gulab Jamun", price: 120, rating: 4.9, time: "5 min" },
        { name: "Masala Chai", price: 30, rating: 4.8, time: "3 min", popular: true },
        { name: "Samosa", price: 50, rating: 4.5, time: "8 min" }
      ].map((item, index) => (
        <div className="menu-card" key={index}>

          {item.popular && (
            <span className="popular-badge">🔥 Popular</span>
          )}

          <h3>{item.name}</h3>

          <div className="rating-row">
            <span>⭐ {item.rating}</span>
            <span>⏱ {item.time}</span>
          </div>

          <div className="card-bottom">
            <span className="price">₹ {item.price}</span>
            <button className="add-btn">Add to Cart</button>
          </div>

        </div>
      ))}

    </div>

    <div className="order-cta">
      <h3>Hungry? Order Now!</h3>
      <p>Call us at +91 98765-43210 for takeaway</p>
    </div>

  </div>
)}


      {/* POPUP */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>🎉 Booking Confirmed!</h2>
            <p>Your table has been successfully reserved.</p>
            <button onClick={() => setShowPopup(false)}>
              OK
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div className="footer">
        <h2>Dhaba Restaurant</h2>
        <p className="footer-tag">Where tradition meets taste</p>
      </div>

    </div>
  );
};

export default Restaurant;
