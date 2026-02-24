// ShipDensity.js
import { point, booleanPointInPolygon, area } from "@turf/turf";

/**
 * Calculates boat density (boats per km²) for each FMA feature.
 */
export function calculateBoatDensityForFMAs(shipData, fmaFeatures) {
  return fmaFeatures.map(feature => {
    if (feature && feature.geometry && feature.geometry.coordinates) {
      // 1) Area in sq. meters, convert to km²
      const fmaArea = area(feature);
      const areaKm2 = fmaArea / 1e6;

      // 2) Count how many ships fall inside
      let count = 0;
      shipData.forEach(ship => {
        const shipPoint = point([ship.longitude, ship.latitude]);
        if (booleanPointInPolygon(shipPoint, feature)) {
          count++;
        }
      });

      // 3) Density = count / area
      const density = areaKm2 > 0 ? count / areaKm2 : 0;

      return { count, density, area: areaKm2 };
    } else {
      console.warn("Invalid FMA feature (missing geometry):", feature);
      return { count: 0, density: 0, area: 0 };
    }
  });
}

/**
 * Return a Tailwind hex color based on the ratio (density / maxDensity).
 * These codes match the classes in your legend (bg-xxx-500).
 */
function getDensityColor(density, maxDensity) {
  if (maxDensity <= 0) {
    return "#3B82F6"; // fallback to blue-500 if no data
  }

  const ratio = density / maxDensity;

  if (ratio === 0) return "#3B82F6";      // EXACT blue-500
  if (ratio <= 0.1) return "#3B82F6";     // blue-500
  if (ratio <= 0.2) return "#06B6D4";     // cyan-500
  if (ratio <= 0.35) return "#10B981";    // green-500
  if (ratio <= 0.5) return "#F59E0B";     // yellow-500
  if (ratio <= 0.65) return "#F97316";    // orange-500
  if (ratio <= 0.8) return "#EF4444";     // red-500
  return "#000000";                       // black
}

/**
 * Returns a Leaflet style object for the FMA polygon.
 */
export function getFmaStyle(density, maxDensity) {
  const color = getDensityColor(density, maxDensity);
  return {
    color: "#333333",   // polygon border
    weight: 2,
    opacity: 0.8,
    fillColor: color,
    fillOpacity: 0.6,
  };
}
