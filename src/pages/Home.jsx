import React from "react";
import { Link } from "react-router-dom";
import { Code, Store, Smartphone } from "lucide-react";
import "./Home.css";
const Home = () => {
  return (
    <div className="ui-portfolio">
      {/* HEADER */}
      <header className="portfolio-header">
        <h1>UI Portfolio</h1>
        <p>
          Explore three beautiful user interfaces showcasing different design
          patterns and interactions
        </p>
      </header>

      {/* CARDS */}
      <div className="portfolio-grid">
        {/* TASK 1 */}
        <div className="portfolio-card blue">
          <div className="icon-box purple">
            <Smartphone size={28} />
          </div>
          <h2>Task 1</h2>
          <h3>JEE Master - Education Platform</h3>
          <p>
            Interactive learning platform for JEE preparation with mentoring and
            analytics
          </p>
          <Link to="/task1" className="btn blue-btn">
            View Task 1
          </Link>
        </div>

        {/* TASK 2 */}
        <div className="portfolio-card orange">
          <div className="icon-box orange-bg">
            <Code size={28} />
          </div>
          <h2>Task 2</h2>
          <h3>Dhaba Restaurant - Food Ordering</h3>
          <p>
            Restaurant menu and registration system with exciting offers
          </p>
          <Link to="/task2" className="btn orange-btn">
            View Task 2
          </Link>
        </div>

        {/* TASK 3 */}
        <div className="portfolio-card green">
          <div className="icon-box green-bg">
            <Store size={28} />
          </div>
          <h2>Task 3</h2>
          <h3>General Store - E-commerce</h3>
          <p>
            All-in-one general store with fruits, vegetables and daily essentials
          </p>
          <Link to="/task3" className="btn green-btn">
            View Task 3
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;