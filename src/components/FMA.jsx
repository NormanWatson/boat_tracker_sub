import React, { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

function BoatDensityDropdown({ setDateRange, fetchShipData }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(""); // Single date

  const handleConfirm = () => {
    if (selectedDate) {
      console.log("Confirmed Date:", selectedDate);

      // Pass selected date to parent
      setDateRange({ start: selectedDate, end: selectedDate });

      // Fetch data
      fetchShipData(selectedDate, selectedDate);

      // Close dropdown
      setIsOpen(false);
    }
  };

  const handleCancel = () => {
    setSelectedDate(""); // Reset date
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
        Boat Density
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="bg-white shadow-lg rounded-md mt-2 w-full border border-gray-300 p-3">
          {/* Date Selection */}
          <div className="flex flex-col gap-2 mt-3 mb-3">
            <label className="text-white font-semibold bg-red-700 px-3 py-1 rounded-md">Select Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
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
              disabled={selectedDate === ""}
              className={`w-1/2 px-3 py-2 rounded-md ${
                selectedDate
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

export default BoatDensityDropdown;
