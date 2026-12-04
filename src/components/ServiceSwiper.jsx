import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import img1 from "/3.jpeg";
import img2 from "/4.jpeg";
import img3 from "/5.jpeg";
import img4 from "/6.jpeg";
import img5 from "/11.jpeg";
import img6 from "/15.jpeg";
import img7 from "/cali2.jpg";
import img8 from "/cali3.jpg";
import img9 from "/14.jpeg";
import img10 from "/7.jpeg";

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

export default function ImageSlider() {
  return (
    <section className="w-full py-12  bg-gray-100">
      <div className="max-w-7xl px-8 mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-block text-sm md:text-base font-bold uppercase tracking-[0.3em] text-blue-800 mb-3">
            Our Exclusive Gallery
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mt-2">
            Explore Our Beautiful Collection
          </h2>

          <p className="text-gray-600 mt-4 text-sm md:text-lg max-w-4xl mx-auto leading-relaxed">
            Discover a curated collection of beautiful designs, creative ideas,
            and inspiring moments. Explore our gallery and find the perfect
            inspiration for your special occasions.
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="w-12 h-[2px] bg-blue-800"></span>
            <span className="w-2 h-2 rounded-full bg-blue-800"></span>
            <span className="w-12 h-[2px] bg-blue-800"></span>
          </div>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1}
          spaceBetween={16}
          loop={true}
          speed={800}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 18,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="gallerySwiper"
        >
          {images.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-500">
                <div className="overflow-hidden aspect-4/4">
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
