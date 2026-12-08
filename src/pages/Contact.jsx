import React, { useState } from "react";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowUpRight,
  FiSend,
  FiClock,
} from "react-icons/fi";
import { Helmet } from "react-helmet-async";
import { FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  const WHATSAPP_NUMBER = "917567575858";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    requirement: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    const message = `
*NEW CALIBRATION ENQUIRY*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}

Calibration Requirement:
${formData.requirement}

-------------------------
Enquiry from Website
    `;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");

    setFormData({
      name: "",
      phone: "",
      email: "",
      requirement: "",
    });
  };

  const contactDetails = [
    {
      icon: <FiPhone />,
      title: "Call Our Team",
      value: "+91-7567575858",
      link: "tel:+917567575858",
      description: "Speak with our calibration experts",
    },
    {
      icon: <FiMail />,
      title: "Email Us",
      value: "calibrix.calibration@gmail.com",
      link: "mailto:calibrix.calibration@gmail.com",
      description: "Send us your service requirements",
    },
    {
      icon: <FiMapPin />,
      title: "Visit Our Office",
      value: "B-21, 2nd Floor, Sector-64, Noida - 201301, Uttar Pradesh",
      link: "https://www.google.com/maps/search/?api=1&query=B-21+2nd+Floor+Sector+64+Noida+201301",
      description: "Our office location",
    },
  ];

  return (
    <main className="bg-white overflow-hidden">
      <Helmet>
        {/* SEO TITLE */}
        <title>Contact Us | CALIBRIX Calibration and Test Lab Pvt. Ltd.</title>

        {/* META DESCRIPTION */}
        <meta
          name="description"
          content="Contact CALIBRIX Calibration and Test Lab Pvt. Ltd. for professional industrial instrument calibration services. Get in touch for calibration enquiries, quotations and technical support."
        />

        {/* META KEYWORDS */}
        <meta
          name="keywords"
          content="Contact CALIBRIX, Calibration Services Contact, Calibration Enquiry, Calibration Quotation, Industrial Calibration Company, Instrument Calibration India, Calibration Lab, Pressure Calibration, Temperature Calibration, Electrical Calibration, Laboratory Equipment Calibration"
        />

        {/* ROBOTS */}
        <meta name="robots" content="index, follow, max-image-preview:large" />

        <meta
          name="author"
          content="CALIBRIX Calibration and Test Lab Pvt. Ltd."
        />

        {/* CANONICAL URL */}
        <link rel="canonical" href="https://yourdomain.com/contact" />

        {/* OPEN GRAPH */}
        <meta property="og:type" content="website" />
        <meta
          property="og:title"
          content="Contact Us | CALIBRIX Calibration and Test Lab"
        />
        <meta
          property="og:description"
          content="Get in touch with CALIBRIX for reliable calibration services, technical enquiries and professional measurement solutions."
        />
        <meta property="og:url" content="https://yourdomain.com/contact" />
        <meta property="og:image" content="https://yourdomain.com/logo.png" />
        <meta property="og:site_name" content="CALIBRIX" />

        {/* TWITTER */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Contact CALIBRIX | Calibration Services"
        />
        <meta
          name="twitter:description"
          content="Contact CALIBRIX for industrial instrument calibration, measurement solutions and quotation enquiries."
        />
        <meta name="twitter:image" content="https://yourdomain.com/logo.png" />

        {/* CONTACT PAGE SCHEMA */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact CALIBRIX Calibration and Test Lab Pvt. Ltd.",
            url: "https://yourdomain.com/contact",
            description:
              "Contact CALIBRIX for industrial calibration services, technical support and calibration quotations.",
            mainEntity: {
              "@type": "Organization",
              name: "CALIBRIX Calibration and Test Lab Pvt. Ltd.",
              url: "https://yourdomain.com",
              logo: "https://yourdomain.com/logo.png",
            },
          })}
        </script>
      </Helmet>
      {/* ================= CONTACT HEADER ================= */}
      <section
        style={{
          backgroundImage: `
            linear-gradient(
              90deg,
              rgba(255,255,255,0.96) 0%,
              rgba(255,255,255,0.85) 45%,
              rgba(255,255,255,0.50) 100%
            ),
            url('/mission.jpg')
          `,
        }}
        className="bg-slate-950 py-16 md:py-20 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-8 mt-20 relative z-10 text-center">
          <span className="text-cyan-700 font-bold uppercase tracking-[3px] text-xl">
            Get In Touch
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-950 mt-5">
            Contact Our <span className="text-cyan-700">Experts</span>
          </h1>

          <p className="text-slate-800 max-w-4xl mx-auto mt-5 leading-8 text-lg ">
            Have questions about calibration services or measurement solutions?
            Connect with our team for professional assistance and reliable
            support.
          </p>

          <div className="flex justify-center items-center gap-3 mt-7 text-lg text-slate-600">
            <span>Home</span>
            <span className="text-cyan-400">/</span>
            <span className="text-blue-950">Contact Us</span>
          </div>
        </div>
      </section>

      {/* ================= CONTACT DETAILS + FORM ================= */}
      <section className="py-16 md:py-24 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-8 text-center sm:text-left">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            {/* LEFT CONTACT INFORMATION */}
            <div className="lg:col-span-2">
              <span className="text-cyan-700 font-bold text-xl uppercase tracking-[2px]">
                Contact Information
              </span>

              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4 leading-tight">
                Let's Connect & Discuss Your
                <span className="text-cyan-700"> Requirements.</span>
              </h2>

              <p className="text-gray-600 mt-5 leading-8 text-lg">
                Whether you need instrument calibration, technical assistance or
                service information, our team is ready to help you find the
                right solution.
              </p>

              {/* CONTACT CARDS */}
              <div className="mt-9 space-y-7">
                {contactDetails.map((item, index) => (
                  <div key={index} className="flex gap-4 items-start text-left">
                    <div className="w-12 h-12 shrink-0 bg-white shadow-sm rounded-xl flex items-center justify-center text-cyan-700 text-xl">
                      {item.icon}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-base">
                        {item.title}
                      </h3>

                      <a
                        href={item.link}
                        target={index === 2 ? "_blank" : undefined}
                        rel={index === 2 ? "noopener noreferrer" : undefined}
                        className="block text-slate-700 font-semibold text-lg md:text-base mt-1 hover:text-cyan-700 transition-colors break-words"
                      >
                        {item.value}
                      </a>

                      <p className="text-gray-500 text-lg mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WHATSAPP BUTTON */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-9 px-6 py-4 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold rounded-lg shadow-md transition-all duration-300"
              >
                <FaWhatsapp size={22} />
                Chat With Us
                <FiArrowUpRight size={19} />
              </a>
            </div>

            {/* RIGHT SMALL ENQUIRY FORM */}
            <div className="lg:col-span-3">
              <div className="bg-white p-6 sm:p-9 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
                <div className="mb-7">
                  <span className="text-cyan-700 font-bold text-lg uppercase tracking-[2px]">
                    Send An Enquiry
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mt-3">
                    How Can We Help You?
                  </h3>

                  <p className="text-gray-500 text-lg mt-2">
                    Share your details and our team will connect with you.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  {/* NAME + PHONE */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                    <div>
                      <label className="block text-lg font-semibold text-slate-700 mb-2">
                        Full Name *
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        maxLength={100}
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-lg font-semibold text-slate-700 mb-2">
                        Mobile Number *
                      </label>

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        required
                        maxLength={10}
                        inputMode="numeric"
                        pattern="[0-9]{10}"
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 transition"
                      />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="block text-lg font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      required
                      maxLength={150}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 transition"
                    />
                  </div>

                  {/* REQUIREMENT */}
                  <div>
                    <label className="block text-lg font-semibold text-slate-700 mb-2">
                      Calibration Requirement *
                    </label>

                    <textarea
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleChange}
                      placeholder="Tell us about your instrument, equipment or service requirement..."
                      rows={4}
                      required
                      maxLength={1500}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 transition resize-none"
                    />
                  </div>

                  {/* ERROR */}
                  {error && (
                    <p className="text-red-600 text-lg" role="alert">
                      {error}
                    </p>
                  )}

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 bg-cyan-700 hover:bg-blue-950 text-white font-bold py-4 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
                  >
                    Send Enquiry
                    <FiSend />
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Your enquiry will be opened in WhatsApp for submission.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LOCATION MAP ================= */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* MAP HEADING */}
          <div className="text-center mb-10">
            <span className="text-cyan-700 font-bold text-lg uppercase tracking-[3px]">
              Find Our Location
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
              Visit Our <span className="text-cyan-700">Office</span>
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-7 text-lg">
              We welcome your enquiries and look forward to assisting you with
              your calibration and measurement requirements.
            </p>
          </div>

          {/* MAP */}
          <div className="relative w-full h-80 md:h-112 rounded-2xl overflow-hidden border border-gray-200 shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5883184708!2d77.37480867409347!3d28.612124685009753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce561cf3dbb3b%3A0xba3247a14821d956!2s21%2C%20B%20Block%20Rd%2C%20B%20Block%2C%20Sector%2064%2C%20Noida%2C%20Uttar%20Pradesh%20201309!5e0!3m2!1sen!2sin!4v1796568439540!5m2!1sen!2sin"
              className="w-full h-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Office Location - Google Maps"
            ></iframe>
          </div>

          {/* ADDRESS BELOW MAP */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-5 mt-7 p-6 bg-[#F5F8FC] rounded-xl">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 bg-white rounded-full flex items-center justify-center text-cyan-700 text-xl shadow-sm">
                <FiMapPin />
              </div>

              <div>
                <h4 className="font-bold text-slate-900">Our Office Address</h4>

                <p className="text-gray-600 text-lg mt-1">
                  B-21, 2nd Floor, Sector-64, Noida - 201301, Uttar Pradesh
                </p>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=21%2C+B+Block+Road%2C+Sector+64%2C+Noida%2C+Uttar+Pradesh+201309"
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-cyan-700 text-white font-bold text-lg rounded-lg hover:bg-blue-950 transition-all duration-300 shadow-sm"
            >
              Get Directions
              <FiArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
