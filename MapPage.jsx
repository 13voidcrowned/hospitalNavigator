import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";
import { Search, MapPin, Phone, Clock, Menu, Filter, Building, Stethoscope, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import "./MapPage.css";
import mapData from "./assets/roomsGroundFloor.geojson";

// Sample hospital data with ground floor plans
const hospitals = [
  {
    name: "Vadodara General Hospital",
    address: "123 Health St, Vadodara, Gujarat",
    coordinates: [22.3072, 73.1812],
    type: "hospital",
    departments: ["Cardiology", "Radiology", "Emergency"],
    phone: "+91 123-456-7890",
    hours: "24/7",
    groundFloorPlan: mapData,
  },
];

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
    iconUrl: "https://cdn0.iconfinder.com/data/icons/small-n-flat/24/678111-map-marker-512.png",
    iconSize: [25, 25],
  }),
  clinic: new Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [20, 20],
  }),
};

const getFacilityIcon = (type) => {
  if (type in icons) {
    return icons[type];
  }
  return icons.hospital;
};

export default function MedicalFacilityFinder() {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredFacilities, setFilteredFacilities] = useState(hospitals);
  const [selectedFacility, setSelectedFacility] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showGroundFloor, setShowGroundFloor] = useState(false);
  const mapRef = useRef(null); // Ref to hold the map instance

  const initialCenter = [22.3072, 73.1812]; // Fixed initial center
  const initialZoom = 14; // Fixed initial zoom

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const filtered = hospitals.filter((hospital) =>
      hospital.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredFacilities(filtered);
    if (filtered.length > 0 && mapRef.current) {
      mapRef.current.setView(filtered[0].coordinates, 16);
    }
  };

  const selectSuggestion = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    const filtered = hospitals.filter((hospital) =>
      hospital.name.toLowerCase().includes(suggestion.toLowerCase())
    );
    setFilteredFacilities(filtered);
    if (filtered.length > 0 && mapRef.current) {
      mapRef.current.setView(filtered[0].coordinates, 16);
    }
  };

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = hospitals.map((hospital) => hospital.name).filter((name) =>
        name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
      setFilteredFacilities(hospitals);
    }
  }, [searchQuery]);

  const toggleGroundFloor = (facility) => {
    if (!mapRef.current) return; // Exit if map isn’t ready

    if (selectedFacility === facility && showGroundFloor) {
      setShowGroundFloor(false);
      mapRef.current.setView(facility.coordinates, 16);
    } else {
      setSelectedFacility(facility);
      setShowGroundFloor(true);
      mapRef.current.setView(facility.coordinates, 18);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="medical-finder">
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <div className="logo-box"></div>
            <span className="brand">MediNav</span>
          </div>
          <div className={`nav-links ${isMenuOpen ? "active" : ""}`}>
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

        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Find Medical Facilities & Departments</h1>
              <p>Search for hospitals by name and explore their ground floor plans.</p>
            </div>
            <div className="search-container">
              <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-container">
                  <Search className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search for a hospital (e.g., Vadodara General)"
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
              <div className="map-wrapper">
                <MapContainer
                  center={initialCenter} // Fixed center, no state-driven re-render
                  zoom={initialZoom}    // Fixed zoom, no state-driven re-render
                  style={{ height: "100%", width: "100%" }}
                  whenCreated={(map) => {
                    mapRef.current = map; // Store map instance
                  }}
                >
                  <TileLayer
                    attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  {filteredFacilities.map((facility, index) => (
                    <Marker
                      key={index}
                      position={facility.coordinates}
                      icon={getFacilityIcon(facility.type)}
                      eventHandlers={{ click: () => toggleGroundFloor(facility) }}
                    >
                      <Popup>
                        <div className="popup-content">
                          <h3>{facility.name}</h3>
                          <p>{facility.address}</p>
                          {facility.departments && (
                            <div className="popup-departments">
                              <p>Departments:</p>
                              <div className="department-tags">
                                {facility.departments.map((dept, i) => (
                                  <span key={i} className="department-tag">
                                    {dept}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                          {facility.phone && (
                            <div className="popup-info">
                              <Phone />
                              <span>{facility.phone}</span>
                            </div>
                          )}
                          {facility.hours && (
                            <div className="popup-info">
                              <Clock />
                              <span>{facility.hours}</span>
                            </div>
                          )}
                          <button onClick={() => toggleGroundFloor(facility)}>
                            {showGroundFloor && selectedFacility === facility
                              ? "Hide Ground Floor"
                              : "Show Ground Floor"}
                          </button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                  {showGroundFloor && selectedFacility && selectedFacility.groundFloorPlan && (
                    selectedFacility.groundFloorPlan.features.map((feature, index) => {
                      const coords = feature.geometry.coordinates[0][0].map(([lng, lat]) => [lat, lng]);
                      return (
                        <Polygon
                          key={index}
                          positions={coords}
                          color="blue"
                          fillColor="lightblue"
                          fillOpacity={0.5}
                        >
                          <Popup>{feature.properties["Room Name"]}</Popup>
                        </Polygon>
                      );
                    })
                  )}
                </MapContainer>
              </div>
            </div>
          </div>
        </section>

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
    </div>
  );
}
