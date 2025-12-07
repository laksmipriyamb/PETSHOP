import React, { useState } from "react";
import { FaBars, FaHeart, FaRegUserCircle } from "react-icons/fa";
import { IoBagHandle } from "react-icons/io5";
import { Link } from "react-router-dom";

function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openCat, setOpenCat] = useState(false); // Mobile category toggle

  return (
    <div className="flex justify-between items-center fixed top-0 left-0 right-0 w-full  z-50 px-4 py-3">
      {/* Logo */}
      <div>
        <img width="70" src="/logo.png" alt="logo" className="opacity-80" />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-6 font-semibold text-base md:bg-gray-500/30 py-1 px-4 rounded-full">
        <li className="hover:text-gray-200 text-gray-500">
          <Link to="/">HOME</Link>
        </li>

        {/* Desktop Hover Dropdown */}
        <li className="relative group cursor-pointer text-gray-500 hover:text-gray-200">
          CATEGORIES
          <div className="absolute left-0 mt-2 w-40 bg-white/30 backdrop-blur-md shadow-lg rounded-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
            <ul className="py-2">
              {["Dogs", "Cats", "Birds", "Fishes", "Rabbits", "Hamsters"].map(
                (item, i) => (
                  <li
                    key={i}
                    className="px-3 py-1 hover:bg-gray-900 rounded cursor-pointer"
                  >
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        </li>

        <li className="hover:text-gray-200  text-gray-500">
          <Link to="/">ABOUT</Link>
        </li>
        <li className="hover:text-gray-200  text-gray-500">
          <Link to="/">CONTACT US</Link>
        </li>
      </ul>

      {/* Desktop Icons */}
      <div className="hidden md:flex items-center space-x-4 text-xl text-gray-700">
        <FaHeart className="hover:text-gray-200 cursor-pointer hover:text-3xl" />
        <IoBagHandle className="hover:text-gray-200 cursor-pointer hover:text-3xl" />
        <FaRegUserCircle className="hover:text-gray-200 cursor-pointer hover:text-3xl" />
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl text-gray-300"
        onClick={() => setOpenMenu(!openMenu)}
      >
        <FaBars />
      </button>

      {/* Mobile Menu */}
      {openMenu && (
        <div className="absolute top-16 left-0 w-full bg-white/80 backdrop-blur-md shadow-md py-4 md:hidden">
          <ul className="flex flex-col items-center gap-4 font-semibold text-lg">
            <li>
              <Link to="/">HOME</Link>
            </li>

            {/* MOBILE DROPDOWN (Click to open/close) */}
            <li className="w-full text-center">
              <button
                onClick={() => setOpenCat(!openCat)}
                className="w-full py-1"
              >
                CATEGORIES ▼
              </button>

              {/* Show only if toggled */}
              {openCat && (
                <ul className="mt-2 space-y-1 text-base ">
                  {[
                    "Dogs",
                    "Cats",
                    "Birds",
                    "Fishes",
                    "Rabbits",
                    "Hamsters",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="hover:text-gray-900 cursor-pointer"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </li>

            <li>
              <Link to="/">ABOUT</Link>
            </li>

            <li>
              <Link to="/">CONTACT US</Link>
            </li>

            <div className="flex space-x-6 text-xl my-3">
              <FaHeart />
              <IoBagHandle />
              <FaRegUserCircle />
            </div>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Header;
