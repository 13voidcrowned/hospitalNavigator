import React, { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet's default icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

// Custom icon for user location
const userIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
  className: "user-location-icon",
});

const LocationMarker = () => {
  const [position, setPosition] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [isLocating, setIsLocating] = useState(true);
  const watchIdRef = useRef(null);
  const positionHistoryRef = useRef([]);
  const map = useMap();
  const lastUpdateRef = useRef(0);

  const applyRegionalCorrection = (pos) => {
    if (!pos) return pos;
    return {
      lat: pos.lat - 0.0012,
      lng: pos.lng - 0.0018,
    };
  };

  const smoothPosition = (newPos, prevPos, alpha = 0.3) => {
    if (!prevPos) return newPos;
    return {
      lat: prevPos.lat + alpha * (newPos.lat - prevPos.lat),
      lng: prevPos.lng + alpha * (newPos.lng - prevPos.lng),
    };
  };

  const calculateAveragePosition = (positions) => {
    if (!positions || positions.length === 0) return null;
    if (positions.length === 1) return positions[0];
    const totalWeight = positions.reduce((sum, pos) => sum + (pos.accuracy ? 1 / pos.accuracy : 1), 0);
    const avgLat = positions.reduce((sum, pos) => sum + pos.lat * (pos.accuracy ? 1 / pos.accuracy : 1), 0) / totalWeight;
    const avgLng = positions.reduce((sum, pos) => sum + pos.lng * (pos.accuracy ? 1 / pos.accuracy : 1), 0) / totalWeight;
    return { lat: avgLat, lng: avgLng };
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      map.locate({ setView: true, maxZoom: 16, enableHighAccuracy: true });
      return;
    }

    const geoOptions = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const rawPosition = { lat: latitude, lng: longitude, accuracy };
        positionHistoryRef.current = [rawPosition];
        const correctedPosition = applyRegionalCorrection(rawPosition);
        setPosition(correctedPosition);
        map.flyTo(correctedPosition, 17);
        setIsLocating(false);
      },
      (error) => {
        console.error("Initial geolocation error:", error.message);
        map.locate({ setView: true, maxZoom: 16, enableHighAccuracy: true });
      },
      geoOptions
    );

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        const rawPosition = { lat: latitude, lng: longitude, accuracy };
        const now = Date.now();
        if (now - lastUpdateRef.current < 2000) return;
        lastUpdateRef.current = now;

        positionHistoryRef.current.push(rawPosition);
        if (positionHistoryRef.current.length > 5) positionHistoryRef.current.shift();

        const avgPosition = calculateAveragePosition(positionHistoryRef.current);
        const correctedPosition = applyRegionalCorrection(avgPosition);

        setPosition((prev) => smoothPosition(correctedPosition, prev));
        if (isLocating) {
          map.flyTo(correctedPosition, 17);
          setIsLocating(false);
        }
        setLocationError(null);
      },
      (error) => {
        console.error("Watch position error:", error.message);
        setLocationError("Failed to update location. Please check your GPS settings.");
      },
      geoOptions
    );

    map.on("locationfound", (e) => {
      const correctedPosition = applyRegionalCorrection(e.latlng);
      setPosition(correctedPosition);
      if (isLocating) {
        map.flyTo(correctedPosition, 17);
        setIsLocating(false);
      }
    });

    map.on("locationerror", (e) => {
      console.error("Map location error:", e.message);
      setLocationError("Unable to determine your location. Please enable location services.");
    });

    return () => {
      if (watchIdRef.current) navigator.geolocation.clearWatch(watchIdRef.current);
      map.off("locationfound");
      map.off("locationerror");
    };
  }, [map]);

  return (
    <>
      {isLocating && (
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            padding: "10px",
            borderRadius: "5px",
            textAlign: "center",
            boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          }}
        >
          <strong style={{ color: "black" }}>Finding your precise location...</strong>
        </div>
      )}
      {!isLocating && locationError && (
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            padding: "10px",
            borderRadius: "5px",
            maxWidth: "80%",
            textAlign: "center",
            boxShadow: "0 0 10px rgba(0,0,0,0.2)",
          }}
        >
          <strong>{locationError}</strong>
        </div>
      )}
      {position && (
        <Marker position={position} icon={userIcon}>
          <Popup>
            <div style={{ padding: "5px" }}>
              <h3 style={{ margin: "0 0 5px 0" }}>Your Location</h3>
              <p style={{ margin: "0" }}>Latitude: {position.lat.toFixed(6)}</p>
              <p style={{ margin: "0" }}>Longitude: {position.lng.toFixed(6)}</p>
              <p style={{ margin: "5px 0 0 0", fontSize: "12px", color: "green" }}>
                Enhanced accuracy for Vadodara region
              </p>
            </div>
          </Popup>
        </Marker>
      )}
    </>
  );
};

const HomeMapComponent = () => {
  const vadodaraCoordinates = [22.3072, 73.1812];
  return (
    <div style={{ height: "100%", width: "100%", position: "relative" }}>
      <MapContainer
        center={vadodaraCoordinates}
        zoom={14}
        scrollWheelZoom={true}
        style={{ height: "100%", width: "100%", borderRadius: "8px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <LocationMarker />
      </MapContainer>
    </div>
  );
};

export default HomeMapComponent;
