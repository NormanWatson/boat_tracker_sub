/**
 * Validate an individual coordinate.
 * @param {Array} coord - [lng, lat]
 * @returns {boolean} True if the coordinate is valid.
 */
function isValidLatLng(coord) {
  if (!Array.isArray(coord) || coord.length < 2) return false;
  const [lng, lat] = coord;
  return typeof lng === 'number' && typeof lat === 'number' && !isNaN(lng) && !isNaN(lat);
}

/**
 * Process a ring (an array of coordinates) to ensure it is valid and closed.
 * @param {Array} ring - Array of [lng, lat] coordinates.
 * @returns {Array|null} Cleaned ring if valid, or null if invalid.
 */
function processRing(ring) {
  if (!Array.isArray(ring)) {
    console.error("Ring is not an array:", ring);
    return null;
  }

  // Validate every coordinate in the ring.
  for (let i = 0; i < ring.length; i++) {
    if (!isValidLatLng(ring[i])) {
      console.error(`Invalid coordinate at index ${i}: ${ring[i]}`);
      return null;
    }
  }

  // Ensure the ring has at least 4 points.
  if (ring.length < 4) {
    console.warn("Ring has less than 4 points:", ring);
    return null;
  }

  // Check if the ring is closed; if not, close it.
  const first = ring[0];
  const last = ring[ring.length - 1];
  if (first[0] !== last[0] || first[1] !== last[1]) {
    ring.push([...first]); // Append a copy of the first coordinate.
  }

  return ring;
}

/**
 * Process a polygon (an array of rings).
 * @param {Array} polygon - Array of rings.
 * @returns {Array|null} Processed polygon (array of valid rings) or null if no valid rings.
 */
function processPolygon(polygon) {
  if (!Array.isArray(polygon)) {
    console.error("Polygon is not an array:", polygon);
    return null;
  }

  const processedRings = polygon
    .map(ring => processRing(ring))
    .filter(ring => ring !== null);
  
  if (processedRings.length === 0) {
    return null;
  }
  return processedRings;
}

/**
 * Process and validate the GeoJSON data for FMAs.
 * @param {Object} geoJsonData - A GeoJSON object.
 * @returns {Array} An array of valid features.
 */
function processGeoJSON(geoJsonData) {
  if (!geoJsonData || !geoJsonData.features) {
    console.error("Invalid GeoJSON data:", geoJsonData);
    return [];
  }

  return geoJsonData.features.map(feature => {
    const geometry = feature.geometry;
    if (!geometry) {
      console.error("Missing geometry in feature:", feature);
      return null;
    }
    // Process MultiPolygon geometries.
    if (geometry.type === "MultiPolygon") {
      const processedCoordinates = geometry.coordinates
        .map(polygon => processPolygon(polygon))
        .filter(polygon => polygon !== null);

      if (processedCoordinates.length === 0) {
        console.warn("No valid polygons found in feature:", feature);
        return null;
      }

      return {
        ...feature,
        geometry: {
          ...geometry,
          coordinates: processedCoordinates,
        },
      };
    }
    // Optionally, handle Polygon type.
    else if (geometry.type === "Polygon") {
      const processedCoordinates = processPolygon(geometry.coordinates);
      if (!processedCoordinates) {
        console.warn("Invalid polygon in feature:", feature);
        return null;
      }
      return {
        ...feature,
        geometry: {
          ...geometry,
          coordinates: processedCoordinates,
        },
      };
    }
    // Unsupported geometry types.
    else {
      console.warn(`Unsupported geometry type: ${geometry.type}`);
      return null;
    }
  }).filter(feature => feature !== null);
}

/**
 * Load GeoJSON files asynchronously and process them.
 * @param {Array} fileUrls - An array of file URLs.
 * @returns {Array} A flattened array of processed features.
 */
async function loadGeoJSONFiles(fileUrls) {
  const geoJsonPromises = fileUrls.map(async url => {
    const response = await fetch(url);
    const geoJsonData = await response.json();
    return processGeoJSON(geoJsonData);
  });

  const geoJsonResults = await Promise.all(geoJsonPromises);
  return geoJsonResults.flat(); // Flatten the results into a single array.
}

/**
 * Load FMA GeoJSON files and ensure polygons are closed and valid.
 * @returns {Array} An array of processed FMA features.
 */
export const loadFmaGeoJSONFiles = async () => {
  const fmaFiles = [
    "/FMA_1.geojson",
    "/FMA_2.geojson",
    "/FMA_3.geojson",
    "/FMA_4.geojson",
    "/FMA_5.geojson",
    "/FMA_6.geojson",
    "/FMA_7.geojson",
    "/FMA_8.geojson",
    "/FMA_9.geojson",
    "/FMA_10.geojson",
    "/FMA_11.geojson",
    "/FMA_12.geojson",
  ];

  try {
    const data = await loadGeoJSONFiles(fmaFiles);
    console.log('Processed GeoJSON data:', data);
    return data;
  } catch (error) {
    console.error('Error loading or processing GeoJSON files:', error);
    return [];
  }
};
