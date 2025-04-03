import { Search, Mic, MicOff, MapPin } from "lucide-react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import "./login-page.css";
import icon from "./assets/h1.jpg";
import {
  Ambulance,
  HeartPulse,
  Baby,
  Activity,
  Coffee,
  FlaskRound as Flask,
  Brain,
  ShipWheel as Wheelchair,
} from "lucide-react";
import LoginPage from "./login-page";
import MedicalFacilityFinder from "./MapPage";
import voice_search from "./assets/voice-search.svg";
import { useState, useEffect, useRef } from "react";
import { Menu } from "lucide-react";
import HomeMapComponent from "./map";

// Sample reviews data
const reviews = [
  {
    name: "Arjun",
    username: "@arjun_r",
    body: "This app made finding the cardiology department so easy! Highly recommend it.",
    img: "https://avatar.vercel.sh/arjun",
  },
  {
    name: "Priyanka",
    username: "@priyanka_m",
    body: "Navigating the hospital was a breeze with this tool. Saved me so much time!",
    img: "https://avatar.vercel.sh/priyanka",
  },
  {
    name: "Rohan",
    username: "@rohan_k",
    body: "I was lost, but this system guided me straight to the lab. Amazing work!",
    img: "https://avatar.vercel.sh/rohan",
  },
  {
    name: "Sneha",
    username: "@sneha_t",
    body: "The voice search feature is a game-changer. Found the ICU in seconds!",
    img: "https://avatar.vercel.sh/sneha",
  },
  {
    name: "Vikram",
    username: "@vikram_w",
    body: "I love how simple and intuitive this is. Made my visit stress-free.",
    img: "https://avatar.vercel.sh/vikram",
  },
  {
    name: "Meera",
    username: "@meera_s",
    body: "No more wandering around! This app is a lifesaver for patients.",
    img: "https://avatar.vercel.sh/meera",
  },
  {
    name: "Aditya",
    username: "@aditya_p",
    body: "The map and directions are spot on. Best hospital tool I’ve used!",
    img: "https://avatar.vercel.sh/aditya",
  },
  {
    name: "Ananya",
    username: "@ananya_l",
    body: "I found the cafeteria and my doctor’s office so quickly. Fantastic app!",
    img: "https://avatar.vercel.sh/ananya",
  },
  {
    name: "Karan",
    username: "@karan_j",
    body: "This navigation system is brilliant. Took the hassle out of my visit.",
    img: "https://avatar.vercel.sh/karan",
  },
  {
    name: "Ayesha",
    username: "@ayesha_h",
    body: "Super helpful and easy to use. Every hospital needs this!",
    img: "https://avatar.vercel.sh/ayesha",
  },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

// Simple ReviewCard component
const ReviewCard = ({ img, name, username, body }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <img className="review-avatar" src={img} alt={name} />
        <div className="review-user">
          <h4>{name}</h4>
          <span>{username}</span>
        </div>
      </div>
      <p className="review-body">{body}</p>
    </div>
  );
};

// Custom Marquee component
const CustomMarquee = ({ children, direction = "left", speed = "slow" }) => {
  const speedClass = speed === "fast" ? "marquee-fast" : "marquee-slow";
  const directionClass = direction === "right" ? "marquee-reverse" : "";

  return (
    <div className={`marquee-container ${directionClass}`}>
      <div className={`marquee-content ${speedClass}`}>
        {children}
        {children} {/* Duplicate content for seamless looping */}
      </div>
    </div>
  );
};

function HomePage() {
  const LocationCard = ({ Icon, title, floor, color }) => {
    return (
      <div className="location-card" style={{ backgroundColor: color }}>
        <div className="icon-container">
          <Icon size={32} color="white" />
        </div>
        <h3 className="title">{title}</h3>
        <p className="floor">{floor}</p>
      </div>
    );
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchInputRef = useRef(null);
  const recognitionRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest(".navbar")) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  const hospitals = [
    {
      name: "Sir Sayajirao General Hospital",
      address: "SSG Hospital Road, Karelibaug",
      city: "Vadodara",
      state: "Gujarat",
      zipCode: "390022",
      phoneNumber: "+91-265-2784111",
      specialties: ["General Medicine", "Surgery", "Orthopedics", "Pediatrics"],
    },
    {
      name: "Sunshine Global Hospitals",
      address: "Plot No. 21, New Sama Road",
      city: "Vadodara",
      state: "Gujarat",
      zipCode: "390008",
      phoneNumber: "+91-265-2790000",
      specialties: ["Cardiology", "Neurology", "Oncology", "Emergency Medicine"],
    },
    {
      name: "Baroda Heart Institute and Research Center",
      address: "A-1/1, Gorwa Road",
      city: "Vadodara",
      state: "Gujarat",
      zipCode: "390016",
      phoneNumber: "+91-265-2285001",
      specialties: ["Cardiology", "Cardiac Surgery", "Interventional Cardiology"],
    },
    {
      name: "Sterling Hospital",
      address: "Race Course Road, Near Sama Sports Complex",
      city: "Vadodara",
      state: "Gujarat",
      zipCode: "390007",
      phoneNumber: "+91-265-3050000",
      specialties: ["Orthopedics", "Gastroenterology", "Urology", "Nephrology"],
    },
    {
      name: "BAPS Hospital",
      address: "BAPS Pramukh Swami Hospital, Atladara",
      city: "Vadodara",
      state: "Gujarat",
      zipCode: "390012",
      phoneNumber: "+91-265-2350000",
      specialties: ["General Medicine", "Surgery", "Pediatrics", "Orthopedics", "Cardiology"],
    },
  ];

  const filteredHospitals = hospitals.filter(
    (hospital) =>
      hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.specialties.some((specialty) =>
        specialty.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = "en-US";

        recognitionRef.current.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setSearchQuery(transcript);
          setShowResults(true);
          setIsListening(false);
        };

        recognitionRef.current.onerror = () => setIsListening(false);
        recognitionRef.current.onend = () => setIsListening(false);
      }
    }
    return () => recognitionRef.current?.abort();
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.abort();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showResults]);

  return (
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

      <main className="hero">
        <div className="hero-content">
          <h1>Navigate Your Hospital Visit with Ease</h1>
          <p>
            Find your way around our hospital with our indoor navigation system. Locate departments, services, and amenities in seconds.
          </p>
          <div className="search-box" ref={searchInputRef}>
            <Search className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowResults(true)}
              placeholder="Search by Hospital name, City, or Address..."
              autoComplete="off"
            />
            <button onClick={toggleListening} className="mic-button">
              {isListening ? <MicOff /> : <Mic />}
            </button>
            {showResults && filteredHospitals.length > 0 && (
              <ul className="dropdown">
                {filteredHospitals.map((hospital, index) => (
                  <li key={index} className="dropdown-item">
                    <MapPin />
                    <div>
                      <strong>{hospital.name}</strong>
                      <p>{hospital.city}, {hospital.state}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="map-container">
          <HomeMapComponent />
        </div>
      </main>

      <section className="reviews-section">
        <h2 className="section-title">What Our Patients Say</h2>
        <CustomMarquee direction="left" speed="slow">
          {firstRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </CustomMarquee>
        <CustomMarquee direction="right" speed="slow">
          {secondRow.map((review) => (
            <ReviewCard key={review.username} {...review} />
          ))}
        </CustomMarquee>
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

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/map" element={<MedicalFacilityFinder />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}
