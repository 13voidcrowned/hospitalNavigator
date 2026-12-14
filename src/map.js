import { useEffect, useState } from "react";
import { Circle, CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { Link } from "react-router-dom";
import "leaflet/dist/leaflet.css";

const vadodara = [22.3072, 73.1812];

function LocationControl() {
  const map = useMap();
  const [tracking, setTracking] = useState(false);
  const [fix, setFix] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!tracking) return;
    let active = true;
    let first = true;
    const fail = () => {
      if (!active) return;
      setError("Location unavailable. You can still search the directory.");
      setFix(null);
      setTracking(false);
    };
    if (!navigator.geolocation) {
      fail();
      return;
    }
    const watch = navigator.geolocation.watchPosition(({ coords }) => {
      if (!active) return;
      const center = [coords.latitude, coords.longitude];
      setFix({ center, accuracy: coords.accuracy });
      if (first) map.setView(center, 16);
      first = false;
    }, fail, { enableHighAccuracy: true, timeout: 10000 });
    return () => {
      active = false;
      navigator.geolocation.clearWatch(watch);
    };
  }, [tracking, map]);
  return <>
    <div className="locate"><button onClick={() => {
      setError("");
      setFix(null);
      setTracking(!tracking);
    }}>{tracking ? "Stop locating" : "Use my location"}</button>
    {(error || tracking) && <small role="status">{error || (fix ? 'Estimated accuracy ±' + Math.round(fix.accuracy) + ' m' : "Finding your location…")}</small>}</div>
    {fix && <><Circle center={fix.center} radius={fix.accuracy} /><CircleMarker center={fix.center} radius={5} /></>}
  </>;
}

export default function StreetMap({ hospital, facilities = [] }) {
  return <MapContainer className="street-map" center={hospital?.coordinates || vadodara} zoom={hospital ? 16 : 13} scrollWheelZoom={false}>
    <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
    {(hospital ? [hospital] : facilities).filter(entry => entry.coordinates).map(entry =>
      <CircleMarker key={entry.id} center={entry.coordinates} radius={8}>
        <Popup><Link to={'/map/' + entry.id}>{entry.name}</Link></Popup>
      </CircleMarker>
    )}
    {!hospital && <LocationControl />}
  </MapContainer>;
}
