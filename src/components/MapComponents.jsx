import React from "react";
import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import "leaflet/dist/leaflet.css";



const MapComponent = () => {
  return (
    <MapContainer center={[12.8797, 121.774]} 
    zoom={6} 
    minZoom={6}  
    maxZoom={14}
    zoomControl={false} 
    maxBounds={[[4.5, 116], [21, 127]]} //  Restricts movement to the Philippines
    maxBoundsViscosity={1.0}  // Prevents dragging out of bounds
    style={{ height: "90vh", width: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
    </MapContainer>
  );
};

export default MapComponent;
