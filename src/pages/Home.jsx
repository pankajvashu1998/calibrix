import React from "react";
import CalibrationSlider from "../components/BannerSwiper";
import WelcomText from "../components/WelcomeText";
import ImageSlider from "../components/ServiceSwiper";

const Home = () => {
  return (
    <div>
      <CalibrationSlider />
      <WelcomText />
      <ImageSlider />
    </div>
  );
};

export default Home;
