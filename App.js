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
import MapPage from "./map-page";
import voice_search from "./assets/voice-search.svg";
import { useState, useEffect, useRef } from "react";
import { Menu } from "lucide-react";

// Sample reviews data
const reviews = [
  {
    name: "Jack",
    username: "@jack",
    body: "I've never seen anything like this before. It's amazing. I love it.",
    img: "https://avatar.vercel.sh/jack",
  },
  {
    name: "Jill",
    username: "@jill",
    body: "I don't know what to say. I'm speechless. This is amazing.",
    img: "https://avatar.vercel.sh/jill",
  },
  {
    name: "John",
    username: "@john",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/john",
  },
  {
    name: "Jane",
    username: "@jane",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jane",
  },
  {
    name: "Jenny",
    username: "@jenny",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/jenny",
  },
  {
    name: "James",
    username: "@james",
    body: "I'm at a loss for words. This is amazing. I love it.",
    img: "https://avatar.vercel.sh/james",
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

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMenuOpen && !event.target.closest('.navbar')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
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
      specialties: [
        "Cardiology",
        "Neurology",
        "Oncology",
        "Emergency Medicine",
      ],
    },
    {
      name: "Baroda Heart Institute and Research Center",
      address: "A-1/1, Gorwa Road",
      city: "Vadodara",
      state: "Gujarat",
      zipCode: "390016",
      phoneNumber: "+91-265-2285001",
      specialties: [
        "Cardiology",
        "Cardiac Surgery",
        "Interventional Cardiology",
      ],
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
      specialties: [
        "General Medicine",
        "Surgery",
        "Pediatrics",
        "Orthopedics",
        "Cardiology",
      ],
    },
  ];

  // Filter hospitals based on search query
  const filteredHospitals = hospitals.filter(
    (hospital) =>
      hospital.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hospital.specialties.some((specialty) =>
        specialty.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  // Voice recognition setup
  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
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

        recognitionRef.current.onerror = () => {
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }

    return () => {
      recognitionRef.current?.abort();
    };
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

  // Hide results if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showResults]);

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

      {/* Main Content */}
      <main className="hero">
        <div className="hero-content">
          <h1>Navigate Your Hospital Visit with Ease</h1>
          <p>
            Find your way around our hospital with our indoor navigation system.
            Locate departments, services, and amenities in seconds.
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
                      <p>
                        {hospital.city}, {hospital.state}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="btn-group">
            <Link to="/map">
              <button className="btn-primary">Start Navigation</button>
            </Link>
            
            <button className="btn-outline">View Map</button>
          </div>
        </div>

        {/* Right Content - Map Placeholder */}
        <div className="map-container">
          <img
            src={icon || "/placeholder.svg"}
            alt="Hospital Map"
            className="map-placeholder"
          />
        </div>
      </main>
      <section className="popular-destinations">
        <h2 className="section-title">Destinations</h2>
        <div className="destination-grid">
          <LocationCard
            Icon={Activity}
            title="ICU"
            floor="Fourth Floor"
            color="#33cc33"
          />
          <LocationCard
            Icon={Flask}
            title="Laboratory"
            floor="Ground Floor"
            color="#9933ff"
          />
          <LocationCard
            Icon={Wheelchair}
            title="Rehabilitation"
            floor="1st Floor"
            color="#33cccc"
          />
          <LocationCard
            Icon={Brain}
            title="Neurology"
            floor="4th Floor"
            color="#6666ff"
          />
          <LocationCard
            Icon={Coffee}
            title="Cafeteria"
            floor="1st Floor"
            color="#ffcc00"
          />
          <LocationCard
            Icon={HeartPulse}
            title="Cardiology"
            floor="3rd Floor"
            color="#4d79ff"
          />
          <LocationCard
            Icon={Baby}
            title="Maternity"
            floor="2nd Floor"
            color="#ff66b2"
          />
          <LocationCard
            Icon={Ambulance}
            title="Emergency Exit"
            floor="Ground Floor"
            color="#ff4d4d"
          />
        </div>
      </section>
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
          <a href="#facebook">Facebook</a> | <a href="#twitter">Twitter</a> |{" "}
          <a href="#instagram">Instagram</a>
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
<<<<<<< Updated upstream:App.js
        <Route path="*" element={<HomePage />} />
=======
        <Route path="/map" element={<MapPage />} />
>>>>>>> Stashed changes:src/App.js
      </Routes>
    </Router>
  );
}
