"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

export default function WholesaleIntro() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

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
        setIsModalOpen(false);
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
    <section className="px-8 md:px-12 lg:px-24 py-16 bg-white font-[Times]">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#3A6802] mb-14 text-center">
        WELCOME TO OUR WORLD OF TEA!
      </h2>

      <div className="flex flex-col lg:flex-row items-center gap-10">
        {/* Image Section */}
        <div className="w-full lg:hidden px-12 ">
          <Image
            src="/wholesalePagelmg.png"
            alt="Tea sachets and cup"
            width={400}
            height={400}
            className="w-full max-w-[400px] rounded-lg mx-auto"
          />
        </div>
        {/* Text Section */}
        <div className="w-full lg:w-2/3 text-center lg:text-left">
          <p className="text-gray-700 mb-6 text-md sm:text-[19px] leading-relaxed text-justify">
            As a wholesale tea supplier of premium pure Ceylon tea, Trafford
            Ceylon Pvt. Ltd., based in Sri Lanka, partners with our U.S.-based
            counterpart, Trafford Ceylon Inc., to export and import the finest
            Ceylon tea worldwide. Trafford Ceylon Inc., which is FDA-registered,
            specializes in offering premium black, green, herbal, flavored, and
            non-flavored teas, all under our unique branding. Whether
            you&apos;re an individual tea enthusiast or a business looking to
            stock up, we cater to global customers with packaged and bulk
            options tailored to meet your specific needs. Together, we are
            committed to being your tea partner that you can count on for an
            unparalleled tea experience.
          </p>

          <p className="text-gray-800 font-medium mt-12">
            Contact us at{" "}
            <a
              href="mailto:wholesale@traffordceylon.com"
              className="font-bold cursor-pointer"
            >
              wholesale@traffordceylon.com
            </a>{" "}
            for a rewarding longterm partnership.
          </p>

          <div className="mt-6 flex flex-wrap gap-4 justify-center lg:justify-end">
            <button
              onClick={() => router.push("/learn-more")}
              className="border-3 border-[#E2CB29] text-[#E2CB29] hover:bg-[#E2CB29] hover:text-white px-6 py-2 rounded-full transition font-medium"
            >
              Learn More
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-[#3A6802] text-white px-6 py-2 border-3 border-[#3A6802] rounded-full hover:text-[#2c5000] hover:bg-white transition font-medium"
            >
              Inquire
            </button>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full lg:w-1/3 lg:px-13 hidden lg:block">
          <Image
            src="/wholesalePagelmg.png"
            alt="Tea sachets and cup"
            width={400}
            height={400}
            className="w-full max-w-[400px] rounded-lg mx-auto"
          />
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.4)] flex items-center justify-center "
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-xl px-10 py-4 pt-8  shadow-lg max-w-[110vw] max-h-[110vh] overflow-hidden border-2 border-[#E2CB29]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-semibold font-[Times] mb-8 text-[#2c5000] text-center">
                SEND YOUR INQUIRY
              </h3>
              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-[Times] mb-1 text-[#2c5000]"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      placeholder="John Tyler"
                      className="w-full px-3 py-2 rounded bg-white  border border-[#E2CB29]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block font-[Times] text-sm mb-1 text-[#2c5000]"
                    >
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      placeholder="Company Name"
                      className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-[Times] text-sm mb-1 text-[#2c5000]"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      placeholder="john@gmail.com"
                      required
                      className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-[Times] text-sm mb-1 text-[#2c5000]"
                    >
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      placeholder="+94 71 123 1234"
                      required
                      className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="inquiry"
                    className="block font-[Times] text-sm mb-1 text-[#2c5000]"
                  >
                    Nature of Inquiry
                  </label>
                  <select
                    id="inquiry"
                    className="w-full px-3 py-2 rounded bg-white text-gray-800 border border-[#E2CB29]"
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
                    className="block font-[Times] text-sm mb-1 text-[#2c5000]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Type your message here..."
                    className="w-full px-3 py-3 rounded bg-white text-gray-800 border border-[#E2CB29]"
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
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2  rounded-full w-8 h-8 flex items-center justify-center text-[#2c5000] font-bold  "
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
