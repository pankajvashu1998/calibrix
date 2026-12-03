import React, { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMenu, FiX, FiArrowRight } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navTabs = [
    { tab: "Home", path: "/" },
    { tab: "About", path: "/about" },
    { tab: "Services", path: "/service" },
    { tab: "Contact", path: "/contact" },
  ];

  const linkStyle = ({ isActive }) =>
    `block uppercase font-semibold text-sm tracking-wide transition-colors duration-300 ${
      isActive ? "text-cyan-600" : "text-blue-900 hover:text-cyan-600"
    }`;

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`w-full border-b border-b-gray-200 shadow-sm fixed top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-white" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-30">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center shrink-0"
          >
            <img
              src="/logo.png"
              alt="Company Logo"
              className="w-20 h-20 sm:w-25 sm:h-25 object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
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
              to="/contact"
              className="flex items-center gap-2 px-5 py-3 bg-blue-900 text-white text-sm font-semibold rounded-md hover:bg-cyan-700 transition-all duration-300 hover:shadow-lg"
            >
              Get Quote
              <FiArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-blue-900 text-3xl p-2 rounded-md hover:bg-gray-100 transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all p-4 rounded-md bg-white duration-300 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 pb-5" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-1 border-t border-gray-100 pt-4">
            {navTabs.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block px-4 py-3 mt-1 rounded-md text-sm font-semibold uppercase transition-colors ${
                      isActive
                        ? "bg-blue-800 text-white"
                        : "text-blue-900 bg-gray-100"
                    }`
                  }
                >
                  {item.tab}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-blue-900 text-white font-semibold text-sm rounded-md hover:bg-cyan-700 transition-colors"
          >
            Get Quote
            <FiArrowRight size={16} />
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
