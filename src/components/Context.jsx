import React, { createContext, useState } from 'react';

export const MapOptionsContext = createContext();

export const MapOptionsProvider = ({ children }) => {
  const [mapOptions, setMapOptions] = useState({
    boatDensity: false,
    fmaRegion: false, 
  });

  return (
    <MapOptionsContext.Provider value={{ mapOptions, setMapOptions }}>
      {children}
    </MapOptionsContext.Provider>
  );
};
