import React from 'react';

import { 
  BookOpen,
  Users,
  BarChart3,
  Star,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  ArrowLeft
} from 'lucide-react';


// 1. Child component moved outside for better performance and syntax
const OfferingCard = ({ icon, colorClass, title, desc }) => (
  <div className="card">
    <div className={`icon ${colorClass}`}>
      {icon}
    </div>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);


const JeeMaster = () => {
  return (
    <>
      <div className="landing-wrapper">
          {/* HEADER */}
               <div className="landing-header">
                 <button className="back-btn" onClick={() => window.history.back()}>
                 <ArrowLeft size={20} />
                 </button>
                 </div>
      
        {/* NAVBAR */}
        <header className="navbar">
          <div className="logo">
            <span className="logo-icon">
              <GraduationCap size={24} />
            </span>
            JEE<span>Master</span>
          </div>
          
          <nav>
            <a href="#">Home</a>
            <a href="#">Contact</a>
            <a href="#">Reviews</a>
            <button className="btn primary">Get Started</button>
          </nav>
        </header>

        {/* HERO SECTION */}
        <section className="hero">
          <span className="badge trusted">
            <Star size={16} fill="currentColor" style={{marginRight: '8px'}} />
            Trusted by 10,000+ Students
          </span>
          <h1>Your Gateway to <span>Success</span></h1>
          <p>Structured learning, expert mentoring, proven results.</p>
          
          <div className="hero-buttons">
            <button className="btn primary">Start Learning</button>
            <button className="btn outline">View Demo</button>
          </div>

          <div className="stats">
            <div className="stat">
              <strong>500+</strong>
              <span>Selections</span>
            </div>
            <div className="stat">
              <strong>50+</strong>
              <span>Mentors</span>
            </div>
            <div className="stat">
              <strong>98%</strong>
              <span>Success</span>
            </div>
          </div>
        </section>

        {/* OFFERINGS */}
        <section className="section offerings">
          <span className="badge">Our Offerings</span>
          <h2>Everything You Need</h2>
          <p className="subtitle">Complete preparation with expert guidance</p>

          <div className="grid">
            <OfferingCard 
              icon={<BookOpen />} 
              colorClass="blue" 
              title="Live Classes" 
              desc="Learn directly from IITians through engaging live sessions." 
            />
            <OfferingCard 
              icon={<Users />} 
              colorClass="purple" 
              title="Doubt Solving" 
              desc="One-on-one sessions to strengthen your weak areas." 
            />
            <OfferingCard 
              icon={<GraduationCap />} 
              colorClass="green" 
              title="Study Plans" 
              desc="Schedules with regular mock tests for improvement." 
            />
            <OfferingCard 
              icon={<BarChart3 />} 
              colorClass="orange" 
              title="Analytics" 
              desc="Track progress with personalized reports." 
            />
          </div>
        </section>

        {/* TOP PERFORMERS */}
        <section className="section light">
          <span className="badge">Hall of Fame</span>
          <h2>Our Top Performers</h2>
          <div className="grid">
            {['Vaishnavi', 'Rutuja', 'Tan', 'Shruti'].map((name, i) => (
              <div key={name} className="card performer-card">
                <div className="avatar">{name[0]}</div>
                <div className="card-content">
                  <h3>{name}</h3>
                  <p className="score">{203 + i} / 300</p>
                  <span className="pill">Got IIT Delhi</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY CHOOSE US SECTION */}
        <section className="why">
          <div className="why-left">
            <span className="badge">Why Choose Us</span>
            <h2>The Best Place for Your <span>Career</span></h2>
            <p>
              We ensure that your hard work and our dedicated teaching will give you bright results. 
              Join thousands of successful students who achieved their IIT dreams with us.
            </p>

            <div className="features">
              <div className="feature">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.75V16.5L12 14.25 7.5 16.5V3.75m9 0H18A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6A2.25 2.25 0 0 1 6 3.75h1.5m9 0h-9" />
                </svg>
                Study Material
              </div>
              <div className="feature">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13" />
                </svg>
                Practice Tests
              </div>
              <div className="feature">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 0 1-.923 1.785A5.969 5.969 0 0 0 6 21c1.282 0 2.47-.402 3.445-1.087.81.22 1.668.337 2.555.337Z" />
                </svg>
                Doubt Mentors
              </div>
              <div className="feature">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
                Video Lectures
              </div>
            </div>
          </div>

          <div className="why-right">
            <div className="quote-card">
              <div className="icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
                </svg>
              </div>
              <h3>“Dreams don’t work unless you do!”</h3>
              <p>Join us and turn your IIT dream into reality with dedicated guidance.</p>

              <div className="stats-why">
                <div className="stat-why">
                  <strong>5000+</strong>
                  <span>Hours</span>
                </div>
                <div className="stat-why">
                  <strong>1000+</strong>
                  <span>Tests</span>
                </div>
                <div className="stat-why">
                  <strong>24/7</strong>
                  <span>Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <button className="btn primary-why">Start Your Journey</button>
      </div>

      {/* FOOTER - Now inside the wrapper/fragment correctly */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="footer-brand-title">
              <span className="brand-icon"><GraduationCap /></span>
              JEEMaster
            </h3>
            <p>Your trusted partner for JEE preparation.</p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Offerings</a></li>
              <li><a href="#">Results</a></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact Us</h4>
            <div className="contact-item"><Mail size={18}/> contact@jeemaster.com</div>
            <div className="contact-item"><Phone size={18}/> +91 98765 43210</div>
            <div className="contact-item"><MapPin size={18}/> New Delhi, India</div>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 JEEMaster. All rights reserved. 🚀
        </div>
      </footer>
      </>
  );
};

export default JeeMaster;