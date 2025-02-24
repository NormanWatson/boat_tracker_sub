import React, { useState, useEffect } from "react";  // Added useEffect for updating time
import { Link } from "react-router-dom";
import FMA from "./FMA";
// Import icons
import { FaShip } from "react-icons/fa";
import { BsMap } from "react-icons/bs";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { BiTime } from "react-icons/bi";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString()); // Added state for time
  const [date, setDate] = useState(new Date().toLocaleDateString()); // Added state for date

  // Update time and date every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      setDate(new Date().toLocaleDateString()); // Update date as well
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="relative bg-white border-gray-200 dark:bg-red-900">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-7">
        <div className="flex items-center justify-between w-full md:w-auto">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3">
            <FaShip className="h-8 w-8 text-white" />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              Logo
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-default"
            aria-expanded={isOpen}
          >
            <span className="sr-only">Open main menu</span>
            <svg
              className="w-5 h-5"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 17 14"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

        {/* Navbar Links */}
        <div className={`${isOpen ? "block" : "hidden"} w-full md:flex md:items-center md:w-auto`}>
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg md:flex-row md:space-x-8 md:mt-0 md:border-0 dark:border-gray-700">
            <li>
              <Link to="/" className="flex items-center rounded-md px-4 py-2 text-xl font-medium text-white hover:bg-red-700">
                <FaShip className="mr-2" />
                Boat Map
              </Link>
            </li>
            <li>
              <FMA />
            </li>
            <li>
              <Link to="/map-options" className="flex items-center rounded-md px-4 py-2 text-xl font-medium text-white hover:bg-red-700">
                <BsMap className="mr-2" />
                Map Option
              </Link>
            </li>
            <li>
              <Link to="/about" className="flex items-center rounded-md px-4 py-2 text-xl font-medium text-white hover:bg-red-700">
                <AiOutlineInfoCircle className="mr-2" />
                About
              </Link>
            </li>
          </ul>
        </div>

        {/* Time Display */}
        <div className="hidden md:flex flex-col items-end text-white">
          <div className="text-xl font-semibold flex items-center">
            <BiTime className="mr-2" />
            {time}
          </div>
          <div className="text-sm">{date}</div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
