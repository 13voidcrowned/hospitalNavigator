import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Mic } from "lucide-react";
import { hospitals, searchHospitals } from "./directory";
import MapPage from "./MapPage";
import StreetMap from "./map";
import "./App.css";

function Directory({ home = false }) {
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognition = useRef(null);
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  useEffect(() => () => recognition.current?.abort(), []);

  function voiceSearch() {
    if (listening) return recognition.current?.abort();
    const service = new Speech();
    recognition.current = service;
    service.lang = document.documentElement.lang;
    service.onresult = event => setQuery(event.results[0][0].transcript);
    service.onend = () => setListening(false);
    service.onerror = () => {
      setListening(false);
      setVoiceError("Voice search unavailable. Type your search below.");
    };
    setVoiceError("");
    try {
      service.start();
      setListening(true);
    } catch {
      service.onerror();
    }
  }

  const results = searchHospitals(query);
  return <main>
    <h1>{home ? "Find your way around the hospital" : "Medical facilities"}</h1>
    <p>Demo directory · {hospitals.length} facilities. Addresses and floor plans are sample data.</p>
    <div className="directory">
      <section aria-label="Hospital directory">
        <label htmlFor="search">Search by hospital, address, city, or specialty</label>
        <div className="search"><input id="search" type="search" value={query} onChange={e => setQuery(e.target.value)} />
          {Speech && <button onClick={voiceSearch} aria-label={listening ? "Stop voice search" : "Start voice search"}><Mic /></button>}
        </div>
        {voiceError && <p role="status">{voiceError}</p>}
        {results.length ? <ul>{results.map(h => <li key={h.id}>
          <Link to={'/map/' + h.id}>{h.name}</Link><small>{h.address}, {h.city}{h.floorPlan && " · Ground floor available"}</small>
        </li>)}</ul> : <p role="status">No hospitals match your search.</p>}
      </section>
      <StreetMap facilities={results} />
    </div>
  </main>;
}

export default function App() {
  return <BrowserRouter>
    <header><strong>MediNav</strong><nav aria-label="Main navigation"><Link to="/">Home</Link><Link to="/map">Facilities</Link></nav></header>
    <Routes>
      <Route path="/" element={<Directory home />} />
      <Route path="/map" element={<Directory />} />
      <Route path="/map/:id" element={<MapPage />} />
      <Route path="*" element={<main><h1>Page unavailable</h1><Link to="/map">Browse facilities</Link></main>} />
    </Routes>
    <footer>Made by KPGU Students</footer>
  </BrowserRouter>;
}
