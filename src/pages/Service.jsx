import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiTarget,
  FiSettings,
  FiThermometer,
  FiActivity,
  FiZap,
  FiCompass,
  FiDroplet,
  FiShield,
  FiClock,
  FiFileText,
  FiHelpCircle,
  FiPhone,
} from "react-icons/fi";

const Services = () => {
  useEffect(() => {
    document.title = "Calibration Services | Industrial Instrument Calibration";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content =
      "Explore professional calibration services for industrial instruments, pressure, temperature, electrical and dimensional measuring equipment. Contact us for calibration enquiries.";
  }, []);

  const services = [
    {
      icon: <FiThermometer />,
      title: "Temperature Calibration",
      description:
        "Temperature calibration services for measuring instruments used to monitor and control temperature in industrial and laboratory applications.",
      items: [
        "Temperature Sensors",
        "Digital Thermometers",
        "Temperature Indicators",
        "Temperature Controllers",
      ],
    },
    {
      icon: <FiActivity />,
      title: "Pressure Calibration",
      description:
        "Pressure instrument calibration solutions designed to support accurate pressure measurement and reliable performance across industrial applications.",
      items: [
        "Pressure Gauges",
        "Pressure Transmitters",
        "Digital Pressure Indicators",
        "Pressure Switches",
      ],
    },
    {
      icon: <FiZap />,
      title: "Electrical Calibration",
      description:
        "Electrical measuring instrument calibration to help maintain measurement accuracy and dependable electrical testing results.",
      items: [
        "Digital Multimeters",
        "Clamp Meters",
        "Electrical Testers",
        "Insulation Testers",
      ],
    },
    {
      icon: <FiCompass />,
      title: "Dimensional Calibration",
      description:
        "Calibration of dimensional measuring instruments used for accurate inspection, measurement and quality control in manufacturing industries.",
      items: [
        "Vernier Calipers",
        "Micrometers",
        "Dial Gauges",
        "Height Gauges",
      ],
    },
    {
      icon: <FiDroplet />,
      title: "Humidity Calibration",
      description:
        "Humidity measurement instrument calibration to support environmental monitoring and controlled humidity applications.",
      items: [
        "Digital Hygrometers",
        "Humidity Indicators",
        "Humidity Sensors",
        "Temperature & Humidity Meters",
      ],
    },
    {
      icon: <FiTarget />,
      title: "Mass & Weighing Calibration",
      description:
        "Calibration solutions for weighing instruments used in laboratories, manufacturing facilities and industrial measurement applications.",
      items: [
        "Electronic Weighing Scales",
        "Precision Balances",
        "Platform Scales",
        "Weighing Indicators",
      ],
    },
  ];

  const process = [
    {
      number: "01",
      title: "Enquiry & Requirement",
      description:
        "Share your instrument details, calibration requirements and service expectations with our team.",
    },
    {
      number: "02",
      title: "Instrument Assessment",
      description:
        "We review the instrument type, measurement range and applicable calibration requirements.",
    },
    {
      number: "03",
      title: "Calibration Service",
      description:
        "Calibration is performed using suitable procedures and reference standards, as applicable.",
    },
    {
      number: "04",
      title: "Report & Delivery",
      description:
        "Relevant calibration documentation is provided and the instrument is returned as agreed.",
    },
  ];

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
        "Depending on the available service capabilities, instruments such as pressure gauges, temperature sensors, digital multimeters, vernier calipers, micrometers and weighing scales may be calibrated.",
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
        "You can submit an enquiry through our contact form or WhatsApp. Share your instrument name, quantity, measurement range and location to help us understand your requirements.",
    },
  ];

  return (
    <main className="w-full bg-white">
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative min-h-120   flex items-center bg-cover bg-center"
        style={{
          backgroundImage: `
             linear-gradient(
              90deg,
              rgba(255,255,255,0.96) 0%,
              rgba(255,255,255,0.85) 45%,
              rgba(255,255,255,0.50) 100%
            ),
            url('/cali3.jpg')
          `,
        }}
      >
        <div className="max-w-7xl text-center mx-auto w-full px-8 pt-10 pb-20  mt-30 ">
          <div>
            <h1 className="text-4xl sm:text-5xl  font-extrabold text-blue-950 leading-tight">
              Professional Calibration Services
              <span className="block text-cyan-700 mt-2">
                For Every Industry
              </span>
            </h1>

            <p className="text-gray-800 text-lg leading-8 mx-auto mt-7 max-w-5xl">
              Reliable industrial calibration solutions for measuring
              instruments, testing equipment and laboratory devices. We focus on
              measurement accuracy, quality and dependable calibration support.
            </p>

            <div className="flex justify-center flex-col sm:flex-row  gap-4 mt-9">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center  gap-3 px-7 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-md transition-all duration-300"
              >
                Request a Quote
                <FiArrowRight />
              </Link>

              <a
                href="#calibration-services"
                className="inline-flex items-center justify-center gap-3 px-7  py-4 border border-white/60 bg-blue-950 text-white hover:bg-white hover:text-blue-950 font-bold rounded-md transition-all duration-300"
              >
                Explore Services
                <FiArrowRight />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO SECTION ================= */}
      <section className="py-20  ">
        <div className="max-w-7xl text-center sm:text-left  mx-auto px-8 ">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 ">
            <div>
              <div className=" text-center sm:text-left  w-full gap-3 mb-5">
                <p className="text-cyan-700 text-xl font-bold tracking-[2px] uppercase">
                  Calibration Solutions
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950 leading-tight">
                Reliable Industrial Instrument Calibration Services
              </h2>

              <p className="text-gray-600 leading-8 mt-6 text-lg">
                Accurate measurements play an important role in industrial
                production, quality control and laboratory operations. Properly
                calibrated instruments help organizations maintain confidence in
                their measurement processes.
              </p>

              <p className="text-gray-600 leading-8 mt-4 text-lg">
                We offer calibration solutions for different types of industrial
                measuring instruments and testing equipment. Our approach
                focuses on understanding instrument specifications, selecting
                suitable calibration methods and providing relevant calibration
                documentation.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -top-5 -right-5 w-32 h-32 bg-cyan-100 rounded-tr-[50px]"></div>

              <img
                src="/cali6.jpg"
                alt="Industrial instrument calibration laboratory"
                className="relative w-full h-88 sm:h-113 object-cover rounded-2xl shadow-xl"
              />

              <div className="absolute -bottom-5 left-4 sm:left-8 bg-white shadow-xl rounded-xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-950 text-white flex items-center justify-center">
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

      {/* ================= SERVICES CARDS ================= */}
      <section
        id="calibration-services"
        className="py-16 sm:py-20 lg:py-24 bg-[#F3F7FB]"
      >
        <div className="max-w-7xl  mx-auto px-8 ">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-10 h-1 bg-cyan-600"></span>
              <span className="text-cyan-700 font-bold text-xl tracking-[2px] uppercase">
                What We Offer
              </span>
              <span className="w-10 h-1 bg-cyan-600"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-blue-950">
              Our Calibration Services
            </h2>

            <p className="text-gray-600 leading-8 mt-5 text-lg">
              Explore our range of industrial calibration services designed to
              support measurement accuracy, equipment reliability and quality
              requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-100 rounded-xl p-7 sm:p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-blue-50 text-blue-900 text-3xl group-hover:bg-blue-950 group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-blue-950 mt-6">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-lg leading-7 mt-4">
                  {service.description}
                </p>

                <div className="mt-6 border-t border-gray-100 pt-5">
                  <p className="text-blue-950 text-lg font-bold mb-4">
                    Instruments Include:
                  </p>

                  <ul className="space-y-3">
                    {service.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-gray-600 text-lg"
                      >
                        <FiCheckCircle className="text-cyan-600 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 mt-7 text-cyan-700 font-bold text-sm hover:text-blue-950 transition-colors"
                >
                  Enquire Now
                  <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS SECTION ================= */}
      <section className="py-16 sm:py-20  bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="flex justify-center items-center gap-3 mb-5">
              <span className="w-10 h-1 bg-cyan-600"></span>
              <span className="text-cyan-700 text-xl font-bold tracking-[2px] uppercase">
                Our Working Process
              </span>
              <span className="w-10 h-1 bg-cyan-600"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950">
              How Our Calibration Process Works
            </h2>

            <p className="text-gray-600 leading-7 mt-5 text-lg">
              A clear and organized approach to handling your calibration
              requirements from initial enquiry to delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div
                key={index}
                className="relative p-7 bg-[#F4F8FC] rounded-xl border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <span className="text-5xl font-extrabold text-cyan-700">
                  {step.number}
                </span>

                <h3 className="text-lg font-bold text-blue-950 mt-5">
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

      {/* ================= FAQ SECTION ================= */}
      <section className="py-16 sm:py-20  bg-white">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-5">
              <span className="w-10 h-1 bg-cyan-600"></span>
              <span className="text-cyan-700 text-xl font-bold tracking-[2px] uppercase">
                Frequently Asked Questions
              </span>
              <span className="w-10 h-1 bg-cyan-600"></span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-950">
              Calibration Services FAQs
            </h2>

            <p className="text-gray-600 mt-4 leading-7 text-lg">
              Find answers to common questions about industrial instrument
              calibration and our services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group border border-gray-200 rounded-xl p-5 sm:p-6 open:border-cyan-500 open:shadow-md transition-all duration-300"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none">
                  <span className="flex items-center gap-3 text-blue-950 font-bold text-sm sm:text-base">
                    <FiHelpCircle
                      className="text-cyan-600 shrink-0"
                      size={21}
                    />
                    {faq.question}
                  </span>

                  <span className="text-cyan-700 text-2xl font-light group-open:rotate-45 transition-transform duration-300">
                    +
                  </span>
                </summary>

                <p className="text-gray-600 text-sm sm:text-base leading-7 mt-5 pl-8">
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
