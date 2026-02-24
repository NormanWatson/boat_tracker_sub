import React from 'react';

const FmaRegionDropdown = ({ fmaGeoJSONs, onSelectFma }) => {
  if (!fmaGeoJSONs || !Array.isArray(fmaGeoJSONs)) {
    return null; // or a loading indicator if preferred
  }

  return (
    <div
      className="absolute top-28 right-6 bg-red-800 p-4 shadow-xl rounded-lg z-[9999]"
      style={{ width: '220px' }}
    >
      <label className="text-white block mb-2 text-sm font-bold">
        Select FMA Region:
      </label>
      <select
        className="w-full p-1 rounded bg-white text-black"
        onChange={(e) => {
          const selectedValue = e.target.value;
          if (selectedValue === '') {
            onSelectFma(null); // clear the selection
          } else {
            onSelectFma(Number(selectedValue)); // pass the index as a number
          }
        }}
      >
        <option value="">None</option>
        {fmaGeoJSONs.map((fma, index) => (
          <option key={index} value={index}>
            {fma?.features?.[0]?.properties?.name || `FMA ${index + 1}`}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FmaRegionDropdown;
