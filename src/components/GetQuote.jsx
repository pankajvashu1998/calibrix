import React, { useState } from "react";
import {
  FiUser,
  FiPhone,
  FiMail,
  FiMessageSquare,
  FiArrowRight,
  FiMapPin,
  FiClock,
  FiCheckCircle,
  FiChevronRight,
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

const GetQuote = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    enquiryType: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const whatsappNumber = "917567575858";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid 10-digit mobile number";
    }

    if (!formData.enquiryType) {
      newErrors.enquiryType = "Please select an enquiry type";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    const whatsappMessage = `
*NEW WEBSITE ENQUIRY*
━━━━━━━━━━━━━━━━━━

*Name:* ${formData.name}
*Mobile:* ${formData.phone}
*Email:* ${formData.email || "Not provided"}
*Enquiry Type:* ${formData.enquiryType}

*Message:*
${formData.message}

━━━━━━━━━━━━━━━━━━
Enquiry received from website.
`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 outline-none text-gray-800 placeholder:text-gray-400 focus:border-blue-800 focus:ring-2 focus:ring-blue-100 transition-all duration-300";

  const labelClass = "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <main className="w-full bg-white">
      {/* ================= HEADER / SUB HEADER ================= */}
      <section className="relative bg-[url('/13.jpeg')] bg-center bg-cover overflow-hidden">
        {/* Linear White Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-white via-white/80 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-8  py-16 md:py-28 mt-15">
          <div className="max-w-3xl">
            {/* Small Heading */}
            <span className="inline-block text-xs md:text-xl uppercase tracking-[0.20em] text-blue-800 font-bold mb-4">
              We'd Love To Hear From You
            </span>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl flex gap-3  flex-col sm:flex-row font-extrabold text-blue-950 leading-tight">
              Let's Start a
              <span className="block text-cyan-700">Conversation.</span>
            </h1>

            {/* Description */}
            <p className="text-gray-700 text-sm  md:text-lg mt-6 leading-relaxed ">
              Every great relationship begins with a conversation. Whether you
              have a question, need more information, or are looking for the
              perfect solution, we're here to help.
            </p>

            <p className="text-gray-600 text-sm md:text-lg mt-3 leading-relaxed ">
              Tell us what you're looking for, share your ideas, and let our
              team guide you with the right support. We look forward to hearing
              from you and making your experience truly special.
            </p>
          </div>
        </div>
      </section>

      {/* ================= PROFESSIONAL ENQUIRY SECTION ================= */}
      <section className="relative bg-linear-to-b from-white to-gray-50 py-16 md:py-24 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute top-20 right-0 w-72 h-72 bg-blue-100/40 blur-3xl rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-50 blur-3xl rounded-full pointer-events-none"></div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10 items-stretch">
            {/* LEFT CONTACT PANEL */}
            <div className="lg:col-span-2 bg-[#102B50] rounded-3xl p-7 md:p-9 text-white relative overflow-hidden">
              {/* Decorative Circles */}
              <div className="absolute -top-16 -right-16 w-48 h-48 border border-white/10 rounded-full"></div>
              <div className="absolute -top-8 -right-8 w-32 h-32 border border-white/10 rounded-full"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-400/10 rounded-full blur-2xl"></div>

              <div className="relative z-10">
                <span className="text-blue-300 text-xs font-bold uppercase tracking-[0.2em]">
                  Contact Information
                </span>

                <h3 className="text-2xl md:text-3xl font-bold mt-4 leading-snug">
                  We're Here To
                  <span className="block text-blue-300">Help You.</span>
                </h3>

                <p className="text-blue-100/70 text-sm leading-relaxed mt-4">
                  Reach out to us for calibration enquiries, service
                  information, quotations or any technical assistance. We would
                  be happy to help.
                </p>

                {/* Contact Details */}
                <div className="mt-10 space-y-7">
                  {/* Phone */}
                  <a
                    href="tel:+917567575858"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-blue-300 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <FiPhone size={21} />
                    </div>

                    <div>
                      <p className="text-blue-200/60 text-xs uppercase tracking-wider font-semibold">
                        Call Us
                      </p>
                      <p className="text-white font-semibold mt-1 group-hover:text-blue-300 transition">
                        +91-7567575858
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:calibrix.calibration@gmail.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-blue-300 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <FiMail size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-blue-200/60 text-xs uppercase tracking-wider font-semibold">
                        Email Us
                      </p>
                      <p className="text-white font-semibold mt-1 break-all group-hover:text-blue-300 transition">
                        calibrix.calibration@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* Response */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-blue-300">
                      <FiClock size={21} />
                    </div>

                    <div>
                      <p className="text-blue-200/60 text-xs uppercase tracking-wider font-semibold">
                        Customer Support
                      </p>
                      <p className="text-white font-semibold mt-1">
                        Quick & Reliable Assistance
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Box */}
                <div className="mt-10 p-5 rounded-2xl bg-white/10 border border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-green-500 flex items-center justify-center text-white shrink-0">
                      <FaWhatsapp size={24} />
                    </div>

                    <div>
                      <h4 className="font-bold text-white">
                        Connect on WhatsApp
                      </h4>
                      <p className="text-blue-100/60 text-xs mt-1">
                        Have a quick question? Message us directly.
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://wa.me/917567575858"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white text-sm font-bold transition-all duration-300"
                  >
                    <FaWhatsapp size={19} />
                    Chat With Us
                    <FiArrowRight size={17} />
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT ENQUIRY FORM */}
            <div className="lg:col-span-3 bg-white rounded-3xl border border-gray-200/80 shadow-[0_15px_60px_rgba(15,40,80,0.07)] p-6 sm:p-9 md:p-11">
              {/* Form Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-9">
                <div>
                  <span className="text-blue-900 text-lg font-bold uppercase tracking-widest">
                    Enquiry Form
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
                    Send Us a Message
                  </h3>

                  <p className="text-gray-500 text-sm mt-2">
                    Fill in your details and we'll get back to you.
                  </p>
                </div>

                <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-blue-50 text-blue-800 items-center justify-center">
                  <FiMessageSquare size={27} />
                </div>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
                  {/* NAME */}
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <div className="relative mt-2">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-2">{errors.name}</p>
                    )}
                  </div>

                  {/* PHONE */}
                  <div>
                    <label className={labelClass}>Mobile Number *</label>
                    <div className="relative mt-2">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={10}
                        placeholder="Enter 10-digit mobile number"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-2">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div className="md:col-span-2">
                    <label className={labelClass}>
                      Email Address{" "}
                      <span className="text-gray-400 font-normal">
                        (Optional)
                      </span>
                    </label>
                    <div className="relative mt-2">
                      <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  {/* MESSAGE */}
                  <div className="md:col-span-2">
                    <label className={labelClass}>Your Message *</label>
                    <div className="relative mt-2">
                      <FiMessageSquare className="absolute left-4 top-4 text-gray-400" />
                      <textarea
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please describe your enquiry or requirements..."
                        className={`${inputClass} pl-11 resize-none`}
                      ></textarea>
                    </div>
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-2">
                        {errors.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full cursor-pointer mt-8 bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/20 group"
                >
                  <FaWhatsapp size={21} />
                  Submit Enquiry
                  <FiArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <p className="text-center text-xs text-gray-400 mt-5 leading-relaxed">
                  By submitting this form, you agree to be contacted by our team
                  regarding your enquiry through WhatsApp.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GetQuote;
