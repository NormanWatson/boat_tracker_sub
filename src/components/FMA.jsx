import React, { useState } from "react";

function FmaDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      {/* Button to open dropdown */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 text-xl font-medium text-white hover:bg-red-700 rounded-md"
>
        FMA 
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div 
          className="absolute bg-white shadow-lg rounded-md mt-2 w-40 border border-gray-300"
          style={{ zIndex: 1000 }}  // ⬅ Ensures it's above the map
        >
          <ul>
            <li className="p-2 hover:bg-gray-200 cursor-pointer">Select All</li>
            <li className="p-2 hover:bg-gray-200 cursor-pointer">FMA 1</li>
            <li className="p-2 hover:bg-gray-200 cursor-pointer">FMA 2</li>
            <li className="p-2 hover:bg-gray-200 cursor-pointer">Confirm</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default FmaDropdown;
