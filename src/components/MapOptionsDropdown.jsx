import React, { useState } from "react";
import { FaEye } from "react-icons/fa";

function MapOptionsDropdown({ selectedOption, setSelectedOption }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState([]);

  const toggleOption = (option) => {
    if (selectedOptions.includes(option)) {
      // If already selected, deselect it.
      setSelectedOptions([]);
    } else {
      // Set the option as the only active selection.
      setSelectedOptions([option]);
    }
  };

  const handleCancel = () => {
    setSelectedOptions([]); // Clears current selection
    setIsOpen(false);
  };

  const handleConfirm = () => {
    setSelectedOption(selectedOptions); // Pass selection to parent
    setIsOpen(false);
  };

  const openDropdown = () => {
    // When opening, sync with parent prop to preserve selections
    setSelectedOptions(selectedOption || []); // fallback to empty if undefined
    setIsOpen(true);
  };

  return (
    <div className="w-full">
      {/* Button to toggle dropdown */}
      <button
        onClick={() => {
          if (!isOpen) {
            openDropdown();
          } else {
            setIsOpen(false);
          }
        }}
        className="w-full flex items-center px-4 py-2 pl-4 text-xl font-medium text-gray-800 rounded-md hover:bg-red-500 hover:text-white"
      >
        <FaEye className="mr-3 text-xl" />
        Map Options
      </button>

      {isOpen && (
        <div className="bg-white shadow-lg rounded-md mt-2 w-full border border-gray-300 p-3">
          {/* Options */}
          <div className="flex flex-col gap-2 mt-3 mb-3">
            <label className="text-white font-semibold bg-red-700 px-3 py-1 rounded-md">
              Select Map Layers:
            </label>

            <button
              onClick={() => toggleOption("boatCount")}
              className={`flex items-center cursor-pointer border p-2 rounded-md ${
                selectedOptions.includes("boatCount")
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              <span className="w-4 h-4 border rounded-full mr-2 flex justify-center items-center">
                {selectedOptions.includes("boatCount") && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </span>
              Boat Count
            </button>

            <button
              onClick={() => toggleOption("fmaRegion")}
              className={`flex items-center cursor-pointer border p-2 rounded-md ${
                selectedOptions.includes("fmaRegion")
                  ? "bg-red-500 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              <span className="w-4 h-4 border rounded-full mr-2 flex justify-center items-center">
                {selectedOptions.includes("fmaRegion") && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </span>
              Boat Density
            </button>
          </div>

          {/* Buttons */}
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleCancel}
              className="w-1/2 px-3 py-2 bg-gray-400 text-white rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="w-1/2 px-3 py-2 bg-red-600 text-white rounded-md"
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MapOptionsDropdown;
