import React from "react";
import VisionBoard from "../components/VisionBoard";

const About = () => {
  return (
    <div className="w-full overflow-hidden bg-white">
      {/* ================= HERO BANNER ================= */}
      <section
        className="relative py-15  flex items-center bg-cover bg-center"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(255,255,255,0.96) 0%,
              rgba(255,255,255,0.85) 45%,
              rgba(255,255,255,0.50) 100%
            ),
            url('/cali5.jpg')
          `,
        }}
      >
        <div className="relative z-10 max-w-7xl text-center mx-auto w-full px-8">
          <div className="max-w-5xl mt-25 mx-auto">
            <h1 className="text-4xl sm:text-5xl  font-extrabold text-blue-950 leading-tight">
              Precision You Can Trust,
              <span className="text-cyan-700"> Quality You Deserve.</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-700 max-w-5xl">
              Delivering reliable calibration and measurement solutions with
              accuracy, consistency and technical excellence. We help industries
              maintain quality, compliance and confidence.
            </p>

            <div className="mt-8 flex items-center gap-3 ">
              <span className="text-lg font-semibold text-slate-700 mx-auto">
                Accuracy | Reliability | Excellence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT COMPANY ================= */}
      <section className="py-16 ">
        <div className="max-w-7xl text-center sm:text-left mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* LEFT CONTENT */}
            <div>
              <span className="text-blue-950 uppercase tracking-[3px] text-xl font-bold">
                Who We Are
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-blue-950  leading-snug">
                Your Trusted Partner in
                <span className="text-cyan-700"> Calibration Excellence</span>
              </h2>

              <p className="mt-6 text-gray-600 leading-8 text-[15px]">
                We are committed to providing professional calibration services
                and reliable measurement solutions that help businesses maintain
                accuracy, quality and operational efficiency.
              </p>

              <p className="mt-4 text-gray-600 leading-8 text-[15px]">
                Our approach focuses on technical expertise, dependable service
                and customer satisfaction. We understand the importance of
                accurate measuring instruments in maintaining product quality,
                process control and industry standards.
              </p>

              <p className="mt-4 text-gray-600 leading-8 text-[15px]">
                From laboratory equipment to industrial measuring instruments,
                we aim to support our clients with solutions that build
                confidence in every measurement.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-3">
                {["Accuracy", "Quality", "Reliability"].map((item) => (
                  <div
                    key={item}
                    className="px-5 flex items-center flex-col justify-center  shadow py-2.5 bg-blue-100 text-blue-900 text-lg font-semibold rounded-md"
                  >
                    ✓ {item}
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative">
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-blue-100 rounded-full z-0"></div>

              <img
                src="/WhoWeAre.png"
                alt="Calibration equipment and instruments"
                className="relative z-10 w-full h-80 md:h-108 object-cover rounded-xl shadow-xl border border-gray-200"
              />

              <div className="absolute z-20 -bottom-5 left-5 md:-left-7 bg-blue-950 text-white p-5 md:p-7 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold">Precision</h3>
                <p className="text-lg mt-1 text-blue-100">
                  In Every Measurement
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VISION SECTION ================= */}
      <section className="py-16  bg-slate-100">
        <div className="max-w-7xl text-center sm:text-left mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* IMAGE */}
            <div className="relative">
              <img
                src="/vision.webp"
                alt="Modern calibration laboratory"
                className="w-full h-75 md:h-105 object-cover rounded-xl shadow-lg"
              />

              <div className="absolute inset-0 rounded-xl border-8 border-white/30"></div>
            </div>

            {/* CONTENT */}
            <div>
              <span className="text-blue-950 uppercase tracking-[3px] text-xl font-bold">
                Our Vision
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                Setting New Standards in
                <span className="text-cyan-700"> Measurement Accuracy</span>
              </h2>

              <p className="mt-6 text-gray-600 leading-8 text-lg">
                Our vision is to become a trusted name in the calibration and
                measurement industry by promoting accuracy, reliability and
                technical excellence.
              </p>

              <p className="mt-4 text-gray-600 leading-8 text-lg">
                We aspire to contribute to a quality-driven industrial
                environment where every measurement is dependable, every process
                is controlled and every customer has confidence in their
                results.
              </p>

              <div className="mt-7 border-l-4 border-blue-900 pl-5">
                <p className="text-lg font-semibold text-slate-700 italic">
                  "To build a future where precision becomes the standard, not
                  just an expectation."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION SECTION ================= */}
      <section className="py-16 ">
        <div className="max-w-7xl text-center sm:text-left mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* CONTENT */}
            <div className="order-2 lg:order-1">
              <span className="text-blue-950 uppercase tracking-[3px] text-xl font-bold">
                Our Mission
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                Delivering Accuracy Through
                <span className="text-cyan-700"> Commitment & Expertise</span>
              </h2>

              <p className="mt-6 text-gray-600 leading-8 text-lg">
                Our mission is to deliver dependable calibration services and
                measurement solutions that help organizations achieve consistent
                quality and operational excellence.
              </p>

              <p className="mt-4 text-gray-600 leading-8 text-lg">
                We are dedicated to maintaining professional service standards,
                using appropriate technical methods and continuously improving
                our capabilities to meet evolving customer requirements.
              </p>

              <ul className="mt-7 space-y-4">
                {[
                  "Providing reliable and accurate calibration services.",
                  "Supporting quality assurance and process control.",
                  "Maintaining transparency and customer satisfaction.",
                  "Continuously improving technical capabilities.",
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-left gap-3">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-blue-200 shadow text-blue-900 flex items-center justify-center text-lg font-bold">
                      ✓
                    </span>
                    <span className="text-gray-600 leading-7 text-base">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* IMAGE */}
            <div className="order-1 lg:order-2">
              <img
                src="/mission.jpg"
                alt="Calibration professional working with precision instruments"
                className="w-full h-75 md:h-105 object-cover rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
      {/* <VisionBoard /> */}
    </div>
  );
};

export default About;
