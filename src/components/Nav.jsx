import React, { useState, useEffect } from "react";  
import { Link } from "react-router-dom";
import FMA from "./FMA"; 
import { FaShip } from "react-icons/fa";
import { BsMap } from "react-icons/bs";
import { AiOutlineInfoCircle } from "react-icons/ai";
import { BiTime } from "react-icons/bi";

function Nav() {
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
    <nav className="relative bg-white border-gray-200 dark:bg-red-900">
      <div className="flex items-center justify-between w-full px-6 py-2">
        
        {/* Logo (Left Side) */}
        <Link to="/" className="flex items-center space-x-3">
          <FaShip className="h-8 w-8 text-white" />
          <span className="text-2xl font-semibold dark:text-white">Logo</span>
        </Link>

        {/* Navbar Items (Center) */}
        <ul className="flex items-center space-x-6">
          <li>
            <Link to="/" className="flex items-center rounded-md px-4 py-2 text-xl font-medium text-white hover:bg-red-700">
              <FaShip className="mr-2" />
              Boat Map
            </Link>
          </li>
          <li>
            <FMA /> {/* FMA Dropdown */}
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

        {/* Time Display (Right Side) */}
        <div className="flex flex-col items-end text-white">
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
