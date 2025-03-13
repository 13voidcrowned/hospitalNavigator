import React from "react";
import { Search } from "lucide-react";
import "./App.css"; // Import the CSS file
import icon from "./assets/h1.jpg"

export default function Home() {
  const LocationCard = ({ icon, title, floor, color }) => {
    return (
<div className="location-card" style={{ backgroundColor:color }}>
 <div className="icon">{icon}</div>
 <h3 className="title">{title}</h3>
 <p className="floor">{floor}</p>
</div>
);
};
  return (
    <div className="container">
      {/* Navigation Bar */}
      <header className="navbar">
        <div className="logo">
          <div className="logo-box"></div>
          <span className="brand">MediNav</span>
        </div>

        <nav className="nav-links">
          {["Home", "Departments", "Facilities", "Help", "Contact"].map((item) => (
            <a key={item} href="#">
              {item}
            </a>
          ))}
        </nav>
        <div className="login">
        <button className="login-btn">Login</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="hero">
        <div className="hero-content">
          <h1>Navigate Your Hospital Visit with Ease</h1>
          <p>
            Find your way around our hospital with our indoor navigation system. Locate departments, services, and amenities in seconds.
          </p>

          <div className="search-box">
            <Search className="search-icon" />
            <input type="text" placeholder="Search for a department or doctor..." />
          </div>

          <div className="btn-group">
            <button className="btn-primary">Start Navigation</button>
            <button className="btn-outline">View Map</button>
          </div>
        </div>

        {/* Right Content - Map Placeholder */}
        <div className="map-container">
          <img src={icon} alt="Hospital Map" className="map-placeholder" />
        </div>
      </main>
      <section className="popular-destinations">
            <h2 className="section-title">Popular Destinations</h2>
            <div className="destination-grid">
              <LocationCard icon="🩺" title="Emergency" floor="Ground Floor" color="#ff4d4d" />
              <LocationCard icon="❤️" title="Cardiology" floor="3rd Floor" color="#4d79ff" />
              <LocationCard icon="👶" title="Maternity" floor="2nd Floor" color="#ff66b2" />
              <LocationCard icon="💊" title="Pharmacy" floor="Ground Floor" color="#33cc33" />
              <LocationCard icon="☕" title="Cafeteria" floor="1st Floor" color="#ffcc00" />
              <LocationCard icon="🔬" title="Laboratory" floor="Ground Floor" color="#9933ff" />
              <LocationCard icon="🧠" title="Neurology" floor="4th Floor" color="#6666ff" />
              <LocationCard icon="♿" title="Rehabilitation" floor="1st Floor" color="#33cccc" />
            </div>
          </section>
          <footer className="footer">
          <p>&copy; Made by KPGU Students</p>
          <div className="social-media">
          <a href="#facebook">Facebook</a> | <a href="#twitter">Twitter</a> | <a href="#instagram">Instagram</a>
        </div>
      </footer>
    </div>
  );
}
