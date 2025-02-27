import React, { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

function FmaDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValues, setSelectedValues] = useState([]);
  const [confirmedValues, setConfirmedValues] = useState([]);
  const [fromDate, setFromDate] = useState(""); // Store the "From" date
  const [toDate, setToDate] = useState(""); // Store the "To" date

  const options = [
    "FMA 1", "FMA 2", "FMA 3", "FMA 4", "FMA 5",
    "FMA 6", "FMA 7", "FMA 8", "FMA 9", "FMA 10"
  ];

  const handleSelection = (value) => {
    setSelectedValues((prevSelected) =>
      prevSelected.includes(value)
        ? prevSelected.filter((item) => item !== value)
        : [...prevSelected, value]
    );
  };

  const handleSelectAll = () => {
    setSelectedValues(options);
  };

  // Updated: Now resets both selected FMAs and dates
  const handleDeselectAll = () => {
    setSelectedValues([]); // Clear FMA selections
    setFromDate(""); // Reset "From" date
    setToDate(""); // Reset "To" date
  };

  const handleConfirm = () => {
    setConfirmedValues(selectedValues);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setSelectedValues([]);
    setFromDate(""); // Reset "From" date when canceling
    setToDate(""); // Reset "To" date when canceling
    setIsOpen(false);
  };

  return (
    <div className="w-full">
      {/* Button to open dropdown */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center px-4 py-2 pl-4 text-xl font-medium text-gray-800 rounded-md hover:bg-red-500 hover:text-white"
      >
        <FaMapMarkerAlt className="mr-3 text-xl" />
        FMA
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="bg-white shadow-lg rounded-md mt-2 w-full border border-gray-300 p-3">
          {/* Select All */}
          <div className="flex items-center gap-2 border-b pb-2 mb-2">
            <input
              type="checkbox"
              id="selectAll"
              checked={selectedValues.length === options.length}
              onChange={handleSelectAll}
              className="w-4 h-4"
            />
            <label htmlFor="selectAll" className="cursor-pointer font-bold text-red-700">
              Select All
            </label>
          </div>

          {/* Deselect All */}
          <button
            onClick={handleDeselectAll}
            disabled={selectedValues.length === 0 && fromDate === "" && toDate === ""}
            className={`block w-full text-center text-gray-600 ${
              selectedValues.length > 0 || fromDate || toDate ? "hover:underline" : "opacity-50 cursor-not-allowed"
            }`}x
          >
            Deselect All
          </button>

          {/* Options List */}
          <div className="max-h-48 overflow-y-auto py-2 flex flex-col items-center">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => handleSelection(option)}
                className={`block w-40 text-center text-white font-bold px-4 py-2 rounded-md mb-1 ${
                  selectedValues.includes(option) ? "bg-red-900" : "bg-red-700"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {/* Date Selection - Moved Below FMA Options */}
          <div className="flex flex-col gap-2 mt-3 mb-3">
            <label className="text-white font-semibold mt-2 bg-red-700 px-3 py-1 rounded-md" >Select Date Range:</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="border-none p-2 rounded-md"
            />
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="border-none p-2 rounded-md"
            />
          </div>

          {/* Cancel and Confirm Buttons */}
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleCancel}
              className="w-1/2 px-3 py-2 bg-gray-400 text-white rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              disabled={selectedValues.length === 0 || fromDate === "" || toDate === ""}
              className={`w-1/2 px-3 py-2 rounded-md ${
                selectedValues.length > 0 && fromDate && toDate
                  ? "bg-red-600 text-white"
                  : "bg-red-400 text-white-700 cursor-not-allowed"
              }`}
            >
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default FmaDropdown;
