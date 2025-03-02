import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const MapComponent = () => {
  const [bounds, setBounds] = useState([[4.5, 116], [21, 127]]); // Default PH bounds

  useEffect(() => {
    const updateBounds = () => {
      if (window.innerWidth <= 768) {  // If screen width is ≤ 768px (mobile)
        setBounds([
          [2, 114],  // Slightly expand bounds for better scrolling
          [23, 130],
        ]);
      } else {
        setBounds([
          [4.5, 116],  // Default bounds for PH on larger screens
          [21, 127],
        ]);
      }
    };

    updateBounds(); // Set bounds on first render
    window.addEventListener("resize", updateBounds); // Update on resize
    return () => window.removeEventListener("resize", updateBounds);
  }, []);

  return (
    <MapContainer
      center={[12.8797, 121.774]}
      zoom={6}
      minZoom={6}
      maxZoom={14}
      zoomControl={false}
      maxBounds={bounds}  // Uses dynamic bounds
      maxBoundsViscosity={0.7} // Allows small movement before bouncing back
      worldCopyJump={true} // Infinite horizontal scrolling
      style={{ height: "90vh", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
    </MapContainer>
  );
};

export default MapComponent;
