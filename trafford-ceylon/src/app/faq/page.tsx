// app/faq/page.tsx

"use client"
import React, { useState } from "react";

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
  {
    title: "Can I drink Trafford Tea cold or over ice?",
    details:
      "Trafford teas could be consumed either way cold or over ice. But to achieve desired results during digestion we recommend you to consume hot teawhich may be prepared according to instructions given on the tea carton.To prepare cold tea, brew according to instructions on the tea carton and allow it to cool at room temperature.For iced tea follow the same brewing instructions on the tea carton but here you need to use 2 tea bags for every 8 oz of water. Steep for 3-4 minutes andallow to cool at room temperature. Now pour the cold tea into a glass over ice.You may sweeten or add lemon according to your preference.",
  },
  {
    title: "Are Trafford Teas organic?",
    details:
      "We strive to bring high-quality Ceylon Black Teas into the market with natural flavoring ingredients, at a competitive price. Currently, our tea blends are not organic but, we anticipate introducing organic tea into our product range in the near future.",
  },
  {
    title: "Do Trafford Teas contain gluten?",
    details:
      "Trafford tea is gluten-free. We firmly confirm this statement with all our Flavored Ceylon black tea products.",
  },
  {
    title: "Are your teas vegan?",
    details: "ur teas are vegan",
  },
  {
    title: "Do Trafford teas contain any known allergens?",
    details:
      "We assure that Trafford tea is free from all the 14 major food allergens",
  },
  {
    title: "Is our tea naturally flavored",
    details: "All our teas are naturally flavored.",
  },
  {
    title: "Are your teas Kosher certified?",
    details: "Our Teas are not Kosher certified.",
  },
  {
    title:
      "Can I drink Trafford tea if I am nursin . Pregnant have medical conditions or taking an medications?",
    details:
      "All our Trafford tea products are derived from Ceylon black tea and flavored using natural flavoring ingredients and could be safely consumed by people of all ages, sick, pregnant, etc., and can be consumed as an anytime beverage next to the water without incurring any health hazards. Instead, drinking Ceylon black tea is beneficial if consumed on a regular basis due to its anti-oxidant properties which are useful to maintain a healthy immune system. Ceylon black tea had been consumed lavishly as a beverage in Ceylon (now Sri Lanka)starting as early as 1868.",
  },
  {
    title: "Do Trafford Teas contain caffeine?",
    details:
      "Trafford Ceylon tea has a caffeine content of approx. 28mg per 8 oz prepared tea. This content is much less than the caffeine in a cup of coffee, and as such, it is healthier to drink tea than to drink coffee. Tea when consumed is said to increase awareness and stimulation and provides a calming effect to your system.",
  },
  {
    title: "Are your tea ags reusable.",
    details: "Each tea bag is good for one brew.",
  },
  {
    title: "Do Trafford teas expire?",
    details:
      "The potency of our Trafford teas is ensured by the packaging used to retain freshness, quality, flavor and aroma for a period upto 3 years. The manufactured and best before dates are found on the bottom panel of carton.",
  },
];
const faqsDataGeneral = [
  {
    title: "What makes Ceylon tea exceptional?",
    details:
      "Ceylon tea, cultivated in the breathtaking landscapes of Sri Lanka, boasts unparalleled flavor, aroma, and character. Our tea reflects the unique terroir and meticulous cultivation techniques of this region. Experience the magic of Ceylon tea with Trafford Ceylon and uncover what sets it apart.",
  },
  {
    title: "How do you maintain the high quality of your tea for export?",
    details:
      "Our commitment to quality begins with the careful selection of tea leaves and extends to our state-of-the-art production facilities. Trafford Ceylonadheres to stringent quality control measures, ensuring that our tea meets international standards and exceeds expectations. It's this dedication that makes our Ceylon tea the preferred choice for global export.",
  },
  {
    title:
      "Can I purchase Trafford Ceylon tea online for personal use or business purposes?",
    details:
      "Trafford Ceylon tea is exclusively available for B2B customers, and we specialize in bulk wholesale sales. Unfortunately, this means that individuals looking to purchase Trafford Ceylon tea for personal use will not be able to do so through our online platform. Our offerings are tailored specifically for businesses that wish to buy in larger quantities, ensuring that we meet the needs of our wholesale clientele effectively. If you're interested in purchasing tea for business purposes, please feel free to contact us for more information on our products and pricing options.",
  },
  {
    title:
      "Is wholesale or bulk purchasing available for businesses and distributors?",
    details:
      "Yes, we offer flexible wholesale and bulk purchasing options. For businesses and distributors interested in larger quantities of our premium Ceylon tea, please contact our dedicated team. We'll be delighted to discuss tailored solutions to meet your requirements and ensure a seamless partnership.",
  },
  {
    title:
      "Do you provide private labeling services for businesses looking to brand their own Ceylon tea?",
    details:
      "Yes, we do! Trafford Ceylon offers private labeling services, allowing businesses to customize and brand our premium Ceylon teas as their own. Whether you're a tea distributor, retailer, or hospitality provider, our team can work closely with you to create a bespoke tea line that meets your unique specifications.",
  },
  {
    title: "How does Trafford Ceylon contribute to sustainability?",
    details:
      "Sustainability is at the heart of our operations. We employ eco-friendly farming practices, engage in responsible sourcing, and use environmentally- conscious packaging. Trafford Ceylon is committed to reducing our carbon footprint and supporting the communities that cultivate our cherished Ceylon tea.",
  },
];
const faqsDataSupport = [
  {
    title: "Returns and Exchanges",
    details:
      "We vouch for all Trafford Tea products. Due to the fact that tea is consumable and also, adhering to the Health Code Regulations, we are unable to accept returns and exchanges.",
  },
  {
    title: "Damaged or Wrong Item Sent",
    details:
      "In the event, your order was damaged in transit or you have received the wrong order, please email us at info@traffordceylon.com or send a message on live chat within 30 days of purchase for us to make it right.",
  },
];

