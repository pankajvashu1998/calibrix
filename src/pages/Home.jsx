import React from "react";
import CalibrationSlider from "../components/BannerSwiper";
import WelcomText from "../components/WelcomeText";
import ImageSlider from "../components/ServiceSwiper";
import WhyChooseUs from "../components/WhyChooseUs";
import EnquirySection from "../components/Enquiry";

const Home = () => {
  return (
    <div>
      <CalibrationSlider />
      <WelcomText />
      <ImageSlider />
      <WhyChooseUs />
      <EnquirySection />
    </div>
  );
};

export default Home;
