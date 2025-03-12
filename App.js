import React from "react";
import { Search } from "lucide-react";
import "./App.css"; // Import the CSS file

export default function Home() {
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

        <button className="btn-outline">Login</button>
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
          <img src="/placeholder.svg" alt="Hospital Map" className="map-placeholder" />
        </div>
      </main>
    </div>
  );
}
