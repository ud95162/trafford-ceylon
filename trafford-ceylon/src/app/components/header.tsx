"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Mail, Instagram, Phone } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm transition-all duration-300 ease-in-out">
      {/* Top Yellow Bar */}
      <div className={`bg-[#E2CB29] text-white flex items-center justify-center px-6 text-sm leading-none relative transition-all duration-300 ease-in-out ${
        isScrolled ? "h-8" : "h-10"
      }`}>
        <span className="font-medium flex items-center h-full font-serif">
          AWAKEN YOUR SENSES
        </span>
        <div className="flex items-center gap-3 h-full absolute right-6">
          <Mail size={isScrolled ? 16 : 18} className="text-white transition-all duration-300" />
          <Instagram size={isScrolled ? 16 : 18} className="text-white transition-all duration-300" />
          <Phone size={isScrolled ? 16 : 18} className="text-white transition-all duration-300" />
        </div>
      </div>
      
      {/* Desktop View - Green Bar */}
      <div className={`bg-[#3A6802] px-6 hidden lg:grid grid-cols-3 items-center font-serif transition-all duration-300 ease-in-out ${
        isScrolled ? "py-2" : "py-4"
      }`}>
        {/* Left Navigation */}
        <nav className="flex gap-6 text-white text-m items-center justify-start">
          {["Home", "Our Teas", "Wholesale", "About Us", "Contact Us"].map(
            (item, i) => (
              <a
                key={i}
                href="#"
                className={`hover:underline transition-all duration-300 ${
                  item === "Home" ? "text-[#E2CB29] underline" : ""
                } ${isScrolled ? "text-sm" : ""}`}
              >
                {item}
              </a>
            )
          )}
        </nav>

        {/* Logo */}
        <div className="flex justify-center">
          <Image
            src="/logo.png"
            alt="TRAFFORD CEYLON"
            width={isScrolled ? 100 : 130}
            height={isScrolled ? 30 : 40}
            className="transition-all duration-300 ease-in-out"
          />
        </div>

        {/* Search Bar */}
        <div className="flex justify-end">
          <div className={`flex items-center bg-white px-4 rounded-full shadow-sm transition-all duration-300 ease-in-out ${
            isScrolled ? "py-1.5 w-72" : "py-2 w-80"
          }`}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`text-gray-500 transition-all duration-300 ${
                isScrolled ? "h-4 w-4" : "h-5 w-5"
              }`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 3.5a7.5 7.5 0 0013.15 13.15z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className={`ml-2 outline-none w-full text-gray-600 transition-all duration-300 ${
                isScrolled ? "text-xs" : "text-sm"
              }`}
            />
            <select className={`ml-2 text-gray-700 bg-transparent outline-none transition-all duration-300 ${
              isScrolled ? "text-xs" : "text-sm"
            }`}>
              <option>All</option>
              <option>Tea</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet View */}
      <div className={`bg-[#3A6802] px-6 lg:hidden transition-all duration-300 ease-in-out ${
        isScrolled ? "py-2" : "py-4"
      }`}>
        {/* Mobile Header Bar */}
        <div className="flex justify-between items-center">
          {/* Hamburger Menu */}
          <button
            onClick={toggleMenu}
            className="text-white p-2 hover:bg-[#2d5002] rounded-md transition-colors"
          >
            {isMenuOpen ? (
              <X size={isScrolled ? 20 : 24} className="transition-all duration-300" />
            ) : (
              <Menu size={isScrolled ? 20 : 24} className="transition-all duration-300" />
            )}
          </button>

          {/* Logo */}
          <div className="flex justify-center">
            <Image
              src="/logo.png"
              alt="TRAFFORD CEYLON"
              width={isScrolled ? 70 : 90}
              height={isScrolled ? 22 : 28}
              className="transition-all duration-300 ease-in-out"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mt-4 border-t border-[#2d5002] pt-4">
            {/* Navigation Links */}
            <nav className="flex flex-col gap-4 text-white">
              {["Home", "Our Teas", "Wholesale", "About Us", "Contact Us"].map(
                (item, i) => (
                  <a
                    key={i}
                    href="#"
                    className={`hover:underline py-2 border-b border-[#2d5002] last:border-b-0 transition-all duration-300 ${
                      item === "Home" ? "text-[#E2CB29] underline" : ""
                    } ${isScrolled ? "text-sm" : ""}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </a>
                )
              )}
            </nav>

            {/* Search Bar */}
            <div className="mt-4 pt-4 border-t border-[#2d5002]">
              <div className={`flex items-center bg-white px-4 rounded-full shadow-sm transition-all duration-300 ease-in-out ${
                isScrolled ? "py-1.5" : "py-2"
              }`}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`text-gray-500 transition-all duration-300 ${
                    isScrolled ? "h-4 w-4" : "h-5 w-5"
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 3.5a7.5 7.5 0 0013.15 13.15z"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Search..."
                  className={`ml-2 outline-none w-full text-gray-600 transition-all duration-300 ${
                    isScrolled ? "text-xs" : "text-sm"
                  }`}
                />
                <select className={`ml-2 text-gray-700 bg-transparent outline-none transition-all duration-300 ${
                  isScrolled ? "text-xs" : "text-sm"
                }`}>
                  <option>All</option>
                  <option>Tea</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}