const deliveryPolicySections = [
  {
    title: "1. Order Confirmation and Payments",
    content:
      "Upon acceptance of the quotation, an initial payment of 50% of the total order value is required to confirm your order. The remaining 50% will be due when the products are ready for shipping.",
  },
  {
    title: "2. Delivery Timeline",
    content:
      "The estimated delivery time is 8-9 weeks from the date of quotation acceptance and receipt of the initial 50% payment with DDP and CIF shipping. For Fob shipping, delivery of product is 4 weeks.",
  },
  {
    title: "3. Dispatch and Shipping Preparation",
    content:
      "Upon completion of the manufacturing and quality checks, your order will be prepared for shipping. This process may take up to 3 weeks.",
  },
  {
    title: "4. Shipping and Transit",
    content:
      "After the shipping preparation, the products will be dispatched and transported to the specified delivery address. Transit times may vary based on your location and transportation mode.",
  },
  {
    title: "5. Tracking Information",
    content:
      "Once the products are shipped, you will receive a tracking number and relevant shipping information. You can use this information to track the progress of your delivery.",
  },
  {
    title: "6. Delivery Scheduling",
    content:
      "Our logistics team will coordinate with you to schedule the delivery within the 8-9 week timeframe for DDP and CIF Shipping and 4 weeks for FOB shipping, ensuring it aligns with your availability and delivery preferences.",
  },
  {
    title: "7. Delivery Confirmation",
    content:
      "A delivery confirmation will be required upon receipt of your order. Please ensure a responsible party is available at the delivery address to confirm the delivery and inspect the products.",
  },
  {
    title: "8. Contact for Inquiries",
    content: `If you have any inquiries or need further assistance regarding your delivery, feel free to reach out to our customer support team at <a href="mailto:wholesale@traffordceylon.com" class="font-bold cursor-pointer">wholesale@traffordceylon.com</a>.`,
  },
];
const shippingDetails = [
  {
    title: "1. Order Confirmation and Payments:",
    details:
      "Upon acceptance of the quotation, an initial payment of 50% of the total order value is required to confirm your order. The remaining 50% will be due when the products are ready for shipping.",
  },
  {
    title: "2. Shipping Timeline",
    sections: [
      {
        subtitle: "a. FOB (Free On Board):",
        details:
          "For FOB, the estimated time is ready for shipping is 4 weeks from the date of quotation acceptance and receipt of the initial 50% payment.",
      },
      {
        subtitle:
          "b. DDP (Delivered Duty Paid) and CIF (Cost, Insurance, and Freight):",
        details:
          "For DDP and CIF, the estimated shipping time is 8-9 weeks from the date of quotation acceptance and receipt of the initial 50% payment. Please plan your schedule accordingly.",
      },
    ],
  },
  {
    title: "3.Shipping Methods:",
    sections: [
      {
        subtitle: "a. FOB (Free on Board):",
        details:
          "With FOB, we will handle the logistics up to the port of loading. All subsequent shipping costs, risks, and responsibilities are transferred to you (the buyer) before the goods are loaded onto the ship.",
      },
      {
        subtitle:
          "b. DDP (Delivered Duty Paid) and CIF (Cost, Insurance, and Freight):",
        details:
          "For DDP and CIF, you will settle the total cost of shipping when the products arrive at the designated port, upon our notification of their arrival and before clearance from the port.",
      },
    ],
  },
  {
    title: "4.Shipping Preparation and Coordination:",
    details:
      "Once the products are ready for shipping, we will coordinate with you to confirm the shipping details and provide the final invoice for the remaining 50% payment.",
  },
  {
    title: "5.Shipping Documentation and Customs Clearance:",
    details:
      "For FOB and CIF shipping methods, we will provide all necessary shipping documentation, including the bill of lading, packing list, commercial invoice and any other required documents for customs clearance at the port of destination. For DDP shipping we will handle all shipping documentation and customs clearance.",
  },
  {
    title: "6.Tracking and Status Updates:",
    details:
      "Upon shipment, we will provide you with a tracking number and relevant shipping information, allowing you to track the progress of your shipment.",
  },
  {
    title: "7.Receiving the Shipment:",
    details:
      "It's essential to have a designated individual at the delivery location to receive and inspect the shipment upon arrival. Please ensure timely acceptance to avoid any delays or additional costs.",
  },
  {
    title: "8.Contact for Inquiries:",
    details:
      "Should you have any inquiries or need further assistance regarding shipping, feel free to reach out to our dedicated shipping department at wholesale@traffordceylon.com .",
  },
];

