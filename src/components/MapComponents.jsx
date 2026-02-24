import React, { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { loadFmaGeoJSONFiles } from './fmaGeoJSON.js';
import { calculateBoatDensityForFMAs } from './ShipDensity';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import FmaRegionDropdown from './FmaRegionDropdown';
import * as turf from '@turf/turf';

// Global boat count thresholds for all FMAs
// Revised ranges:
// Very Low: 0–27 boats  
// Low: 28–52 boats  
// Medium: 53–105 boats  
// High: 106–174 boats  
// Very High: 175+ boats
const globalThresholds = {
  veryLow: 27,
  low: 52,
  med: 105,
  high: 174
};

/**
 * Returns a Leaflet style object for an FMA polygon using universal thresholds.
 * For each FMA, the density thresholds are computed by dividing the boat count thresholds by the area (in km²).
 */
function getFmaStyle(density, areaKm2) {
  // Convert raw boat counts into density values (boats/km²)
  const vLowD = globalThresholds.veryLow / areaKm2;
  const lowD  = globalThresholds.low / areaKm2;
  const medD  = globalThresholds.med / areaKm2;
  const highD = globalThresholds.high / areaKm2;
  
  let fillColor = "#3B82F6"; // Default: Blue for Very Low
  if (density <= vLowD) {
    fillColor = "#3B82F6"; // Very Low → Blue
  } else if (density <= lowD) {
    fillColor = "#06B6D4"; // Low → Cyan
  } else if (density <= medD) {
    fillColor = "#10B981"; // Medium → Green
  } else if (density <= highD) {
    fillColor = "#F97316"; // High → Orange
  } else {
    fillColor = "#EF4444"; // Very High → Red
  }
  
  return {
    color: "#333333",
    weight: 2,
    fillColor: fillColor,
    fillOpacity: 0.6
  };
}

function colorBox(bgColor) {
  return (
    <span
      style={{
        backgroundColor: bgColor,
        width: "12px",
        height: "12px",
        display: "inline-block",
        borderRadius: "2px"
      }}
    />
  );
}

/**
 * Helper function to format a boat count range.
 * This version displays only the boat counts.
 */
function formatCountRange(lower, upper) {
  if (lower === upper) {
    return `${lower} boats`;
  }
  return `${lower} - ${upper} boats`;
}

/**
 * Helper function to format a density range (boats/km²) given a boat count range and area.
 */
function formatDensityRange(lowerBoat, upperBoat, area) {
  const lowerDensity = (lowerBoat / area).toFixed(5);
  const upperDensity = (upperBoat / area).toFixed(5);
  if (lowerBoat === upperBoat) {
    return `${lowerDensity} boats/km²`;
  }
  return `${lowerDensity} - ${upperDensity} boats/km²`;
}

/**
 * MapComponent accepts both "shipData" and "selectedOption" as props.
 * - When "boatCount" is active, ship markers are shown and a boat count panel appears.
 * - When "fmaRegion" (Boat Density) is active, ship markers are shown and a density panel appears.
 * - The FMA regions are styled using getFmaStyle when "fmaRegion" is active.
 */
const MapComponent = ({ shipData, selectedOption }) => {
  const [fmaGeoJSONs, setFmaGeoJSONs] = useState([]);
  const [bounds] = useState([
    [3, 115],
    [27, 130],
  ]);
  const [mapKey, setMapKey] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(6);
  const [boatDensityData, setBoatDensityData] = useState([]);
  const [isFmaBoxOpen, setIsFmaBoxOpen] = useState(true);
  const [selectedFma, setSelectedFma] = useState(null);
  const [fmaAreaData, setFmaAreaData] = useState([]); // store area data (in km²)
  const [highlightedFmaIndex, setHighlightedFmaIndex] = useState(null); // state for highlighted region
  const mapRef = useRef();

  useEffect(() => {
    const loadData = async () => {
      const geoJSONs = await loadFmaGeoJSONFiles();
      setFmaGeoJSONs(geoJSONs);
      // Calculate areas (in km²) using Turf.js
      const areas = geoJSONs.map((fma) => turf.area(fma) / 1e6);
      setFmaAreaData(areas);
    };
    loadData();
  }, []);

  useEffect(() => {
    if (fmaGeoJSONs.length > 0) {
      setMapKey((prevKey) => prevKey + 1);
      const densities =
        shipData.length > 0
          ? calculateBoatDensityForFMAs(shipData, fmaGeoJSONs)
          : fmaGeoJSONs.map(() => ({ count: 0, density: 0 }));
      setBoatDensityData(densities);
    }
  }, [shipData, fmaGeoJSONs]);

  // Updated handleSelectFma: when an FMA is selected via the dropdown,
  // we not only highlight the polygon and fit its bounds, but also set its legend.
  const handleSelectFma = (selectedIndex) => {
    if (selectedIndex === null) {
      setHighlightedFmaIndex(null);
      setSelectedFma(null);
      return;
    }
    setHighlightedFmaIndex(selectedIndex);
    const selectedFmaGeoJSON = fmaGeoJSONs[selectedIndex];
    if (selectedFmaGeoJSON && mapRef.current) {
      const layer = L.geoJSON(selectedFmaGeoJSON);
      const fmaBounds = layer.getBounds();
      if (fmaBounds.isValid()) {
        mapRef.current.fitBounds(fmaBounds);
      }
    }
    // Also update the selectedFma state to show the legend automatically.
    const densityData = boatDensityData[selectedIndex] || { count: 0, density: 0 };
    const area = fmaAreaData[selectedIndex] || 1;
    const avgDensity = (densityData.count / area).toFixed(5);
    const fmaName = fmaGeoJSONs[selectedIndex]?.features?.[0]?.properties?.name || `FMA_${selectedIndex + 1}`;
    setSelectedFma({
      name: fmaName,
      count: densityData.count,
      density: densityData.density,
      area: area,
      avgDensity,
    });
  };

  const createPopupForFeature = (featureIndex) => (feature, layer) => {
    const fmaName = feature.properties?.name || `FMA_${featureIndex + 1}`;
    const densityData = boatDensityData[featureIndex] || { count: 0, density: 0 };
    const area = fmaAreaData[featureIndex] || 1;
    const avgDensity = (densityData.count / area).toFixed(5) || 0;
    layer.bindPopup(
      `<h3>${fmaName}</h3>
       <p>Boats: ${densityData.count}</p>
       <p>Area: ${area.toFixed(2)} km²</p>`
    );
    layer.on('click', () => {
      setSelectedFma({
        name: fmaName,
        count: densityData.count,
        density: densityData.density,
        area: area,
        avgDensity,
      });
    });
  };

  const totalBoatCount = boatDensityData.reduce((sum, d) => sum + d.count, 0);

  // Determine whether we're in boat count mode or density mode.
  const isBoatCount = selectedOption && selectedOption.includes("boatCount");

  return (
    <div className="fixed inset-0 w-full h-full pt-16 bg-red-800">
      <MapContainer
        key={mapKey}
        center={[12.8797, 121.774]}
        zoom={zoomLevel}
        minZoom={6}
        maxZoom={15}
        zoomControl={false}
        maxBounds={bounds}
        maxBoundsViscosity={0.5}
        worldCopyJump={true}
        style={{ height: '100%', width: '100%' }}
        whenCreated={(map) => {
          mapRef.current = map;
          map.on('zoomend', () => setZoomLevel(map.getZoom()));
        }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {fmaGeoJSONs.map((fmaData, index) => {
          const density = (boatDensityData[index] && boatDensityData[index].density) || 0;
          const area = fmaAreaData[index] || 1;
          const fmaName = fmaData.features?.[0]?.properties?.name || `FMA_${index + 1}`;
          const baseStyle =
            selectedOption && selectedOption.includes("fmaRegion")
              ? getFmaStyle(density, area)
              : {
                  color: "#333333",
                  weight: 2,
                  fillColor: "#cccccc",
                  fillOpacity: 0.4,
                };

          const style =
            index === highlightedFmaIndex
              ? { ...baseStyle, weight: 4, color: "#FFD700" } // Highlight style (gold border)
              : baseStyle;

          return (
            <GeoJSON
              key={index}
              data={fmaData}
              style={style}
              onEachFeature={createPopupForFeature(index)}
            />
          );
        })}

        {/* Render ship markers when either mode is active (only rendered once) */}
        {selectedOption && shipData.length > 0 && shipData.map((ship, index) => (
          <Marker
            key={index}
            position={[ship.latitude, ship.longitude]}
            icon={L.divIcon({
              html: '<div style="background-color: #FF5733; width: 7px; height: 7px; border-radius: 50%;"></div>',
              className: '',
              iconSize: [7, 7],
              iconAnchor: [5, 5],
            })}
          />
        ))}
      </MapContainer>

      {/* FMA Boat Counts Box: only show if "boatCount" is selected */}
      {selectedOption && selectedOption.includes("boatCount") && (
        <div className={`absolute top-5 left-5 bg-red-800 p-4 mt-30 shadow-xl rounded-lg z-[9999] transition-all duration-600 ${isFmaBoxOpen ? 'w-60 translate-x-0' : 'w-12 -translate-x-6'}`}>
          <div className="flex justify-between items-center mb-3">
            {isFmaBoxOpen && (
              <span className="text-white font-bold text-base">FMA Boat Counts</span>
            )}
            <button onClick={() => setIsFmaBoxOpen(!isFmaBoxOpen)}>
              {isFmaBoxOpen ? <ChevronLeft color="white" /> : <ChevronRight color="white" />}
            </button>
          </div>
          {isFmaBoxOpen && fmaGeoJSONs.length > 0 && boatDensityData.length > 0 && (
            <>
              <ul className="space-y-2 pr-2">
                {boatDensityData
                  .map((data, index) => {
                    const fmaName = fmaGeoJSONs[index]?.features?.[0]?.properties?.name || `FMA_${index + 1}`;
                    return { index, name: fmaName, count: data.count };
                  })
                  .sort((a, b) => {
                    const numA = parseInt(a.name.match(/\d+/)) || 0;
                    const numB = parseInt(b.name.match(/\d+/)) || 0;
                    return numA - numB;
                  })
                  .map((item) => (
                    <li key={item.index} className="text-white text-sm border-b border-white/20 pb-1 flex justify-between">
                      <span>{item.name}</span>
                      <span className="font-semibold">{item.count}</span>
                    </li>
                  ))}
              </ul>
              <div className="mt-3 border-t border-white/30 pt-2 text-white text-sm font-medium flex justify-between">
                <span>Total</span>
                <span>{totalBoatCount}</span>
              </div>
            </>
          )}
        </div>
      )}

      {/* FMA Boat Density Box: only show if "fmaRegion" is selected */}
      {selectedOption && selectedOption.includes("fmaRegion") && (
        <div className={`absolute top-5 left-5 bg-red-800 p-4 mt-30 shadow-xl rounded-lg z-[9999] transition-all duration-600 ${isFmaBoxOpen ? 'w-60 translate-x-0' : 'w-12 -translate-x-6'}`}>
          <div className="flex justify-between items-center mb-3">
            {isFmaBoxOpen && (
              <span className="text-white font-bold text-base">FMA Boat Density</span>
            )}
            <button onClick={() => setIsFmaBoxOpen(!isFmaBoxOpen)}>
              {isFmaBoxOpen ? <ChevronLeft color="white" /> : <ChevronRight color="white" />}
            </button>
          </div>
          {isFmaBoxOpen && fmaGeoJSONs.length > 0 && boatDensityData.length > 0 && (
            <>
              <ul className="space-y-2 pr-2">
                {boatDensityData
                  .map((data, index) => {
                    const fmaName = fmaGeoJSONs[index]?.features?.[0]?.properties?.name || `FMA_${index + 1}`;
                    // Format the density value as a number with 5 decimals.
                    const densityValue = data.density.toFixed(5);
                    return { index, name: fmaName, density: densityValue };
                  })
                  .sort((a, b) => {
                    const numA = parseInt(a.name.match(/\d+/)) || 0;
                    const numB = parseInt(b.name.match(/\d+/)) || 0;
                    return numA - numB;
                  })
                  .map((item) => (
                    <li key={item.index} className="text-white text-sm border-b border-white/20 pb-1 flex justify-between">
                      <span>{item.name}</span>
                      <span className="font-semibold">{item.density} boats/km²</span>
                    </li>
                  ))}
              </ul>
            </>
          )}
        </div>
      )}

      <FmaRegionDropdown fmaGeoJSONs={fmaGeoJSONs} onSelectFma={handleSelectFma} />

      {/* FMA Detailed Density Legend */}
      {selectedFma && (() => {
        const area = selectedFma.area;
        return (
          <div className="absolute bottom-5 right-5 bg-white p-4 shadow-lg rounded-lg z-[9999] text-sm w-80">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-bold text-lg">{selectedFma.name} Density</h4>
              <button onClick={() => setSelectedFma(null)}>
                <X size={18} />
              </button>
            </div>
            <p className="mb-1">
              <strong>Boats:</strong> {selectedFma.count}
            </p>
            <p className="mb-1">
              <strong>Area:</strong> {area.toFixed(2)} km²
            </p>
            <h5 className="font-semibold mb-1">Ranges:</h5>
            <ul className="text-sm space-y-1">
              <li>
                {!isBoatCount && colorBox("#3B82F6")}
                <span className="ml-2">
                  Very Low: {isBoatCount 
                    ? formatCountRange(0, globalThresholds.veryLow)
                    : formatDensityRange(0, globalThresholds.veryLow, area)}
                </span>
              </li>
              <li>
                {!isBoatCount && colorBox("#06B6D4")}
                <span className="ml-2">
                  Low: {isBoatCount 
                    ? formatCountRange(globalThresholds.veryLow + 1, globalThresholds.low)
                    : formatDensityRange(globalThresholds.veryLow + 1, globalThresholds.low, area)}
                </span>
              </li>
              <li>
                {!isBoatCount && colorBox("#10B981")}
                <span className="ml-2">
                  Medium: {isBoatCount 
                    ? formatCountRange(globalThresholds.low + 1, globalThresholds.med)
                    : formatDensityRange(globalThresholds.low + 1, globalThresholds.med, area)}
                </span>
              </li>
              <li>
                {!isBoatCount && colorBox("#F97316")}
                <span className="ml-2">
                  High: {isBoatCount 
                    ? formatCountRange(globalThresholds.med + 1, globalThresholds.high)
                    : formatDensityRange(globalThresholds.med + 1, globalThresholds.high, area)}
                </span>
              </li>
              <li>
                {!isBoatCount && colorBox("#EF4444")}
                <span className="ml-2">
                  Very High: {isBoatCount 
                    ? `≥ ${globalThresholds.high + 1} boats`
                    : `≥ ${((globalThresholds.high + 1) / area).toFixed(5)} boats/km²`}
                </span>
              </li>
            </ul>
          </div>
        );
      })()}
    </div>
  );
};

export default MapComponent;
