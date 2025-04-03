import React from "react";
import { Link } from "react-router-dom";
import styles from "./map-page.module.css";


export default function HospitalPage() {
  return (
    <div className="hospital-container">
      <header className="header">
        <h1>City General Hospital</h1>
        <nav>
          <Link to="#">Services</Link>
          <Link to="#">Doctors</Link>
          <Link to="#">Patients</Link>
          <Link to="#">Visitors</Link>
          <Link to="#">Contact</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h2>Welcome to City General Hospital</h2>
          <p>Providing compassionate care and cutting-edge medical services for over 50 years.</p>
          <div>
            <button><Link to="#navigation">Find Your Way</Link></button>
            <button className="outline"><Link to="#emergency">Emergency Services</Link></button>
          </div>
        </section>

        <section id="navigation" className="section">
          <h2>Hospital Navigation</h2>
          <p>Find your way around our hospital with our navigation system.</p>
          <div className="grid">
            {[
              { title: "Main Entrance", desc: "Start at our main entrance." },
              { title: "Emergency", desc: "Emergency department on the east side." },
              { title: "Outpatient", desc: "Outpatient services on west wing." },
              { title: "Visitor Center", desc: "Visitor services in the main lobby." },
            ].map((item, index) => (
              <div key={index} className="card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <button className="outline">Go</button>
              </div>
            ))}
          </div>
        </section>

        <section id="emergency" className="section">
          <h2>Emergency Services</h2>
          <p>Our emergency department is open 24/7.</p>
          <ul>
            <li>Open 24 hours, 7 days a week</li>
            <li>Emergency: (555) 911-1234</li>
            <li>Located at the east entrance</li>
          </ul>
          <button className="danger"><Link to="#navigation">Emergency Directions</Link></button>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} City General Hospital. All rights reserved.</p>
        <nav>
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms of Service</Link>
          <Link to="#">Contact</Link>
        </nav>
      </footer>
    </div>
  );
}
