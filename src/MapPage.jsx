"use client"; // Add this at the very top of the file

import React from "react";
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { Search, MapPin, Phone, Clock, Mail, ChevronDown, Menu, Filter, Building, Stethoscope, Heart } from "lucide-react";
import { Link } from "react-router-dom"; // or "next/link"
import "./MapPage.css";
import mapData from "./assets/roomsGroundFloor.geojson"

// Medical departments data
const departments = [
  "Cardiology",
  "Pathology",
  "Radiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
];

// Icons definition
const icons = {
  hospital: new Icon({
    iconUrl: 'https://cdn0.iconfinder.com/data/icons/small-n-flat/24/678111-map-marker-512.png',
    iconSize: [25, 25]
  }),
  clinic: new Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [20, 20]
  })
};

function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

const getFacilityIcon = (type) => {
  if (type in icons) {
    return icons[type];
  }
  return icons.hospital;
};

export default function MedicalFacilityFinder()  {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredFacilities, setFilteredFacilities] = useState([]);
  const [mapCenter, setMapCenter] = useState([-73.9857, 40.7484]);
  const [mapZoom, setMapZoom] = useState(12);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Implement your search logic here
  };

  const selectSuggestion = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    // Implement filtering based on the selected suggestion
  };

  useEffect(() => {
    // Load your data here
    setFilteredFacilities(mapData.features);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    // Filter suggestions based on search query
    if (searchQuery.length > 0) {
      const filtered = departments.filter(dept =>
        dept.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  if (isLoading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-box"></div>
          <span className="brand">MediNav</span>
        </div>
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/">Home</Link>
          <Link to="/departments">Departments</Link>
          <Link to="/facilities">Facilities</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <Link to="/login" className="login-link">
          <button className="login-btn">Login</button>
        </Link>
        <button className="menu-icon" onClick={toggleMenu} aria-label="Toggle menu">
          <Menu size={24} />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Find Medical Facilities & Departments</h1>
            <p>Search for specialized medical departments like cardiology, pathology, and more at facilities near you.</p>
          </div>
          <div className="search-container">
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-container">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search for a department (e.g., Cardiology)"
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                />
                {showSuggestions && suggestions.length > 0 && (
                  <div className="suggestions-dropdown">
                    {suggestions.map((suggestion, index) => (
                      <div
                        key={index}
                        className="suggestion-item"
                        onMouseDown={() => selectSuggestion(suggestion)}
                      >
                        {suggestion}
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <button type="submit" className="search-btn">
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="section-container">
          <div className="section-header">
            <h2>Medical Facilities Map</h2>
            <div className="map-controls">
              <button className="filter-btn">
                <Filter />
                <span>Filter</span>
              </button>
              <div className="map-legend">
                <div className="legend-item">
                  <div className="legend-color hospital"></div>
                  <span>Hospital</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color clinic"></div>
                  <span>Clinic</span>
                </div>
              </div>
            </div>
          </div>

          <div className="map-content">
            {/* Map */}
            <div className="map-wrapper">
              <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: "100%", width: "100%" }}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filteredFacilities.map((facility, index) => {
                  if (!facility.geometry || !facility.geometry.coordinates) return null;
                  const coords = facility.geometry.coordinates;
                  const facilityType = facility.properties?.type || "hospital";
                  return (
                    <Marker
                      key={index}
                      position={[coords[1], coords[0]]}
                      icon={getFacilityIcon(facilityType)}
                      eventHandlers={{
                        click: () => setSelectedFacility(facility),
                      }}
                    >
                      <Popup>
                        <div className="popup-content">
                          <h3>{facility.properties?.name || "Unknown Facility"}</h3>
                          <p>{facility.properties?.address || "No address available"}</p>
                          {facility.properties?.departments && (
                            <div className="popup-departments">
                              <p>Departments:</p>
                              <div className="department-tags">
                                {facility.properties.departments.map((dept, i) => (
                                  <span
                                    key={i}
                                    className={
                                      searchQuery && dept.toLowerCase().includes(searchQuery.toLowerCase())
                                        ? "department-tag highlight"
                                        : "department-tag"
                                    }
                                  >
                                    {dept}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {facility.properties?.phone && (
                            <div className="popup-info">
                              <Phone />
                              <span>{facility.properties.phone}</span>
                            </div>
                          )}
                          {facility.properties?.hours && (
                            <div className="popup-info">
                              <Clock />
                              <span>{facility.properties.hours}</span>
                            </div>
                          )}
                        </div>
                      </Popup>
                    </Marker>
                  );
                })}
                <MapUpdater center={mapCenter} zoom={mapZoom} />
              </MapContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">
              <Building />
            </div>
            <h3>100+</h3>
            <p>Medical Facilities</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Stethoscope />
            </div>
            <h3>50+</h3>
            <p>Medical Specialties</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <Heart />
            </div>
            <h3>24/7</h3>
            <p>Emergency Services</p>
          </div>
        </div>
      </section>
    </div>
  );
}