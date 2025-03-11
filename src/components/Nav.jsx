import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import FMA from "./FMA";
import { FaShip } from "react-icons/fa";
import { BsMap } from "react-icons/bs";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { BiTime } from "react-icons/bi";
import { FiMenu } from "react-icons/fi";
import { IoClose } from "react-icons/io5"; // Close icon

function Nav() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [date, setDate] = useState(new Date().toLocaleDateString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
      setDate(new Date().toLocaleDateString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white border-gray-200 dark:bg-red-900">
      <div className="max-w-screen-xl flex items-center justify-between mx-auto p-7">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3">
          <FaShip className="h-8 w-8 text-white" />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            Logo
          </span>
        </Link>

        {/* Time Display 
        <div className="hidden md:flex flex-col items-end text-white">
          <div className="text-xl font-semibold flex items-center">
            <BiTime className="mr-2" />
            {time}
          </div>
          <div className="text-sm">{date}</div>
        </div>
        */}

        {/* Drawer Toggle Button */}
        <button
          onClick={() => setIsDrawerOpen(true)}
          className={`absolute top-5 right-6 p-2 bg-white rounded-lg shadow-md z-[10] transition-transform duration-300 ${
          isDrawerOpen ? "translate-x-[-100px]" : "translate-x-0"
          }` }
        >
          <FiMenu className="text-xl text-black" />
        </button>

      </div>


      {/* Backdrop (Click outside to close drawer) */}
      <div
        className={`fixed inset-0 z-[9998] bg-black bg-opacity-10 transition-opacity ${isDrawerOpen ? "opacity-50 visible" : "opacity-0 invisible"
          }`}
        onClick={() => setIsDrawerOpen(false)}
      ></div>

      {/* Right-Side Drawer */}
      <div
        className={`fixed top-0 right-0 w-64 h-full bg-white shadow-lg z-[9999] flex flex-col transition-transform duration-300 ${isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        {/* Drawer Header */}
        <div className="flex justify-between items-center p-6 pt-7 bg-red-800 border-none">
          <h2 className="text-xl font-bold text-white">Menu</h2>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="p-2 rounded-full hover:bg-gray-300"
          >
            <IoClose className="text-xl" />
          </button>
        </div>

        {/* Navigation Links Inside Drawer */}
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
          <li>
            <FMA />
          </li>
          <li>
            <Link
              to="/map-options"
              className="flex items-center rounded-md px-4 py-2 text-lg font-medium text-gray-800 hover:bg-red-500 hover:text-white"
            >
              <BsMap className="mr-2" />
              Map Option
            </Link>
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
