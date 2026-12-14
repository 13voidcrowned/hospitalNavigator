import { Link, useParams } from "react-router-dom";
import { hospitals } from "./directory";
import StreetMap from "./map";
import FloorPlan from "./maps/FloorPlan";

export default function MapPage() {
  const { id } = useParams();
  const hospital = hospitals.find(entry => entry.id === id);
  if (!hospital) return <main><h1>Facility unavailable</h1><Link to="/map">Browse facilities</Link></main>;
  return <main key={id}>
    <Link to="/map">All facilities</Link>
    <h1>{hospital.name}</h1>
    <p>Demo facility · {hospital.address}, {hospital.city}</p>
    <p>{hospital.specialties.join(" · ")}</p>
    {hospital.floorPlan ? <FloorPlan plan={hospital.floorPlan} /> : <p>Ground floor plan unavailable for this facility.</p>}
    {hospital.coordinates && <section><h2>Facility location</h2><StreetMap hospital={hospital} /></section>}
  </main>;
}
