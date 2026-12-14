import { useEffect, useState } from "react";
import { CRS, geoJSON } from "leaflet";
import { GeoJSON, MapContainer, useMap } from "react-leaflet";

const roomName = feature => feature.properties["Room Name"];

function FitPlan({ geometry }) {
  const map = useMap();
  useEffect(() => {
    map.fitBounds(geoJSON(geometry).getBounds(), { padding: [24, 24], maxZoom: 6 });
  }, [geometry, map]);
  return null;
}

export default function FloorPlan({ plan }) {
  const [room, setRoom] = useState("");
  const selected = plan.features.find(feature => roomName(feature) === room);
  return <section aria-label="Ground floor">
    <h2>Ground floor</h2>
    <label htmlFor="room">Find a room</label>
    <select id="room" value={room} onChange={e => setRoom(e.target.value)}>
      <option value="">Entire floor</option>
      {plan.features.map(feature => <option key={roomName(feature)}>{roomName(feature)}</option>)}
    </select>
    <MapContainer className="floor-map" crs={CRS.Simple} center={[0, 0]} zoom={3} minZoom={-3} scrollWheelZoom={false}>
      <GeoJSON data={plan} style={feature => ({
        color: roomName(feature) === room ? "#a43a0e" : "#246e70",
        fillOpacity: roomName(feature) === room ? 0.65 : 0.16
      })} onEachFeature={(feature, layer) => {
        layer.bindTooltip(roomName(feature));
        layer.on("click", () => setRoom(roomName(feature)));
      }} />
      <FitPlan geometry={selected || plan} />
    </MapContainer>
    {room && <p role="status">{room} is highlighted on the ground floor.</p>}
  </section>;
}
