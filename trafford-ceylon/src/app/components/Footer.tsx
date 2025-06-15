"use client";
import Link from "next/link";
import React, { useState } from "react";
import toast from "react-hot-toast";

export const Footer = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      name: (document.getElementById("name") as HTMLInputElement)?.value || "",
      company:
        (document.getElementById("company") as HTMLInputElement)?.value || "",
      email:
        (document.getElementById("email") as HTMLInputElement)?.value || "",
      phone:
        (document.getElementById("phone") as HTMLInputElement)?.value || "",
      inquiry:
        (document.getElementById("inquiry") as HTMLSelectElement)?.value || "",
      message:
        (document.getElementById("message") as HTMLTextAreaElement)?.value ||
        "",
    };

    try {
      const res = await fetch("/api/send-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();
      if (result.success) {
        toast.success("Inquiry sent successfully!");
      } else {
        toast.error("Failed to send inquiry.");
      }
    } catch (err) {
      console.error("Submit error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#3A6802] text-white relative">
      <div className="max-w-[95%] mx-auto px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr] gap-8 sm:items-center">
        {/* Left Column - Information and Customer Service */}
        <div className="space-y-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-semibold mb-4 font-[Times]">
              INFORMATION
            </h3>
            <ul className="space-y-2 pl-3">
              <li>
                <a href="about" className="hover:text-yellow-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="our-teas" className="hover:text-yellow-300">
                  Our Teas
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-4">
              CUSTOMER SERVICE
            </h3>
            <ul className="space-y-2 pl-3">
              <li>
                <a href="faq" className="hover:text-yellow-300">
                  FAQS
                </a>
              </li>
              <li>
                <a href="wholesale" className="hover:text-yellow-300">
                  Wholesale
                </a>
              </li>
              <li>
                <a
                  href="detailed-delivery-information"
                  className="hover:text-yellow-300"
                >
                  Delivery
                </a>
              </li>
              <li>
                <a
                  href="comprehensive-shipping-information"
                  className="hover:text-yellow-300"
                >
                  Shipping
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-4">
              FOLLOW US
            </h3>
            <ul className="space-y-2 pl-3">
              <li>
                <a
                  href="https://www.instagram.com/traffordceylon"
                  className="hover:text-yellow-300"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=100084001728091"
                  className="hover:text-yellow-300"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-4">EMAIL</h3>
            <ul className="space-y-2 pl-3">
              <li>
                <a
                  href="mailto:wholesale@traffordceylon.com"
                  className="hover:text-yellow-300"
                >
                  wholesale@traffordceylon.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@traffordceylon.com"
                  className="hover:text-yellow-300"
                >
                  info@traffordceylon.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Middle Column - Contact Information */}
        <div className="space-y-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-4">MOBILE</h3>
            <ul className="space-y-2 pl-2">
              <li>
                <a href="tel:+15626155561" className=" hover:text-amber-300">
                  +94 70 722 5955
                </a>
              </li>
              <li>
                <a href="tel:+15626155561" className=" hover:text-amber-300">
                  +94 70 733 5955
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-1">
              WHATSAPP
            </h3>
            <a
              href="https://wa.me/94703660278"
              target="_blank"
              rel="noopener noreferrer"
              className="block hover:opacity-80"
            >
              <p className="pl-3 hover:text-amber-300 ">+94 70 366 0278</p>
            </a>
          </div>

          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-4">OFFICE</h3>
            <ul className="space-y-2 pl-3">
              <li>
                <a href="tel:+15626155561" className=" hover:text-amber-300">
                  +1 562 615 5561
                </a>
              </li>

              <li>1800 322 0616</li>
              <li>1800 322 0616</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold font-[Times] mb-4">ADDRESS</h3>
            <div className="space-y-4 pl-3">
              <p>
                167 Madison Avenue
                <br />
                New York NY 10016
                <br />
                United States
              </p>
              <p>
                85 Sri Dhammadara Road
                <br />
                Ratmalana 10390
                <br />
                Sri Lanka
              </p>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="md:col-span-2 lg:col-span-1">
          <h3 className="text-xl font-semibold font-[Times] mb-6">
            SEND YOUR INQUIRY
          </h3>
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-[Times] mb-1"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="John Tyler"
                  className="w-full px-3 py-3 rounded bg-white text-gray-800"
                />
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="block font-[Times] text-sm mb-1"
                >
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  placeholder="Company Name"
                  className="w-full px-3 py-3 rounded bg-white text-gray-800"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="email"
                  className="block font-[Times] text-sm mb-1"
                >
                  Email Address <span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="john@gmail.com"
                  required
                  className="w-full px-3 py-3 rounded bg-white text-gray-800"
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block font-[Times] text-sm mb-1"
                >
                  Phone Number <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="+94 71 123 1234"
                  required
                  className="w-full px-3 py-3 rounded bg-white text-gray-800"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="inquiry"
                className="block font-[Times] text-sm mb-1"
              >
                Nature of Inquiry
              </label>
              <select
                id="inquiry"
                className="w-full px-3 py-3 rounded bg-white text-gray-800"
              >
                <option value="">Select nature of inquiry</option>
                <option value="wholesale">Wholesale</option>
                <option value="retail">Retail</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="message"
                className="block font-[Times] text-sm mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Type your message here..."
                className="w-full px-3 py-3 rounded bg-white text-gray-800"
              ></textarea>
            </div>
            {/* Button aligned right-bottom */}
            <div className="flex justify-end mt-6 ">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`border-2 border-[#E2CB29] text-[#E2CB29] font-medium py-2 px-6 rounded-full transition duration-200 ${
                  isSubmitting
                    ? "opacity-60 cursor-not-allowed"
                    : "hover:scale-105"
                }`}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>
      </div>
      {/* Copyright Bar */}
      <div className="bg-[#E2CB29] py-4">
        <div className="max-w-7xl mx-auto text-[#7D7D7D] px-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>Copyright 2025 Trafford Ceylon Inc © All Rights Reserved</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <Link href="#" className="hover:underline">
              Cookie Policy
            </Link>
            <Link href="#" className="hover:underline">
              Refund & Return Policy
            </Link>
            <Link href="/" className="hover:underline">
              Back to Top
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
