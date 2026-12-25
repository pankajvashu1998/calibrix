import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const clients = [
  "1.jpeg",
  "2.jpeg",
  "3.jpeg",
  "4.jpeg",
  "5.jpeg",
  "6.jpeg",
  "7.jpeg",
];

export default function OurClients() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl  font-extrabold text-slate-900 mb-5">
            Our <span className="text-cyan-600">Clients</span>
          </h2>

          <p className="text-slate-500 text-lg max-w-2xl mx-auto leading-7">
            We are proud to work with these amazing organizations and build
            strong, long-lasting relationships.
          </p>

          <div className="w-20 h-1 bg-cyan-500 rounded-full mx-auto mt-6"></div>
        </div>

        {/* Client Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={2}
          loop={true}
          speed={900}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            480: {
              slidesPerView: 2,
              spaceBetween: 18,
            },
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="clients-swiper !pb-16 !px-2 !pt-3"
        >
          {clients.map((image, index) => (
            <SwiperSlide key={image}>
              <div className="group relative bg-white rounded-2xl border border-slate-100 p-5 sm:p-7 h-40 sm:h-48 flex items-center justify-center shadow-[0_5px_25px_rgba(15,23,42,0.06)] hover:shadow-[0_15px_40px_rgba(8,145,178,0.15)] hover:-translate-y-2 hover:border-cyan-200 transition-all duration-500">
                {/* Decorative background */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-50/0 to-cyan-50/0 group-hover:from-cyan-50/70 group-hover:to-white transition-all duration-500"></div>

                {/* Logo */}
                <img
                  src={`/client/${image}`}
                  alt={`Our Client ${index + 1}`}
                  loading="lazy"
                  className="relative z-10 max-w-full max-h-full w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-cyan-500 rounded-full group-hover:w-1/2 transition-all duration-500"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Pagination Styling */}
      <style>{`
        .clients-swiper .swiper-pagination {
          bottom: 12px !important;
        }

        .clients-swiper .swiper-pagination-bullet {
          width: 9px;
          height: 9px;
          background: #94a3b8;
          opacity: 1;
          transition: all 0.3s ease;
        }

        .clients-swiper .swiper-pagination-bullet-active {
          width: 26px;
          border-radius: 10px;
          background: #0891b2;
        }
      `}</style>
    </section>
  );
}
