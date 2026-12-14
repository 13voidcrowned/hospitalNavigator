import { useEffect, useState } from "react";
import { Circle, CircleMarker, useMap } from "react-leaflet";

export default function LocationControl() {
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
