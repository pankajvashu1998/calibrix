import React, { useState } from "react";
import {
  FiArrowRight,
  FiPhone,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiCheckCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const EnquirySection = () => {
  const WHATSAPP_NUMBER = "917567575858";
  // Replace with your business WhatsApp number
  // Example: 919876543210

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    message: "",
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
      setError("Please configure your business WhatsApp number.");
      return;
    }

    const whatsappMessage = `
*NEW CALIBRATION ENQUIRY*

Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Address: ${formData.address}

*Enquiry Details:*
${formData.message}

-------------------------
Enquiry from Website
    `;

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      message: "",
    });
  };

  return (
    <section className="w-full py-16 sm:py-20 lg:py-24 bg-[#F2F6FA] relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full border-30px border-blue-100/60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 ">
          {/* ================= LEFT CONTENT ================= */}
          <div>
            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl  font-extrabold text-blue-950 leading-tight">
              Let's Discuss Your
              <span className="block text-cyan-700 ">
                Calibration Requirements
              </span>
            </h2>

            {/* Description */}
            <p className="text-gray-600 text-base sm:text-lg leading-8 mt-6 max-w-xl">
              Looking for reliable calibration services for your industrial
              instruments or measuring equipment? Get in touch with our team. We
              are here to understand your requirements and assist you with the
              right solution.
            </p>

            {/* Contact Details */}
            <div className="mt-10 space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  <FiPhone className="text-cyan-700 text-xl" />
                </div>

                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Have a Question? Call Us
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="text-blue-950 text-lg sm:text-xl font-bold hover:text-cyan-700 transition-colors"
                  >
                    +91-7567575858
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  <FiMail className="text-cyan-700 text-xl" />
                </div>

                <div>
                  <p className="text-gray-500 text-sm font-medium">Email Us</p>
                  <a
                    href="mailto:info@yourcompany.com"
                    className="text-blue-950 text-base sm:text-lg font-bold hover:text-cyan-700 transition-colors break-all"
                  >
                      calibrix.calibration@gmail.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  <FiMapPin className="text-cyan-700 text-xl" />
                </div>

                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Our Location
                  </p>
                  <p className="text-blue-950 text-base sm:text-lg font-bold">
                   B-21, 2nd Floor, Sector-64, Noida - 201301 (Uttar Pradesh)
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct Button */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-10 px-6 py-4 bg-[#25D366] hover:bg-[#1DA851] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <FaWhatsapp size={23} />
              Chat With Us on WhatsApp
            </a>
          </div>

          {/* ================= RIGHT FORM ================= */}
          <div className="bg-white rounded-2xl  border border-gray-100 p-5 sm:p-8 lg:p-10">
            {/* Form Heading */}
            <div className="mb-8">
              <div className="flex items-center gap-2 text-cyan-700 mb-3">
                <FiMessageCircle size={21} />
                <span className="font-bold text-sm uppercase tracking-wider">
                  Send An Enquiry
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-blue-950">
                Customer Enquiry Form
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Fill in your details and our team will get in touch.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    maxLength={100}
                    className="w-full px-4 py-4 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-100 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    inputMode="numeric"
                    pattern="[0-9]{10}"
                    required
                    className="w-full px-4 py-4 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-100 transition-all"
                  />
                </div>
              </div>

              {/* Email & Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    maxLength={150}
                    className="w-full px-4 py-4 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-100 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Address
                  </label>

                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your address"
                    maxLength={200}
                    className="w-full px-4 py-4 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-100 transition-all"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Your Message *
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your calibration requirements..."
                  rows={5}
                  maxLength={2000}
                  required
                  className="w-full px-4 py-4 rounded-lg border border-gray-200 bg-gray-50 outline-none focus:border-cyan-600 focus:bg-white focus:ring-2 focus:ring-cyan-100 transition-all resize-none"
                ></textarea>
              </div>

              {/* Error */}
              {error && (
                <p className="text-red-600 text-sm font-medium" role="alert">
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center cursor-pointer gap-3 py-4 px-6 bg-red-700 hover:bg-cyan-700 text-white font-bold text-base sm:text-lg rounded-lg transition-all duration-300 hover:shadow-lg group"
              >
                Submit Enquiry on WhatsApp
                <FiArrowRight
                  size={21}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnquirySection;
