import React from "react";

const VisionBoard = () => {
  const directors = [
    {
      name: "Rajendra Chaudhary",
      role: "MANAGING DIRECTOR",
      image: "/images/director1.jpg",
    },
    {
      name: "Jaynarayan Beniwal",
      role: "DIRECTOR",
      image: "/images/director2.jpg",
    },
  ];

  return (
    <section className="w-full bg-blue-950 py-16  overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* SECTION HEADER */}
        <div className="text-center">
          <span className="inline-flex items-center gap-3 text-cyan-400 font-bold text-lg  tracking-[3px] uppercase">
            <span className="w-8 h-1 bg-cyan-600"></span>
            Precision • Integrity • Excellence
            <span className="w-8 h-1 bg-cyan-600"></span>
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-6">
            Our Leadership
          </h2>

          <p className="text-gray-200 text-lg mt-5 max-w-5xl mx-auto leading-8">
            Guided by experience and driven by technical excellence, our
            leadership is committed to strengthening calibration standards,
            advancing measurement reliability and delivering quality-focused
            solutions that build lasting customer trust.
          </p>
        </div>

        {/* DIRECTOR PROFILES */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-12 md:gap-16 mt-16 md:mt-20">
          {directors.map((director, index) => (
            <div
              key={index}
              className="group relative w-70  flex flex-col items-center"
            >
              {/* PROFILE IMAGE */}
              <div className="relative w-57.5 h-57.5  rounded-full border-[5px] border-slate-700 overflow-hidden bg-gray-100 transition-all duration-500 group-hover:border-cyan-500 group-hover:shadow-xl">
                <img
                  src={director.image}
                  alt={director.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* NAME PLATE */}
              <div
                className="relative z-10 -mt-10 w-full min-h-20 bg-cyan-500 flex flex-col justify-center items-center text-center px-5 py-5 shadow-lg transition-all duration-300 group-hover:bg-blue-600"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 94% 100%, 0 100%)",
                }}
              >
                <h3 className="text-lg md:text-xl font-bold text-slate-900">
                  {director.name}
                </h3>

                <span className="text-white text-xs md:text-sm font-semibold tracking-[1.5px] mt-2">
                  {director.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VisionBoard;
