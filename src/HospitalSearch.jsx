import { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";

export default function HospitalSearch({ query, onChange }) {
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const recognition = useRef(null);
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;

  useEffect(() => () => {
    const service = recognition.current;
    if (service) {
      service.onresult = service.onerror = service.onend = null;
      service.abort();
    }
  }, []);

  function toggleVoice() {
    if (recognition.current) {
      recognition.current.abort();
      return;
    }
    setError("");
    try {
      const service = new Speech();
      recognition.current = service;
      service.lang = document.documentElement.lang;
      service.onresult = event => onChange(event.results[0][0].transcript);
      service.onerror = event => {
        if (event.error !== "aborted") {
          setError("Voice search unavailable. Type your search below.");
        }
      };
      service.onend = () => {
        recognition.current = null;
        setListening(false);
      };
      service.start();
      setListening(true);
    } catch {
      recognition.current = null;
      setListening(false);
      setError("Voice search unavailable. Type your search below.");
    }
  }

  return (
    <>
      <label htmlFor="search">Search by hospital, address, city, or specialty</label>
      <div className="search">
        <input id="search" type="search" value={query} onChange={event => onChange(event.target.value)} />
        {Speech && (
          <button onClick={toggleVoice} aria-label={listening ? "Stop voice search" : "Start voice search"}>
            <Mic />
          </button>
        )}
      </div>
      {error && <p role="status">{error}</p>}
    </>
  );
}
