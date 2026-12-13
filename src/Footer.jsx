import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiChevronRight,
} from "react-icons/fi";

const Footer = () => {
  const services = [
    "Temperature Calibration",
    "Pressure Calibration",
    "Electrical Calibration",
    "Dimensional Calibration",
    "Humidity Calibration",
    "Mass & Weighing Calibration",
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/service" },

    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <footer className="bg-[#071B3A] text-white">
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          {/* COMPANY DETAILS */}
          <div>
            <Link to="/" className="inline-flex mb-5 bg-white rounded-sm">
              <img
                src="/logo.png"
                alt="Calibrix Calibration and Test Lab"
                className="w-36 sm:w-40 h-auto object-contain"
              />
            </Link>

            <p className="text-gray-300 text-lg leading-7">
              CALIBRIX Calibration and Test Lab Pvt. Ltd. is committed to
              supporting measurement accuracy and reliable calibration solutions
              for industrial, laboratory and commercial applications.
            </p>

            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: <FiFacebook />, link: "#" },
                { icon: <FiInstagram />, link: "#" },
                { icon: <FiLinkedin />, link: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  aria-label="Social media"
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-cyan-600 hover:-translate-y-1 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-7 relative inline-block">
              Quick Links
              <span className="absolute -bottom-3 left-0 w-10 h-1 bg-cyan-500 rounded-full"></span>
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="flex items-center gap-2 text-gray-300 text-lg hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    <FiChevronRight className="text-cyan-500" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* OUR SERVICES */}
          <div>
            <h3 className="text-lg font-bold mb-7 relative inline-block">
              Our Services
              <span className="absolute -bottom-3 left-0 w-10 h-1 bg-cyan-500 rounded-full"></span>
            </h3>

            <ul className="space-y-4">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    to="/service"
                    className="flex items-center gap-2 text-gray-300 text-lg hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                  >
                    <FiChevronRight className="text-cyan-500 shrink-0" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT DETAILS */}
          <div>
            <h3 className="text-lg font-bold mb-7 relative inline-block">
              Contact Information
              <span className="absolute -bottom-3 left-0 w-10 h-1 bg-cyan-500 rounded-full"></span>
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400">
                  <FiMapPin size={19} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg">
                    Our Location
                  </h4>
                  <p className="text-gray-300 text-lg leading-6 mt-1">
                    B-21, 2nd Floor, Sector-64, Noida - 201301, Uttar Pradesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400">
                  <FiPhone size={19} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg">
                    Phone Number
                  </h4>
                  <p className="text-gray-300 text-lg mt-1">+91-7567575858</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400">
                  <FiMail size={19} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg">
                    Email Address
                  </h4>
                  <p className="text-gray-300 text-lg mt-1 break-all">
                    calibrix.calibration@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-400">
                  <FiClock size={19} />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-lg">
                    Working Hours
                  </h4>
                  <p className="text-gray-300 text-lg mt-1">
                    Monday - Saturday
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <div className="text-gray-400 text-xs sm:text-lg">
            © {new Date().getFullYear()}{" "}
            <span className="text-cyan-400 font-bold">CALIBRIX</span>. All
            Rights Reserved.
            <p className="text-gray-400 text-xs text-left">
              Designed & Developed by{" "}
              <a
                href="https://pankajvashu.vercel.app/"
                target="_blank"
                className="text-cyan-500"
              >
                Zenith Webzone
              </a>
            </p>
          </div>

          <Link
            to="/contact"
            className="text-gray-400 text-xs sm:text-lg hover:text-cyan-400 transition"
          >
            Get In Touch <FiArrowRight className="inline ml-1" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