const faqsDataOther = [
  {
    title: "What makes Sri Lanka a significant tea exporter?",
    details:
      "Sri Lanka, formerly known as Ceylon, is renowned for its ideal climate, diverse terroirs, and rich tea heritage. These factors contribute to the production of high-quality teas with unique flavors, making it one of the world's top tea-exporting nations..",
  },
  {
    title: "What are the key types of tea exported from Sri Lanka?",
    details:
      "Sri Lanka primarily exports black tea, which includes various grades like OP (Orange Pekoe), BOP (Broken Orange Pekoe), and more. Additionally, Sri Lanka is known for its specialty teas, including green tea, white tea, and flavored teas, which have gained popularity in international markets.",
  },
  {
    title: "Are there any quality standards for Sri Lankan tea exports?",
    details:
      "Yes, Sri Lankan tea exports are subject to stringent quality standards set by the Sri Lanka Tea Board. These standards encompass various aspects, including appearance, flavor, aroma, and chemical composition. Compliance with these standards is essential for successful exports.",
  },
  {
    title: "How can I ensure the quality of the tea I export from Sri Lanka?",
    details:
      "To maintain tea quality, it's crucial to source from reputable tea estates and producers. Establish quality control processes, conduct regular inspections, and engage in rigorous testing to meet international quality standards. Collaborating with established tea exporters can also help ensure quality.",
  },
  {
    title: "What are the major international markets for Sri Lankan tea?",
    details:
      "Sri Lankan tea enjoys a global presence, with key export markets including the United States, the United Kingdom, Russia, Middle Eastern countries, and Japan. The choice of market depends on the type of tea you export and your target audience.",
  },
  {
    title: "How do I handle the logistics of exporting tea from Sri Lanka?",
    details:
      "Export logistics involve packaging, transportation, documentation, and compliance with import regulations in the destination country. It's advisable to partner with experienced logistics companies and export professionals who can assist with these critical aspects of the export process.",
  },
  {
    title: "Can I export private label teas from Sri Lanka?",
    details:
      "Yes, Sri Lanka offers opportunities for private labeling. You can collaborate with tea producers or estates to create custom blends and packaging for your brand. Ensure that your products meet labeling and quality standards in both Sri Lanka and your target market.",
  },
];
const FAQS = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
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
              <select
                className="ml-2 text-gray-700 text-md bg-transparent outline-none h-6"
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
              >
                <option>All</option>
                <option>About</option>
                <option>General</option>
                <option>Delivery</option>
                <option>Shipping</option>
                <option>Support</option>
                <option>Other</option>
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
      {(selectedFilter === "All" || selectedFilter === "About") && (
        <>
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
          <p className="text-gray-700 text-md leading-relaxed text-justify">
            {faq.details}
          </p>
        </div>
      ))}
      </>
    )}
      {/*  General Questions */}
       {(selectedFilter === "All" || selectedFilter === "General") && (
        <>
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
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
          <p className="text-gray-700 text-md leading-relaxed text-justify">
            {faq.details}
          </p>
        </div>
      ))}
      </>
    )}
      {/* Other Questions */}
       {(selectedFilter === "All" || selectedFilter === "Other") && (
        <>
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
          <p className="text-gray-700 text-md leading-relaxed text-justify">
            {faq.details}
          </p>
        </div>
      ))}
      </>
    )}
      {/* Delivery Section */}
       {(selectedFilter === "All" || selectedFilter === "Delivery") && (
        <>
      <div className="w-5/6 mx-auto flex items-center gap-2 mt-8 mb-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-package-icon lucide-package"
        >
          <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
          <path d="M12 22V12" />
          <polyline points="3.29 7 12 12 20.71 7" />
          <path d="m7.5 4.27 9 5.15" />
        </svg>

        <p className="text-lg text-gray-800 font-medium">Delivery</p>
      </div>
      <div className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Delivery Information
        </h3>
        <div className="text-gray-700 text-md leading-relaxed md:pl-6 text-justify">
          {deliveryPolicySections.map((section, index) => (
            <div key={index} className="mb-8">
              <h4 className="font-semibold text-lg mb-3">{section.title}</h4>
              <p dangerouslySetInnerHTML={{ __html: section.content }} />
            </div>
          ))}
        </div>
      </div>
      </>
    )}
      {/* Shipping Questions */}
       {(selectedFilter === "All" || selectedFilter === "Shipping") && (
        <>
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

      <div className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          Shipping Information
        </h3>
        <div className="space-y-1">
          {shippingDetails.map((section, i) => (
            <div key={i} className="bg-green-100 md:p-4 py-4 rounded">
              <h3 className="text-lg font-semibold">{section.title}</h3>

              {/* If section has subsections */}
              {section.sections ? (
                section.sections.map((sub, j) => (
                  <div key={j} className="mt-4">
                    <h4 className="font-medium mb-2">{sub.subtitle}</h4>
                    <p className="text-gray-700 text-justify">{sub.details}</p>
                  </div>
                ))
              ) : (
                // If section has direct details
                <p className="text-gray-700 mt-2 md:ml-2 text-justify">
                  {section.details}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
      </>
    )}

      {/* Support Questions */}
       {(selectedFilter === "All" || selectedFilter === "Support") && (
        <>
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
          <p className="text-gray-700 text-md leading-relaxed text-justify">
            {faq.details}
          </p>
        </div>
      ))}
      <div className="w-5/6 mx-auto bg-green-100 p-6 mt-4 rounded-md shadow-sm">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Refunds</h3>
        <p className="text-gray-700 text-md leading-relaxed">
          Contact us at{" "}
          <a
            href="mailto:wholesale@traffordceylon.com"
            className="font-bold cursor-pointer"
          >
            wholesale@traffordceylon.com
          </a>{" "}
          for questions related to refunds.
        </p>
      </div>

      </>
    )}
    </section>
  );
};

export default FAQS;
