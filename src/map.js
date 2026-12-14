import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import LocationControl from "./maps/LocationControl";
import { Link } from "react-router-dom";
import "leaflet/dist/leaflet.css";

const vadodara = [22.3072, 73.1812];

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
