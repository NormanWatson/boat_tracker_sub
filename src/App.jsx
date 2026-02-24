import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import MapComponent from "./components/MapComponents";
import About from "./components/About";

function FMA() {
  return <h1 className="text-center text-3xl mt-10">FMA Page</h1>;
}

function MapOptions() {
  return <h1 className="text-center text-3xl mt-10">Map Options</h1>;
}

function App() {
  const [shipData, setShipData] = useState([]); // State for ship data
  const [selectedOption, setSelectedOption] = useState([]); // Shared state for map options

  return (
    <Router>
      {/* Pass shipData setter and map options state to Nav */}
      <Nav 
        setShipData={setShipData} 
        selectedOption={selectedOption} 
        setSelectedOption={setSelectedOption} 
      />
      <Routes>
        {/* Pass both shipData and selectedOption to MapComponent */}
        <Route 
          path="/" 
          element={<MapComponent shipData={shipData} selectedOption={selectedOption} />} 
        />
        <Route path="/fma" element={<FMA />} />
        <Route path="/map-options" element={<MapOptions />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
