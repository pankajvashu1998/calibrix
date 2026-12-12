import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiArrowRight,
  FiCheckCircle,
  FiTarget,
  FiSettings,
  FiThermometer,
  FiActivity,
  FiZap,
  FiCompass,
  FiShield,
  FiClock,
  FiFileText,
  FiHelpCircle,
  FiChevronDown,
  FiAward,
  FiClipboard,
} from "react-icons/fi";

const Services = () => {
  // ================= SEO =================

  useEffect(() => {
    document.title = "Calibration Services | Industrial Instrument Calibration";

    const description =
      "Professional mechanical, thermal, electro-technical and optical calibration services for industrial measuring instruments, pressure gauges, temperature sensors, electrical testing equipment, dimensional instruments and weighing scales.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = `${window.location.origin}/service`;

    return () => {
      // Restore canonical only if another page manages its own SEO.
    };
  }, []);

  // ================= CALIBRATION SERVICES =================

  const services = [
    {
      id: "mechanical",
      number: "01",
      icon: <FiSettings />,
      title: "Mechanical Calibration",
      subtitle: "Precision Measurement & Mechanical Testing",
      description:
        "Mechanical calibration services for precision measuring instruments, dimensional inspection tools, pressure devices, force testing equipment, torque instruments and weighing systems. Designed to support accurate measurements in industrial, manufacturing and laboratory environments.",
      groups: [
        {
          name: "Acceleration & Speed",
          instruments: [
            "Tachometer (Contact Type / Non-Contact Type)",
            "RPM Meter",
            "Centrifuge Machine",
          ],
        },
        {
          name: "Acoustics",
          instruments: ["Sound Level Meter"],
        },
        {
          name: "Density & Viscosity",
          instruments: ["Hydrometer"],
        },
        {
          name: "Dimension (Precision Instruments)",
          instruments: [
            "Bevel / Angle Protractor",
            "Bore Gauge (Dial & Digital)",
            "Vernier Calipers",
            "Chamfer Gauge Diameter",
            "Coating Thickness Gauge",
            "Comparator Stand (Flatness of Base)",
            "Cube Mould",
            "Depth Gauge",
            "Dial Gauge & Indicator",
            "Dial Thickness Gauge",
            "Extensometer",
            "External / Internal Micrometer",
            "Feeler Gauge",
            "Flakiness & Elongation Gauge",
            "Height Gauge",
            "Measuring Scale",
            "Measuring Tape",
            "Pistol Caliper",
            "Pitch Gauge",
            "Plain Plug Gauge",
            "Profile Projector",
            "Puppy Dial Radius Gauge",
            "Profile Gauge",
            "Snap Gauge",
            "Spirit Level",
            "Step Gauge",
            "Straight Edge / Straightness",
            "Surface Plate Flatness",
            "Taper Scale",
            "Test Sieves",
            "Ultrasonic Thickness Gauge",
            "Wire Gauge",
          ],
        },
        {
          name: "Magnification",
          instruments: ["Microscope", "Profile Projector"],
        },
        {
          name: "Durometer",
          instruments: ["Rubber Hardness Tester (Shore A / D)"],
        },
        {
          name: "Force Proving Instruments",
          instruments: [
            "Proving Rings",
            "Load Cells with Indicator",
            "Universal Testing Machine (UTM)",
            "Compression Testing Machines",
            "Tensile Testing Machines",
            "Push Pull Gauge",
            "Force Gauge",
            "Dynamometer (Pole Testing Machine)",
          ],
        },
        {
          name: "Pressure Indicating Devices",
          instruments: [
            "Barometers",
            "Manometers",
            "Pressure Gauges",
            "Pressure Transmitters",
            "Pressure Transducers",
            "Vacuum Transmitters",
            "Vacuum Transducers",
          ],
        },
        {
          name: "Torque",
          instruments: ["Analog Torque Wrench", "Digital Torque Wrench"],
        },
        {
          name: "Volume",
          instruments: [
            "Burette",
            "Micro Pipette",
            "Pipette",
            "Volumetric Flasks",
            "Measuring Cylinder",
            "Beaker",
            "Container",
          ],
        },
        {
          name: "Weighing Balances / Scales",
          instruments: [
            "200g Balance",
            "5kg Weighing Scale",
            "10kg Weighing Scale",
            "20kg Weighing Scale",
            "30kg Weighing Scale",
            "Weighing Scales up to 1800kg",
          ],
        },
        {
          name: "Standard Weights",
          instruments: [
            "F1 Class Weights",
            "F2 Class Weights",
            "M1 Class Weights",
            "M2 Class Weights",
            "Weights up to 50kg",
          ],
        },
        {
          name: "Hardness Testing",
          instruments: [
            "Brinell Hardness Tester",
            "Rockwell Hardness Tester",
            "Vickers Hardness Tester",
            "Micro Vickers Hardness Tester",
          ],
        },
      ],
    },

    {
      id: "thermal",
      number: "02",
      icon: <FiThermometer />,
      title: "Thermal Calibration",
      subtitle: "Temperature & Environmental Measurement",
      description:
        "Thermal calibration solutions for temperature measuring instruments, industrial heating and cooling equipment, humidity monitoring devices and environmental chambers. Supporting reliable temperature measurement across industrial and laboratory applications.",
      groups: [
        {
          name: "Temperature",
          instruments: [
            "Temperature Transmitters",
            "RTDs",
            "Thermocouples With & Without Indicator",
            "Glass Thermometers",
            "Temperature Gauges",
            "Digital Thermometers",
            "Infrared Thermometers",
            "Pyrometers",
            "Optical Thermometers",
          ],
        },
        {
          name: "Temperature Indicators & Equipment",
          instruments: [
            "Cold Chambers",
            "Conditioning Chambers",
            "BOD Incubators",
            "Liquid / Water Baths",
            "Dry Block Furnaces",
            "Ovens",
            "Freezers",
            "Environmental Chambers",
            "Incubators",
            "Furnaces",
          ],
        },
        {
          name: "Humidity",
          instruments: [
            "Humidity Chambers",
            "Digital Thermometers",
            "Analog Thermometers",
          ],
        },
        {
          name: "Thermal Mapping",
          instruments: [
            "BOD Incubators",
            "Cold Chambers",
            "Furnaces up to 900°C",
          ],
        },
      ],
    },

    {
      id: "electrical",
      number: "03",
      icon: <FiZap />,
      title: "Electro-Technical Calibration",
      subtitle: "Electrical Measurement & Testing",
      description:
        "Electro-technical calibration services for electrical measuring instruments and testing equipment. The service scope includes AC/DC electrical parameters, resistance, voltage, current, frequency, electrical power and controller simulation.",
      groups: [
        {
          name: "Electrical Measurement Parameters",
          instruments: [
            "AC Current",
            "DC Current",
            "AC Voltage",
            "DC Voltage",
            "DC Resistance up to 1 Tera Ohm",
            "DC High Voltage (1kV to 28kV)",
            "AC High Voltage (up to 200kV)",
            "Inductance",
            "Capacitance",
            "Frequency",
          ],
        },
        {
          name: "Time Measurement",
          instruments: [
            "Mechanical Stopwatches",
            "Digital Stopwatches",
            "Timers",
            "Hour Meters",
          ],
        },
        {
          name: "Controller & Sensor Calibration",
          instruments: [
            "All Types of Controllers (Simulation Method)",
            "RTD Type Sensors",
            "J-Type Thermocouples",
            "K-Type Thermocouples",
            "R-Type Thermocouples",
            "S-Type Thermocouples",
            "T-Type Thermocouples",
            "B-Type Thermocouples",
            "N-Type Thermocouples",
          ],
        },
        {
          name: "Electrical Power Measurement",
          instruments: [
            "Single Phase Power Factor",
            "Three Phase Power Factor",
            "Energy Meters",
            "Power Meters",
          ],
        },
      ],
    },

    {
      id: "optical",
      number: "04",
      icon: <FiTarget />,
      title: "Optical Calibration",
      subtitle: "Light & Illumination Measurement",
      description:
        "Optical calibration services for light and illumination measuring instruments used in industrial facilities, commercial establishments and workplace environments.",
      groups: [
        {
          name: "Optical Equipment",
          instruments: ["Lux Meters", "Light Meters", "Illumination Meters"],
        },
      ],
    },

    {
      id: "other",
      number: "05",
      icon: <FiActivity />,
      title: "Other Calibration Services",
      subtitle: "Additional Industrial & Testing Equipment",
      description:
        "Additional calibration and testing support for flow measurement instruments, civil engineering equipment, material testing devices and surface measurement instruments.",
      groups: [
        {
          name: "Flow Measurement",
          instruments: [
            "Rotameters",
            "Air Flow Meters",
            "Water Meters",
            "Water Flow Meters",
          ],
        },
        {
          name: "Material & Surface Testing",
          instruments: [
            "Impact Testing Machines",
            "Surface Roughness Instruments",
            "Ford Cup",
            "Rebound Hammer",
            "Rebound Anvil",
          ],
        },
        {
          name: "Civil Engineering Equipment",
          instruments: [
            "Civil Engineering Testing Equipment",
            "Other Civil Measurement Equipment",
          ],
        },
      ],
    },
  ];

  // ================= PROCESS =================

  const process = [
    {
      number: "01",
      icon: <FiClipboard />,
      title: "Enquiry & Requirement",
      description:
        "Share your instrument details, quantity, measurement range and calibration requirements with our team.",
    },
    {
      number: "02",
      icon: <FiFileText />,
      title: "Instrument Assessment",
      description:
        "We review the instrument type, specifications and applicable calibration requirements.",
    },
    {
      number: "03",
      icon: <FiSettings />,
      title: "Calibration Service",
      description:
        "Calibration is carried out using suitable procedures and reference standards, as applicable.",
    },
    {
      number: "04",
      icon: <FiAward />,
      title: "Report & Delivery",
      description:
        "Relevant calibration documentation is provided and instruments are returned as agreed.",
    },
  ];

  // ================= BENEFITS =================

  const benefits = [
    {
      icon: <FiTarget />,
      title: "Measurement Accuracy",
      description:
        "A focus on accurate and dependable measurement results for industrial instruments.",
    },
    {
      icon: <FiSettings />,
      title: "Technical Approach",
      description:
        "Suitable calibration methods based on instrument specifications and requirements.",
    },
    {
      icon: <FiClock />,
      title: "Timely Service",
      description:
        "An efficient service approach to help businesses manage instrument downtime.",
    },
    {
      icon: <FiFileText />,
      title: "Calibration Documentation",
      description:
        "Relevant reports and records to support your measurement and quality requirements.",
    },
  ];

  // ================= FAQ =================

  const faqs = [
    {
      question: "What is instrument calibration?",
      answer:
        "Instrument calibration is the process of comparing the readings of a measuring instrument with a suitable reference standard to determine its measurement performance and identify any deviation.",
    },
    {
      question: "Why is calibration important for industries?",
      answer:
        "Calibration helps industries maintain confidence in measurement results, identify instrument deviations, support product quality and meet applicable quality management requirements.",
    },
    {
      question: "Which instruments can be calibrated?",
      answer:
        "Depending on the available service capabilities, instruments such as pressure gauges, temperature sensors, digital multimeters, vernier calipers, micrometers, weighing scales, lux meters and flow meters may be covered.",
    },
    {
      question: "What types of calibration services are available?",
      answer:
        "The major calibration disciplines include mechanical, thermal, electro-technical and optical calibration, along with other specified industrial testing and measurement equipment.",
    },
    {
      question: "How often should instruments be calibrated?",
      answer:
        "Calibration frequency depends on instrument usage, manufacturer recommendations, measurement risk, operating conditions and your organization's quality requirements.",
    },
    {
      question: "Do you provide calibration certificates?",
      answer:
        "Calibration documentation depends on the service scope and applicable requirements. Please contact our team to confirm the type of report or certificate available for your instrument.",
    },
    {
      question: "How can I request a calibration quotation?",
      answer:
        "You can submit an enquiry through our contact page or WhatsApp. Share your instrument name, quantity, measurement range and location to help us understand your requirements.",
    },
  ];

  return (
    <main className="w-full bg-white overflow-hidden">
      <Helmet>
        {/* SEO TITLE */}
        <title>
          Calibration Services | Industrial Instrument Calibration | CALIBRIX
        </title>

        {/* META DESCRIPTION */}
        <meta
          name="description"
          content="Explore CALIBRIX industrial calibration services for pressure, temperature, electrical, dimensional, humidity, mass and weighing instruments. Contact us for reliable calibration solutions and quotations."
        />

        {/* META KEYWORDS */}
        <meta
          name="keywords"
          content="Calibration Services, Industrial Calibration Services, Instrument Calibration, Pressure Calibration, Temperature Calibration, Electrical Calibration, Dimensional Calibration, Humidity Calibration, Mass Calibration, Weighing Scale Calibration, Laboratory Calibration, Calibration Company India, CALIBRIX"
        />

        {/* ROBOTS */}
        <meta name="robots" content="index, follow, max-image-preview:large" />

        <meta
          name="author"
          content="CALIBRIX Calibration and Test Lab Pvt. Ltd."
        />

        {/* CANONICAL URL */}
        <link rel="canonical" href="https://yourdomain.com/service" />

        {/* OPEN GRAPH */}
        <meta property="og:type" content="website" />

        <meta
          property="og:title"
          content="Industrial Calibration Services | CALIBRIX"
        />

        <meta
          property="og:description"
          content="Discover professional pressure, temperature, electrical, dimensional and other industrial instrument calibration services offered by CALIBRIX."
        />

        <meta property="og:url" content="https://yourdomain.com/service" />

        <meta property="og:image" content="https://yourdomain.com/logo.png" />

        <meta property="og:site_name" content="CALIBRIX" />

        {/* TWITTER CARD */}
        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content="Calibration Services | CALIBRIX" />

        <meta
          name="twitter:description"
          content="Reliable industrial instrument calibration services for measurement accuracy, quality and dependable performance."
        />

        <meta name="twitter:image" content="https://yourdomain.com/logo.png" />

        {/* SERVICE PAGE SCHEMA */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Calibration Services",
            url: "https://yourdomain.com/service",
            description:
              "Explore industrial instrument calibration services including pressure, temperature, electrical, dimensional, humidity and mass calibration.",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: [
                "Temperature Calibration",
                "Pressure Calibration",
                "Electrical Calibration",
                "Dimensional Calibration",
                "Humidity Calibration",
                "Mass and Weighing Calibration",
              ].map((service, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: service,
              })),
            },
            provider: {
              "@type": "Organization",
              name: "CALIBRIX Calibration and Test Lab Pvt. Ltd.",
              url: "https://yourdomain.com",
            },
          })}
        </script>
      </Helmet>
      {/* ================= HERO SECTION ================= */}

      <section
        className="relative min-h-130  flex items-center bg-cover bg-center"
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(255,255,255,0.97) 0%,
              rgba(255,255,255,0.91) 45%,
              rgba(255,255,255,0.65) 100%
            ),
            url('/cali3.jpg')
          `,
        }}
      >
        <div className="max-w-7xl mx-auto w-full px-8  pt-35 pb-20">
          <div className="max-w-4xl text-center sm:text-left">
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="text-cyan-700 font-bold text-lg sm:text-base tracking-[2px] uppercase">
                Our Calibration Expertise
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl  font-extrabold text-blue-950 leading-tight">
              Professional Calibration Services
              <span className="block text-cyan-700 mt-2">
                For Every Industry
              </span>
            </h1>

            <p className="text-gray-700 text-base sm:text-lg lg:text-xl leading-8 mt-7 max-w-3xl">
              Reliable industrial calibration solutions for mechanical, thermal,
              electro-technical and optical measuring instruments. Supporting
              measurement accuracy, equipment reliability and quality
              requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-9 justify-center sm:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-bold rounded-md transition-all duration-300 shadow-lg shadow-cyan-900/10"
              >
                Request a Quote
                <FiArrowRight />
              </Link>

              <a
                href="#calibration-services"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-blue-950 bg-blue-950 text-white hover:bg-white hover:text-blue-950 font-bold rounded-md transition-all duration-300"
              >
                Explore Services
                <FiArrowRight />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5 mt-12">
              {services?.map((value, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-center sm:justify-start w-full gap-2 text-blue-950 font-semibold text-sm bg-blue-600/20 text-center  rounded-sm shadow-sm border border-blue-200 hover:scale-105 duration-300 hover:bg-blue-500/40"
                >
                  <a
                    href={`#${value.id}`}
                    className="flex py-2 px-3 text-center"
                  >
                    {value.title}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO SECTION ================= */}

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl text-center sm:text-left mx-auto px-8 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <div className="mb-5">
                <span className="text-cyan-700 font-bold text-lg sm:text-base tracking-[2px] uppercase">
                  Calibration Solutions
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 leading-tight">
                Reliable Industrial Instrument Calibration Services
              </h2>

              <p className="text-gray-600 leading-8 mt-6 text-base sm:text-lg">
                Accurate measurements play an important role in industrial
                production, quality control and laboratory operations. Properly
                calibrated instruments help organizations maintain confidence in
                their measurement processes.
              </p>

              <p className="text-gray-600 leading-8 mt-4 text-base sm:text-lg">
                We offer calibration solutions for different types of industrial
                measuring instruments and testing equipment. Our approach
                focuses on understanding instrument specifications, selecting
                suitable calibration methods and providing relevant calibration
                documentation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                <div className="flex gap-3 items-center justify-center sm:justify-start">
                  <div className="w-11 h-11 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-700 text-xl shrink-0">
                    <FiShield />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-950">Quality Focus</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Reliable measurement support
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-center justify-center sm:justify-start">
                  <div className="w-11 h-11 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-700 text-xl shrink-0">
                    <FiTarget />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-950">
                      Precision Focused
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Instrument calibration solutions
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 mt-9 text-cyan-700 font-bold hover:text-blue-950 transition-colors"
              >
                Know More About Us
                <FiArrowRight />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-cyan-100 rounded-tr-[50px]"></div>

              <img
                src="/cali6.jpg"
                alt="Industrial instrument calibration laboratory and measuring equipment"
                className="relative w-full h-85 sm:h-113 lg:h-128 object-cover rounded-2xl shadow-xl"
                loading="lazy"
              />

              <div className="absolute -bottom-5 left-4 sm:left-8 bg-white shadow-xl rounded-xl p-4 sm:p-5 flex items-center gap-4 max-w-[90%]">
                <div className="w-12 h-12 rounded-lg bg-blue-950 text-white flex items-center justify-center shrink-0">
                  <FiTarget size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-blue-950">Precision Focused</h3>
                  <p className="text-gray-500 text-xs mt-1">
                    Reliable Measurement Solutions
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= BENEFITS SECTION ================= */}

      <section className="py-16 sm:py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-8 ">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-cyan-700 font-bold tracking-[2px] uppercase text-lg sm:text-base mb-4">
              Why Choose Our Services
            </p>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950">
              Supporting Your Measurement Requirements
            </h2>

            <p className="text-gray-600 mt-5 leading-8 text-lg">
              Our calibration service approach focuses on measurement
              reliability, suitable technical methods and documentation for
              industrial requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="group bg-[#ced0d3] shadow-sm p-7 rounded-xl border border-gray-100 hover:bg-blue-950 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-white text-cyan-700 text-2xl group-hover:bg-cyan-600 group-hover:text-white transition-all">
                  {benefit.icon}
                </div>

                <h3 className="text-lg font-bold text-blue-950 group-hover:text-white mt-6 transition-colors">
                  {benefit.title}
                </h3>

                <p className="text-gray-600 group-hover:text-gray-300 text-lg leading-7 mt-4 transition-colors">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ALL SERVICES SECTION ================= */}

      <section
        id="calibration-services"
        className="py-16 sm:py-20 lg:py-24 bg-[#ffffff] scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-8 ">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-10 h-1 bg-cyan-600"></span>
              <span className="text-cyan-700 font-bold text-lg sm:text-base tracking-[2px] uppercase">
                What We Offer
              </span>
              <span className="w-10 h-1 bg-cyan-600"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950">
              Our Calibration Services
            </h2>

            <p className="text-gray-600 leading-8 mt-5 text-base sm:text-lg">
              Explore our range of industrial calibration services covering
              mechanical, thermal, electro-technical, optical and other
              measurement disciplines.
            </p>
          </div>

          <div className="space-y-8">
            {services.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 scroll-mt-28"
              >
                {/* Service Heading */}

                <div className="bg-[#102F50] p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <div className="w-16 h-16 rounded-xl bg-white/10 text-cyan-300 flex items-center justify-center text-3xl shrink-0">
                      {service.icon}
                    </div>

                    <div className="flex-1">
                      <span className="text-cyan-300 text-xs font-bold tracking-[2px] uppercase">
                        Calibration Category {service.number}
                      </span>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white mt-2">
                        {service.title}
                      </h3>

                      <p className="text-cyan-200 font-semibold text-lg mt-2">
                        {service.subtitle}
                      </p>

                      <p className="text-gray-300 text-lg sm:text-base leading-7 mt-3 max-w-4xl">
                        {service.description}
                      </p>
                    </div>

                    <div className="hidden sm:flex w-12 h-12 rounded-full border border-white/30 items-center justify-center text-cyan-300 text-xl shrink-0">
                      <FiArrowRight />
                    </div>
                  </div>
                </div>

                {/* Instruments */}

                <div className="p-5 sm:p-8">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <h4 className="text-lg sm:text-xl font-bold text-blue-950">
                      Available Instruments & Equipment
                    </h4>

                    <span className="text-xs sm:text-lg text-cyan-700 font-semibold bg-cyan-50 px-3 py-2 rounded-full whitespace-nowrap">
                      {service.groups.length} Groups
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {service.groups.map((group, groupIndex) => (
                      <details
                        key={group.name}
                        className="group bg-[#F6F9FC] rounded-xl border border-gray-100 open:border-cyan-300 transition-all duration-300"
                        open={service.groups.length <= 2}
                      >
                        <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-9 h-9 shrink-0 rounded-lg bg-cyan-100 text-cyan-800 flex items-center justify-center font-bold text-xs">
                              {String(groupIndex + 1).padStart(2, "0")}
                            </span>

                            <h5 className="text-blue-950 font-bold text-lg sm:text-base">
                              {group.name}
                            </h5>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <span className="hidden sm:block text-xs text-gray-400">
                              {group.instruments.length} Items
                            </span>

                            <FiChevronDown className="text-cyan-700 text-xl group-open:rotate-180 transition-transform duration-300" />
                          </div>
                        </summary>

                        <div className="px-5 sm:px-6 pb-6">
                          <div className="border-t border-gray-200 pt-5">
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                              {group.instruments.map((instrument, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-gray-600 text-lg leading-6"
                                >
                                  <FiCheckCircle
                                    className="text-cyan-600 shrink-0 mt-1"
                                    size={16}
                                  />

                                  <span>{instrument}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </details>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-7 pt-6 border-t border-gray-100">
                    <p className="text-gray-500 text-lg">
                      Need calibration for your instruments?
                    </p>

                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-3 px-6 py-3 bg-blue-950 hover:bg-cyan-700 text-white font-semibold rounded-md transition-all duration-300"
                    >
                      Enquire About This Service
                      <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS SECTION ================= */}

      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 ">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex justify-center items-center gap-3 mb-5">
              <span className="w-10 h-1 bg-cyan-600"></span>
              <span className="text-cyan-700 text-lg sm:text-base font-bold tracking-[2px] uppercase">
                Our Working Process
              </span>
              <span className="w-10 h-1 bg-cyan-600"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950">
              How Our Calibration Process Works
            </h2>

            <p className="text-gray-600 leading-7 mt-5 text-base sm:text-lg">
              A clear and organized approach to handling your calibration
              requirements from initial enquiry to delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step) => (
              <div
                key={step.number}
                className="relative p-7 bg-[#F4F8FC] rounded-xl border border-gray-100 hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="text-5xl font-extrabold text-cyan-700">
                    {step.number}
                  </span>

                  <span className="text-3xl text-cyan-700">{step.icon}</span>
                </div>

                <h3 className="text-lg font-bold text-blue-950 mt-7">
                  {step.title}
                </h3>

                <p className="text-gray-600 text-lg leading-7 mt-3">
                  {step.description}
                </p>

                <div className="w-12 h-1 bg-cyan-600 mt-6"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="py-16 sm:py-20 bg-[#102F50] relative overflow-hidden">
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full border-35 border-white/5"></div>

        <div className="absolute -left-24 -bottom-32 w-80 h-80 rounded-full border-35 border-cyan-400/10"></div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-3xl">
              <p className="text-cyan-300 font-bold text-lg tracking-[2px] uppercase mb-4">
                Let's Work Together
              </p>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                Need Reliable Calibration Services?
              </h2>

              <p className="text-gray-300 text-lg leading-8 mt-5">
                Get in touch with our team to discuss your instrument
                calibration requirements and receive a service quotation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-all duration-300"
              >
                Request a Quote
                <FiArrowRight />
              </Link>

              <a
                href="tel:917567575858"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-white/40 text-white hover:bg-white hover:text-blue-950 font-bold rounded-md transition-all duration-300"
              >
                Contact Us
                <FiArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}

      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-10 h-1 bg-cyan-600"></span>
              <span className="text-cyan-700 text-base font-bold tracking-[2px] uppercase">
                Frequently Asked Questions
              </span>
              <span className="w-10 h-1 bg-cyan-600"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950">
              Calibration Services FAQs
            </h2>

            <p className="text-gray-600 mt-4 leading-7 text-base sm:text-lg">
              Find answers to common questions about industrial instrument
              calibration and our services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white border border-gray-200 rounded-xl p-5 sm:p-6 open:border-cyan-500 open:shadow-md transition-all duration-300"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="flex items-center gap-3 text-blue-950 font-bold text-lg sm:text-base">
                    <FiHelpCircle
                      className="text-cyan-600 shrink-0"
                      size={21}
                    />

                    {faq.question}
                  </span>

                  <FiChevronDown className="text-cyan-700 text-xl shrink-0 group-open:rotate-180 transition-transform duration-300" />
                </summary>

                <p className="text-gray-600 text-lg sm:text-base leading-7 mt-5 pl-8">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
