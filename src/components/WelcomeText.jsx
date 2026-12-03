import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiTarget,
  FiAward,
  FiSettings,
} from "react-icons/fi";

const WelcomText = () => {
  const features = [
    "Reliable Calibration Solutions",
    "Focus on Measurement Accuracy",
    "Industrial Calibration Expertise",
    "Quality-Focused Approach",
  ];

  return (
    <section className="w-full py-16 sm:py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="">
         
          <div className="order-2 lg:order-1">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 mb-5">
              <span className="text-cyan-700 font-bold text-xl uppercase tracking-[3px]">
                About Our Company
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl  font-extrabold text-blue-950 leading-tight">
              Delivering Precision Through
              <span className="text-cyan-700"> Professional Calibration</span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg leading-8 mt-6">
              We are dedicated to providing reliable and accurate calibration
              solutions for industries, laboratories, and businesses. Our focus
              is to help organizations maintain measurement accuracy, improve
              operational efficiency, and support quality assurance.
            </p>

            <p className="text-gray-600 text-base leading-8 mt-4">
              With a commitment to precision, technical expertise, and customer
              satisfaction, we aim to deliver dependable calibration services
              that meet the specific requirements of every client.
            </p>

            {/* Bottom CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 my-10">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-blue-900 text-white font-semibold rounded-md hover:bg-cyan-700 transition-all duration-300 hover:shadow-lg"
              >
                Know More About Us
                <FiArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WelcomText;
