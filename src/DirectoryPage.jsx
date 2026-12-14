import { useState } from "react";
import { Link } from "react-router-dom";
import { hospitals, searchHospitals } from "./directory";
import HospitalSearch from "./HospitalSearch";
import StreetMap from "./map";

export default function DirectoryPage({ home = false }) {
  const [query, setQuery] = useState("");
  const results = searchHospitals(query);
  return <main>
    <h1>{home ? "Find your way around the hospital" : "Medical facilities"}</h1>
    <p>Demo directory · {hospitals.length} facilities. Addresses and floor plans are sample data.</p>
    <div className="directory">
      <section aria-label="Hospital directory">
        <HospitalSearch query={query} onChange={setQuery} />
        {results.length ? <ul>{results.map(h => <li key={h.id}>
          <Link to={'/map/' + h.id}>{h.name}</Link><small>{h.address}, {h.city}{h.floorPlan && " · Ground floor available"}</small>
        </li>)}</ul> : <p role="status">No hospitals match your search.</p>}
      </section>
      <StreetMap facilities={results} />
    </div>
  </main>;
}
