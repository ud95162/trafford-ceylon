"use client";
import React from "react";
import Image from "next/image";

const TeaWholesaleComponent = () => {
  return (
    <div className="bg-white py-20 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl sm:text-5xl lg:text-5xl  font-bold text-[#3A6802] text-center mb-8 sm:mb-12 font-[Times]">
          Your Wholesale Tea Partner
        </h1>

        {/* Main Content Container */}
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-12">
          {/* Image Section */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="p-6 sm:p-8 max-w-md w-full">
              <Image
                width={500}
                height={300}
                src="/collage1.png" // Make sure this file exists in /public
                alt="Tea product collection"
                className="rounded-lg object-cover"
              />
            </div>
          </div>

          {/* Text Content Section */}
          <div className="w-full">
            <div className="bg-white p-6 sm:p-10  text-gray-700 text-sm sm:text-base leading-relaxed font-[Times] text-justify h-full flex flex-col justify-between">
              <div>
                <p className="mb-4 mt-0 lg:mt-7">
                  At Trafford Ceylon, we are a wholesale supplier of premium
                  pure Ceylon tea exclusively, specializing in both bulk and
                  packaged offerings of black, green and flavored teas grown
                  blended and packed in Sri Lanka. Our passion lies in
                  connecting the world with the distinctive taste and unrivaled
                  quality of Ceylon Tea, a beverage steeped in centuries of
                  tradition.
                </p>

                <p>
                  Our quest for excellence is mirrored in the close-knit bonds
                  we maintain with local tea gardens. These relationships grant
                  us access to the most outstanding and consistent tea harvests
                  for our offerings. We take immense pride in collaborating with
                  these tea gardens, bolstering local farmers and their
                  communities. In doing so, we are not just offering our
                  customers the ultimate tea experience but also contributing to
                  a sustainable future for these traditional tea-growing
                  regions.
                </p>
              </div>

              {/* Button aligned right-bottom */}
              <div className="flex justify-end mt-6">
                <button
                  className="border-2 border-[#E2CB29] text-[#E2CB29] font-medium py-2 px-6 rounded-full hover:scale-110 transition duration-200"
                  onClick={() => window.location.href = '/about'}
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeaWholesaleComponent;
