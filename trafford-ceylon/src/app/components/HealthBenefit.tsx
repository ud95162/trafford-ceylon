"use client";
import Image from "next/image";

export default function CeylonBlackTeaSection() {
  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-7xl mx-auto">
        {/* Main Content Container */}
        <div className="flex flex-col md:flex-row items-start lg:gap-12">
          {/* Image Section */}
          <div className="w-full md:w-2/3 lg:w-1/2 flex justify-center lg:justify-start">
            <div className="p-6 sm:p-8 max-w-lg w-full md:mt-12 lg:mt-1 md:h-[350px]">
              <Image
                width={500}
                height={300}
                src="/healthbenefit.png" // Make sure this file exists in /public
                alt="Tea product collection"
                className="rounded-lg object-cover h-full"
              />
            </div>
          </div>

          {/* Text Content Section */}
          <div className="w-full">
            <div className="bg-white p-6 sm:p-10  text-gray-700 text-md sm:text-[19px] leading-relaxed font-[Times] text-justify h-full flex flex-col justify-between">
              {/* Header */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3A6802] text-left  mb-4 font-[Times]">
                Health Benefits of Ceylon Black Tea
              </h1>
              <div>
                <p className="mb-4 mt-0 lg:mt-7">
                  Hailing from the highlands of Sri Lanka, once known as Ceylon,
                  Ceylon Black Tea is globally celebrated for its exceptional
                  quality. This tea’s journey starts with the careful
                  hand-plucking of a bud and two leaves, then a meticulous
                  transformation through withering, fermenting, and drying in
                  our state-of-the-art facilities. <br />
                  The result? A tea that’s truly second to none.
                </p>
              </div>

              {/* Button aligned right-bottom */}
              <div className="flex justify-start mt-6">
                
                <a
                  href="/ceylon-black-tea"
                  className="border-2 border-[#E2CB29] text-[#E2CB29] font-medium py-2 px-6 rounded-full hover:scale-110 transition duration-200 inline-block"
                >
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
