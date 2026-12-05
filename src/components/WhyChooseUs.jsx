import React from "react";
import { Link } from "react-router-dom";
import {
  FiTarget,
  FiShield,
  FiSettings,
  FiClock,
  FiFileText,
  FiUsers,
  FiCheckCircle,
  FiArrowRight,
  FiAward,
  FiActivity,
} from "react-icons/fi";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FiTarget />,
      title: "Precision & Accuracy",
      description:
        "We focus on accurate measurement results through suitable calibration procedures and reliable reference standards.",
    },
    {
      icon: <FiShield />,
      title: "Quality Assurance",
      description:
        "Our quality-focused approach helps businesses maintain measurement reliability and support their quality requirements.",
    },
    {
      icon: <FiSettings />,
      title: "Technical Expertise",
      description:
        "We focus on professional handling of industrial instruments and measuring equipment across different applications.",
    },
    {
      icon: <FiClock />,
      title: "Timely Service",
      description:
        "We understand the importance of minimizing downtime and aim to provide efficient calibration service within agreed timelines.",
    },
    {
      icon: <FiFileText />,
      title: "Detailed Documentation",
      description:
        "Relevant calibration reports and documentation are provided to support measurement records and quality management.",
    },
    {
      icon: <FiUsers />,
      title: "Customer-Focused Support",
      description:
        "We understand your requirements and work towards providing suitable calibration solutions for your business.",
    },
  ];

  const commitments = [
    "Reliable calibration procedures",
    "Suitable reference standards",
    "Professional instrument handling",
    "Clear calibration documentation",
  ];

  return (
    <main className="w-full bg-white">
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-blue-950 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-20 -top-32 sm:w-130 sm:h-130 h-80 w-80  border-40 border-white rounded-full"></div>
          <div className="absolute -left-20 -bottom-40 sm:w-130 sm:h-130 h-80 w-80 border-40  border-cyan-400 rounded-full"></div>
        </div>

        <div className="relative max-w-7xl text-center mx-auto px-5 sm:px-8  py-24 ">
          <div>
            <div className="flex items-center gap-3 mb-6 w-full">
              <span className="text-cyan-300 mx-auto text-xl font-bold tracking-[3px] uppercase">
                Why Choose Us
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl   font-extrabold text-white leading-tight">
              Your Trusted Partner in Precision Calibration
            </h1>

            <p className="text-gray-300 text-base sm:text-lg leading-8 mt-7 max-w-2xl mx-auto">
              We are committed to delivering reliable calibration solutions that
              support measurement accuracy, quality assurance, and operational
              confidence across industries.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 text-white px-7 py-4 rounded-md font-semibold transition-all duration-300"
              >
                Contact Us
                <FiArrowRight />
              </Link>

              <Link
                to="/service"
                className="inline-flex items-center gap-3 border border-white/40 text-white hover:bg-white hover:text-blue-950 px-7 py-4 rounded-md font-semibold transition-all duration-300"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-cyan-700 text-xl font-bold tracking-[2px] uppercase">
                  Why We Are Different
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 leading-tight">
                Calibration Solutions Built Around Your
                <span className="text-cyan-700"> Requirements</span>
              </h2>

              <p className="text-gray-600 leading-8 mt-6 text-lg">
                Choosing the right calibration partner is essential for
                maintaining measurement accuracy and ensuring reliable
                operational performance.
              </p>

              <p className="text-gray-600 leading-8 mt-4 text-lg">
                We focus on understanding your instrument requirements, applying
                appropriate calibration methods, and providing dependable
                service with clear documentation.
              </p>

              <div className="mt-8 space-y-4">
                {commitments.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FiCheckCircle
                      className="text-cyan-600 shrink-0"
                      size={21}
                    />
                    <span className="text-gray-700 font-medium text-lg">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-cyan-100 rounded-tr-[50px]"></div>

              <div className="relative overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="/cali3.jpg"
                  alt="Industrial calibration equipment"
                  className="w-full h-[350px] sm:h-[450px] object-cover"
                />
              </div>

              <div className="absolute -bottom-6 left-4 sm:left-8 bg-white shadow-xl rounded-xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-950 flex items-center justify-center">
                  <FiActivity className="text-white" size={25} />
                </div>

                <div>
                  <h3 className="text-blue-950 font-bold">
                    Measurement Excellence
                  </h3>
                  <p className="text-gray-500 text-xs mt-1">
                    Accuracy in Every Measurement
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-10 -right-5 w-24 h-24 border-[10px] border-cyan-100 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-16 sm:py-20  bg-[#e9edf0]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 ">
          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex justify-center items-center gap-3 mb-5">
              <span className="text-cyan-700 font-bold text-xl tracking-[2px] uppercase">
                Our Strengths
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl  font-extrabold text-blue-950">
              Why Businesses Choose Us
            </h2>

            <p className="text-gray-600 leading-7 mt-5 text-lg">
              We focus on the essential elements that make calibration services
              reliable, efficient, and customer-oriented.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-300 rounded-xl p-7 sm:p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center text-2xl group-hover:bg-blue-900 group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-950 mt-6">
                  {feature.title}
                </h3>

                <p className="text-gray-600 leading-7 text-sm sm:text-base mt-4">
                  {feature.description}
                </p>

                <div className="w-12 h-0.75 bg-cyan-600 mt-6 group-hover:w-20 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default WhyChooseUs;
