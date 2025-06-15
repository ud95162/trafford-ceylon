import React from "react";

const faqsDataAbout = [
  {
    title: "Where can I purchase Trafford Teas?",
    details:
      "For wholesale quantities of Trafford teas, please contact us directly, as we only sell wholesale. This will ensure you have access to the best options tailored to your needs. Inventory can vary day to day, so reaching out will help us provide you with the most accurate availability information.",
  },
  {
    title: "How do I brew Trafford Tea?",
    details:
      "To achieve the best cup of Trafford Tea we recommend you to follow the brewing instructions on the back panel of each tea carton. These instructions are also found on the back of each individual Trafford tea envelope.",
  },
];
const faqsDataGeneral = [
  {
    title: "Where can I purchase Trafford Teas? (general)",
    details:
      "For wholesale quantities of Trafford teas, please contact us directly, as we only sell wholesale. This will ensure you have access to the best options tailored to your needs. Inventory can vary day to day, so reaching out will help us provide you with the most accurate availability information.",
  },
  {
    title: "How do I brew Trafford Tea? (general)",
    details:
      "To achieve the best cup of Trafford Tea we recommend you to follow the brewing instructions on the back panel of each tea carton. These instructions are also found on the back of each individual Trafford tea envelope.",
  },
];
const faqsDataSupport = [
  {
    title: "Where can I purchase Trafford Teas? (support)",
    details:
      "For wholesale quantities of Trafford teas, please contact us directly, as we only sell wholesale. This will ensure you have access to the best options tailored to your needs. Inventory can vary day to day, so reaching out will help us provide you with the most accurate availability information.",
  },
  {
    title: "How do I brew Trafford Tea? (support)",
    details:
      "To achieve the best cup of Trafford Tea we recommend you to follow the brewing instructions on the back panel of each tea carton. These instructions are also found on the back of each individual Trafford tea envelope.",
  },
];
const faqsDataShipping = [
  {
    title: "Where can I purchase Trafford Teas? (shipping)",
    details:
      "For wholesale quantities of Trafford teas, please contact us directly, as we only sell wholesale. This will ensure you have access to the best options tailored to your needs. Inventory can vary day to day, so reaching out will help us provide you with the most accurate availability information.",
  },
  {
    title: "How do I brew Trafford Tea? (shipping)",
    details:
      "To achieve the best cup of Trafford Tea we recommend you to follow the brewing instructions on the back panel of each tea carton. These instructions are also found on the back of each individual Trafford tea envelope.",
  },
];
const faqsDataDelivery = [
  {
    title: "Where can I purchase Trafford Teas? (delivery)",
    details:
      "For wholesale quantities of Trafford teas, please contact us directly, as we only sell wholesale. This will ensure you have access to the best options tailored to your needs. Inventory can vary day to day, so reaching out will help us provide you with the most accurate availability information.",
  },
  {
    title: "How do I brew Trafford Tea? (delivery)",
    details:
      "To achieve the best cup of Trafford Tea we recommend you to follow the brewing instructions on the back panel of each tea carton. These instructions are also found on the back of each individual Trafford tea envelope.",
  },
];
const faqsDataOther = [
  {
    title: "Where can I purchase Trafford Teas? (other)",
    details:
      "For wholesale quantities of Trafford teas, please contact us directly, as we only sell wholesale. This will ensure you have access to the best options tailored to your needs. Inventory can vary day to day, so reaching out will help us provide you with the most accurate availability information.",
  },
  {
    title: "How do I brew Trafford Tea? (other)",
    details:
      "To achieve the best cup of Trafford Tea we recommend you to follow the brewing instructions on the back panel of each tea carton. These instructions are also found on the back of each individual Trafford tea envelope.",
  },
];
const FAQS = () => {
  return (
    <section className="justify-end mb-20">
      {/* Search bar */}
      <div className="flex flex-col sm:flex-row justify-center md:justify-end items-start sm:items-center md:mr-20 mt-12 mb-6 gap-4">
        <div className="flex pl-20 items-center gap-4">
          <div className="flex justify-end">
            <div className="flex items-center bg-white px-4 py-5 rounded-full shadow-sm transition-all duration-300 ease-in-out h-8">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-500 transition-all duration-300 w-6 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 3.5a7.5 7.5 0 0013.15 13.15z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                className="ml-2 outline-none w-full text-xs text-gray-600"
                style={{ minWidth: 0 }}
              />
              <select className="ml-2 text-gray-700 text-xs bg-transparent outline-none h-6">
                <option>All</option>
                <option>Tea</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Heading */}
      <h2 className="text-2xl md:text-4xl lg:text-4xl font-bold text-[#3A6802] mb-14 text-center">
        Trafford Ceylon Tea : Your Go-To FAQs Answered Here
      </h2>

      {/* FAQ Cards about  */}
      <div className="w-5/6 mx-auto flex items-center gap-2 mb-4">
        <p className="flex items-center justify-center w-5 h-5 rounded-full border border-gray-500 text-gray-700 text-sm">
          i
        </p>
        <p className="text-lg text-gray-800">About</p>
      </div>
      {faqsDataAbout.map((faq, index) => (
        <div
          key={index}
          className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {faq.title}
          </h3>
          <p className="text-gray-700 text-md leading-relaxed">{faq.details}</p>
        </div>
      ))}
      {/*  General Questions */}
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="lucide lucide-layout-dashboard-icon lucide-layout-dashboard"
        >
          <rect width="7" height="9" x="3" y="3" rx="1" />
          <rect width="7" height="5" x="14" y="3" rx="1" />
          <rect width="7" height="9" x="14" y="12" rx="1" />
          <rect width="7" height="5" x="3" y="16" rx="1" />
        </svg>

        <p className="text-lg text-gray-800 font-medium">General Questions</p>
      </div>
      {faqsDataGeneral.map((faq, index) => (
        <div
          key={index}
          className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {faq.title}
          </h3>
          <p className="text-gray-700 text-md leading-relaxed">{faq.details}</p>
        </div>
      ))}
      {/* Other Questions */}
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path d="M12 17.27L18.18 21 16.54 13.97 22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
        <p className="text-lg text-gray-800 font-medium">Other Questions</p>
      </div>
      {faqsDataOther.map((faq, index) => (
        <div
          key={index}
          className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {faq.title}
          </h3>
          <p className="text-gray-700 text-md leading-relaxed">{faq.details}</p>
        </div>
      ))}
      {/* Delivery Section */}
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
          className="lucide lucide-package-icon lucide-package"
        >
          <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
          <path d="M12 22V12" />
          <polyline points="3.29 7 12 12 20.71 7" />
          <path d="m7.5 4.27 9 5.15" />
        </svg>

        <p className="text-lg text-gray-800 font-medium">Delivery</p>
      </div>
      {faqsDataDelivery.map((faq, index) => (
        <div
          key={index}
          className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {faq.title}
          </h3>
          <p className="text-gray-700 text-md leading-relaxed">{faq.details}</p>
        </div>
      ))}
      {/* Shipping Questions */}
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-700"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4a2 2 0 001-1.73z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.3 7L12 12.01 20.7 7"
          />
        </svg>

        <p className="text-lg text-gray-800 font-medium">Shipping</p>
      </div>
      {faqsDataShipping.map((faq, index) => (
        <div
          key={index}
          className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {faq.title}
          </h3>
          <p className="text-gray-700 text-md leading-relaxed">{faq.details}</p>
        </div>
      ))}
      {/* Support Questions */}
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-gray-700"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <line x1="4.93" y1="4.93" x2="9.17" y2="9.17" />
          <line x1="14.83" y1="14.83" x2="19.07" y2="19.07" />
          <line x1="14.83" y1="9.17" x2="19.07" y2="4.93" />
          <line x1="4.93" y1="19.07" x2="9.17" y2="14.83" />
        </svg>

        <p className="text-lg text-gray-800 font-medium">Support</p>
      </div>
      {faqsDataSupport.map((faq, index) => (
        <div
          key={index}
          className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {faq.title}
          </h3>
          <p className="text-gray-700 text-md leading-relaxed">{faq.details}</p>
        </div>
      ))}
    </section>
  );
};

export default FAQS;
