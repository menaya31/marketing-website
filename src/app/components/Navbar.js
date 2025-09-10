"use client";

import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react"; // Added ChevronDown for dropdown arrow

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // mobile toggle
  const [isServicesOpen, setIsServicesOpen] = useState(false); // desktop dropdown
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false); // mobile dropdown

  const links = ["Home", "Services", "Gallery", "About Us", "Contact"];
  const serviceItems = ["Vehicle Painting", "Vehicle Repairing", "Auto Tinkering", "Plastic Welding", "Undercoating"];

  return (
    <nav className="bg-white shadow-md fixed w-full z-10">
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        {/* Left Side: Logo */}
        <div className="flex items-center space-x-4">
          <img
            src="/images/PaintMasterLogo.png"
            alt="Company Logo"
            className="h-12 w-auto md:h-20"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-10">
          {links.map((link) =>
            link === "Services" ? (
              <div
                key={link}
                className="relative group"
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <button className="flex items-center text-black text-lg font-medium hover:text-blue-600 transition">
                  {link} <ChevronDown size={18} className="ml-1" />
                </button>

                {/* Dropdown for Services */}
                {isServicesOpen && (
                  <div className="absolute left-0 mt-2 w-48 bg-white shadow-lg rounded-md py-2">
                    {serviceItems.map((item) => (
                      <a
                        key={item}
                        href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "")}`}
                className="text-black text-lg font-medium hover:text-blue-600 transition"
              >
                {link}
              </a>
            )
          )}
        </div>

        {/* Mobile Hamburger Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-black">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col items-center space-y-4 py-4">
            {links.map((link) =>
              link === "Services" ? (
                <div key={link} className="w-full flex flex-col items-center">
                  <button
                    onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                    className="flex items-center text-black text-lg font-medium hover:text-blue-600 transition"
                  >
                    {link} <ChevronDown size={18} className="ml-1" />
                  </button>

                  {/* Mobile Dropdown for Services */}
                  {isMobileServicesOpen && (
                    <div className="flex flex-col items-center mt-2 space-y-2">
                      {serviceItems.map((item) => (
                        <a
                          key={item}
                          href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
                          className="text-gray-700 hover:text-blue-600"
                          onClick={() => setIsOpen(false)} // close menu
                        >
                          {item}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link}
                  href={`#${link.toLowerCase().replace(" ", "")}`}
                  className="text-black text-lg font-medium hover:text-blue-600 transition"
                  onClick={() => setIsOpen(false)}
                >
                  {link}
                </a>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
