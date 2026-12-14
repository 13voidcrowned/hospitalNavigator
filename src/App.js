import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router-dom";
import DirectoryPage from "./DirectoryPage";
import MapPage from "./MapPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <strong>MediNav</strong>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/map">Facilities</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<DirectoryPage home />} />
        <Route path="/map" element={<DirectoryPage />} />
        <Route path="/map/:id" element={<MapPage />} />
        <Route path="*" element={
          <main><h1>Page unavailable</h1><Link to="/map">Browse facilities</Link></main>
        } />
      </Routes>
      <footer>Made by KPGU Students</footer>
    </BrowserRouter>
  );
}
