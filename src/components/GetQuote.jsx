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

  const whatsappNumber = "91XXXXXXXXXX";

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

        <div className="relative max-w-7xl mx-auto px-8  py-16 md:py-28 mt-10">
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

      {/* ================= ENQUIRY SECTION ================= */}
      <section className="bg-gray-50  py-16 md:py-24 ">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14 items-start">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-2 pt-2">
              

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4 leading-tight">
                How Can We
                <span className="text-blue-800"> Help You?</span>
              </h2>

              <p className="text-gray-500 mt-5 leading-relaxed text-sm md:text-base">
                We believe every great project starts with a conversation. Send
                us your enquiry and let's discuss how we can help you.
              </p>

              {/* Contact Info */}
              <div className="mt-10 space-y-7">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center">
                    <FiPhone size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">Call Us</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Have questions? Talk to our team.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center">
                    <FiMail size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">Email Us</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Send us your queries anytime.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center">
                    <FiClock size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-gray-900">Quick Response</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Our team will get back to you soon.
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="mt-12 bg-[#e8f7ee] border border-green-100 rounded-2xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center shrink-0">
                  <FaWhatsapp size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-gray-900">Prefer WhatsApp?</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Send your enquiry directly through WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl md:rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/50 p-3 sm:p-10">
                <div className="mb-8">
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                    Send Us an Enquiry
                  </h2>

                  <p className="text-gray-500 text-sm mt-2">
                    Fill out the form below. We'll be happy to help.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* NAME */}
                    <div>
                      <label className={labelClass}>Your Name *</label>

                      <div className="relative">
                        <FiUser className="absolute left-4 top-4 text-gray-400" />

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
                        <p className="text-red-500 text-xs mt-2">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* PHONE */}
                    <div>
                      <label className={labelClass}>Mobile Number *</label>

                      <div className="relative">
                        <FiPhone className="absolute left-4 top-4 text-gray-400" />

                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          maxLength={10}
                          placeholder="Enter mobile number"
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
                    <div>
                      <label className={labelClass}>
                        Email Address
                        <span className="text-gray-400 font-normal">
                          {" "}
                          (Optional)
                        </span>
                      </label>

                      <div className="relative">
                        <FiMail className="absolute left-4 top-4 text-gray-400" />

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          className={`${inputClass} pl-11`}
                        />
                      </div>
                    </div>

                    {/* ENQUIRY TYPE */}
                    <div>
                      <label className={labelClass}>Enquiry Type *</label>

                      <select
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select enquiry type</option>
                        <option value="Wedding Invitation">
                          Wedding Invitation
                        </option>
                        <option value="Digital Invitation">
                          Digital Invitation
                        </option>
                        <option value="Engagement Invitation">
                          Engagement Invitation
                        </option>
                        <option value="Birthday Invitation">
                          Birthday Invitation
                        </option>
                        <option value="Other Enquiry">Other Enquiry</option>
                      </select>

                      {errors.enquiryType && (
                        <p className="text-red-500 text-xs mt-2">
                          {errors.enquiryType}
                        </p>
                      )}
                    </div>

                    {/* MESSAGE */}
                    <div className="md:col-span-2">
                      <label className={labelClass}>Your Message *</label>

                      <div className="relative">
                        <FiMessageSquare className="absolute left-4 top-4 text-gray-400" />

                        <textarea
                          name="message"
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell us how we can help you..."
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

                  {/* SUBMIT BUTTON */}
                  <button
                    type="submit"
                    className="w-full mt-8 bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/20 group"
                  >
                    <FaWhatsapp size={21} />
                    Submit Enquiry
                    <FiArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>

                  <p className="text-center text-xs text-gray-400 mt-5">
                    By submitting this form, you agree to contact us through
                    WhatsApp regarding your enquiry.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default GetQuote;
