import React from "react";
import CalibrationSlider from "../components/BannerSwiper";
import WelcomText from "../components/WelcomeText";
import ImageSlider from "../components/ServiceSwiper";
import WhyChooseUs from "../components/WhyChooseUs";
import EnquirySection from "../components/Enquiry";
import { Helmet } from "react-helmet-async";
import OurClients from "../components/OurClient";
const Home = () => {
  return (
    <div>
      <Helmet>
        <title>
          CALIBRIX | Professional Industrial Calibration Services in India
        </title>

        <meta
          name="description"
          content="CALIBRIX Calibration and Test Lab Pvt. Ltd. provides professional industrial instrument calibration services for pressure, temperature, electrical, dimensional and other measuring instruments. Contact us for reliable calibration solutions."
        />

        <meta
          name="keywords"
          content="CALIBRIX, Calibration Services India, Industrial Calibration, Instrument Calibration, Calibration Laboratory, Pressure Calibration, Temperature Calibration, Electrical Calibration, Dimensional Calibration, Measurement Accuracy, Calibration Company"
        />

        <meta name="robots" content="index, follow, max-image-preview:large" />

        <meta
          name="author"
          content="CALIBRIX Calibration and Test Lab Pvt. Ltd."
        />

        <link rel="canonical" href="https://yourdomain.com/" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="CALIBRIX | Professional Industrial Calibration Services"
        />
        <meta
          property="og:description"
          content="Reliable industrial instrument calibration solutions focused on measurement accuracy, quality and technical excellence."
        />
        <meta property="og:url" content="https://yourdomain.com/" />
        <meta property="og:image" content="https://yourdomain.com/logo.png" />
        <meta property="og:site_name" content="CALIBRIX" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="CALIBRIX | Industrial Calibration Services"
        />
        <meta
          name="twitter:description"
          content="Professional calibration services for industrial measuring instruments. Accuracy You Can Trust. Quality You Can Measure."
        />
        <meta name="twitter:image" content="https://yourdomain.com/cali1.png" />

        {/* Organization Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "CALIBRIX Calibration and Test Lab Pvt. Ltd.",
            url: "https://yourdomain.com/",
            logo: "https://yourdomain.com/logo.png",
            description:
              "Professional industrial instrument calibration services focused on measurement accuracy and quality.",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
            },
          })}
        </script>
      </Helmet>
      <CalibrationSlider />

      <WelcomText />
      <OurClients />
      <ImageSlider />
      <WhyChooseUs />
      <EnquirySection />
    </div>
  );
};

export default Home;
