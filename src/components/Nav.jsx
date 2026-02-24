import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FMA from "./FMA";
import supabase from "../supabaseAPI";
import MapOptionsDropdown from "./MapOptionsDropdown";
import { FaShip } from "react-icons/fa";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5";

function Nav({ setShipData, selectedOption, setSelectedOption }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [date, setDate] = useState(new Date().toLocaleDateString());
  const [dateRange, setDateRange] = useState({ start: "", end: "" });

  // Update the clock and date every second.
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      setDate(new Date().toLocaleDateString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // When a date is entered (dateRange has a start value), default to Boat Count.
  useEffect(() => {
    if (dateRange.start) {
      setSelectedOption(["boatCount"]);
    }
  }, [dateRange, setSelectedOption]);

  const fetchShipData = async (startDate, endDate) => {
    if (!startDate || !endDate) return;

    try {
      const { data, error } = await supabase
        .from("csv_data")
        .select("id, latitude, longitude, csv_metadata!inner(id, year, month, day)")
        .gte("csv_metadata.year", parseInt(startDate.split("-")[0]))
        .gte("csv_metadata.month", parseInt(startDate.split("-")[1]))
        .gte("csv_metadata.day", parseInt(startDate.split("-")[2]))
        .lte("csv_metadata.year", parseInt(endDate.split("-")[0]))
        .lte("csv_metadata.month", parseInt(endDate.split("-")[1]))
        .lte("csv_metadata.day", parseInt(endDate.split("-")[2]));

      if (error) throw error;

      console.log("Ship Data Fetched:", data);
      setShipData(data);
      // Alternatively, you could set the default here too:
      // setSelectedOption(["boatCount"]);
    } catch (error) {
      console.error("Error fetching ship data:", error.message);
    }
  };

  return (
    <nav className="relative bg-white border-gray-200 dark:bg-red-900 overflow-hidden">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-4">
        <Link to="/" className="flex items-center space-x-3">
          <FaShip className="h-8 w-8 text-white" />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Logo
          </span>
        </Link>

        <button
          onClick={() => setIsDrawerOpen(true)}
          className={`absolute top-5 right-6 p-1 bg-white rounded-lg shadow-md z-[10] transition-transform duration-300 ${
            isDrawerOpen ? "translate-x-[-100px]" : "translate-x-0"
          }`}
        >
          <FiMenu className="text-xl text-black" />
        </button>
      </div>

      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[9998] bg-black bg-opacity-10 transition-opacity ${
          isDrawerOpen ? "opacity-50 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsDrawerOpen(false)}
      ></div>

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 w-64 h-full bg-white shadow-lg z-[9999] flex flex-col transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 pt-1 bg-red-800 border-none">
          <h2 className="text-xl font-bold text-white pt-2">Menu</h2>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="p-1 mt-2 rounded-full hover:bg-gray-100"
          >
            <IoClose className="text-xl" />
          </button>
        </div>

        {/* Drawer Links */}
        <ul className="font-medium flex flex-col p-4 space-y-4">
          <li>
            <Link
              to="/"
              className="flex items-center rounded-md px-4 py-2 text-lg font-medium text-gray-800 hover:bg-red-500 hover:text-white"
            >
              <FaShip className="mr-2" />
              Boat Map
            </Link>
          </li>

          {/* FMA Component */}
          <li>
            <FMA
              setDateRange={setDateRange}
              fetchShipData={fetchShipData}
              disableSelection={true}
              allowDateOnly={true}
            />
          </li>

          {/* Map Options Dropdown */}
          <li>
            <MapOptionsDropdown
              selectedOption={selectedOption}
              setSelectedOption={setSelectedOption}
            />
          </li>

          <li>
            <Link
              to="/about"
              className="flex items-center rounded-md px-4 py-2 text-lg font-medium text-gray-800 hover:bg-red-500 hover:text-white"
            >
              <AiOutlineInfoCircle className="mr-2" />
              About
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Nav;
