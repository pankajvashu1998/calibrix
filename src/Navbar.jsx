import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiArrowRight, FiMail, FiPhone } from "react-icons/fi";
import { IoLocation } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navTabs = [
    { tab: "Home", path: "/" },
    { tab: "About", path: "/about" },
    { tab: "Services", path: "/service" },
    { tab: "Contact", path: "/contact" },
  ];

  const linkStyle = ({ isActive }) =>
    `block  font-semibold text-lg  tracking-wide transition-colors duration-300 ${
      isActive ? "text-cyan-600" : "text-blue-900 hover:text-cyan-600"
    }`;

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`w-full fixed top-0 left-0 z-50 border-b border-gray-200 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white/45 shadow-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MAIN NAVBAR */}
        <div className="flex items-center justify-between h-20 sm:h-24 lg:h-28 gap-4">
          <div className="flex items-center justify-center gap-3">
            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center shrink-0"
            >
              <img
                src="/logo.png"
                alt="Calibrix Logo"
                className=" w-20 h-20 lg:w-30 lg:h-30 object-contain"
              />
            </Link>

            {/* LOGO */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex items-center justify-center flex-col shrink-0"
            >
              <img
                src="/nabl(2).png"
                alt="/nabl(2).png"
                className=" w-15 h-15 lg:w-22.5 lg:h-22.5 object-contain"
              />
            </Link>
          </div>

          {/* CONTACT MARQUEE - LARGE SCREENS */}
          {/* <section className="hidden xl:block flex-1 min-w-0 mx-6 overflow-hidden text-blue-950">
            <marquee behavior="scroll" direction="left" scrollamount="5">
              <div className="flex items-center gap-6 text-lg font-medium whitespace-nowrap">
                <a
                  href="mailto:calibrix.calibration@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-cyan-700"
                >
                  <FiMail size={17} className="text-cyan-700" />
                  calibrix.calibration@gmail.com
                </a>

                <span className="text-cyan-700">|</span>

                <a
                  href="tel:+917567575858"
                  className="inline-flex items-center gap-2 hover:text-cyan-700"
                >
                  <FiPhone size={17} className="text-cyan-700" />
                  +91-7567575858
                </a>

                <span className="text-cyan-700">|</span>

                <span className="inline-flex items-center gap-2">
                  <IoLocation size={18} className="text-cyan-700" />
                  B-21, 2nd Floor, Sector-64, Noida - 201301 (Uttar Pradesh)
                </span>
              </div>
            </marquee>
          </section> */}

          {/* DESKTOP NAVIGATION */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7 xl:gap-8">
            <ul className="flex items-center gap-5 lg:gap-7 xl:gap-8">
              {navTabs.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={linkStyle}
                  >
                    {item.tab}
                  </NavLink>
                </li>
              ))}
            </ul>

            <Link
              to="/get-quote"
              className="flex items-center gap-2 px-4 lg:px-5 py-3 bg-blue-900 text-white text-xs lg:text-lg font-semibold rounded-md hover:bg-cyan-700 transition-all duration-300 hover:shadow-lg whitespace-nowrap"
            >
              Get Quote
              <FiArrowRight size={16} />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center justify-center text-blue-900 text-3xl p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* MOBILE / TABLET DROPDOWN */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isOpen ? "max-h-150 opacity-100 pb-5" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white rounded-lg border-t border-gray-100 pt-3">
            {/* NAV LINKS */}
            <ul className="flex flex-col gap-1">
              {navTabs.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-md text-lg font-semibold uppercase transition-colors ${
                        isActive
                          ? "bg-blue-900 text-white"
                          : "text-blue-900 bg-gray-50 hover:bg-gray-100"
                      }`
                    }
                  >
                    {item.tab}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* GET QUOTE BUTTON */}
            <Link
              to="/get-quote"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-blue-900 text-white font-semibold text-lg rounded-md hover:bg-cyan-700 transition-colors"
            >
              Get Quote
              <FiArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
