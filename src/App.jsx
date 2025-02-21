import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MapComponent from "./components/MapComponents";
import Nav from "./components/Nav";

function Home() {
  return <h1 className="text-center text-3xl mt-10">Welcome to Home Page</h1>;
}

function FMA() {
  return <h1 className="text-center text-3xl mt-10">FMA Page</h1>;
}

function MapOptions() {
  return <h1 className="text-center text-3xl mt-10">Map Options</h1>;
}

function About() {
  return <h1 className="text-center text-3xl mt-10">About Page</h1>;
}

function App() {
  return (
    <Router>
      <Nav />
      <Routes>
        <Route path="/" element={<MapComponent />} />
        <Route path="/fma" element={<FMA />} />
        <Route path="/map-options" element={<MapOptions />} />
        <Route path="/about" element={<About />} />

      </Routes>
    </Router>
  );
}

export default App;
