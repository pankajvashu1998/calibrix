import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { IoClose } from "react-icons/io5";
import "swiper/css";
import { FaExpand } from "react-icons/fa";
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
  const [showImage, setShowImage] = useState("");
  return (
    <section className="w-full py-12  bg-gray-100">
      <div className="max-w-7xl px-8 mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-block text-lg md:text-base font-bold uppercase tracking-[0.3em] text-blue-800 mb-3">
            Our Exclusive Gallery
          </span>

          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mt-2">
            Explore Our Beautiful Collection
          </h2>

          <p className="text-gray-600 mt-4 text-lg md:text-lg max-w-4xl mx-auto leading-relaxed">
            Discover a curated collection of beautiful designs, creative ideas,
            and inspiring moments. Explore our gallery and find the perfect
            inspiration for your special occasions.
          </p>

          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="w-12 h-0.5 bg-blue-800"></span>
            <span className="w-2 h-2 rounded-full bg-blue-800"></span>
            <span className="w-12 h-0.5 bg-blue-800"></span>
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
              <div
                onClick={() => setShowImage(image)}
                className="group overflow-hidden cursor-pointer rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-500 relative"
              >
                <div className="overflow-hidden aspect-square">
                  <img
                    src={image}
                    alt={`Gallery image ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 z-40 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <FaExpand className="text-white text-2xl cursor-pointer" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {showImage && (
        <div className="w-full p-4 h-full fixed top-0 left-0 z-100 bg-black/70 flex items-center justify-center">
          <div className="relative">
            <span
              onClick={() => setShowImage("")}
              className="h-8 w-8 bg-white text-blue-700 flex items-center justify-center absolute top-4 right-4 rounded-sm text-2xl cursor-pointer hover:bg-red-400"
            >
              <IoClose />
            </span>
            <img
              src={showImage}
              alt={showImage}
              className="w-200 h-full border-2 border-white rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
