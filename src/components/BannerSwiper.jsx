import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const BannerSwiper = () => {
  return (
    <section
      className="relative w-full py-15  flex items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(255,255,255,0.96) 0%,
            rgba(255,255,255,0.88) 40%,
            rgba(255,255,255,0.55) 70%,
            rgba(255,255,255,0.50) 100%
          ),
          url('/cali1.png')
        `,
      }}
    >
      <div className="max-w-7xl mx-auto mt-20 w-full px-8  ">
        <div className="">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl   font-extrabold text-blue-950 leading-[1.15] tracking-tight">
            Precision Calibration Services
            <span className="block text-cyan-700 mt-2">For Every Industry</span>
          </h1>

          {/* Sub Heading */}
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-blue-900 mt-6">
            Accuracy You Can Trust. Quality You Can Measure.
          </h2>

          {/* Description */}
          <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-7 mt-5 max-w-4xl">
            We provide reliable calibration solutions for industrial
            instruments, measuring equipment, and testing devices, helping
            businesses maintain measurement accuracy, operational efficiency,
            and quality standards.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-9">
            <Link
              to="/get-quote"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-blue-900 text-white font-semibold rounded-md hover:bg-cyan-700 hover:shadow-xl transition-all duration-300"
            >
              Get a Quote
              <FiArrowRight size={19} />
            </Link>

            <Link
              to="/service"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 border-2 border-blue-900 text-blue-900 font-semibold rounded-md hover:bg-blue-900 hover:text-white transition-all duration-300"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSwiper;
