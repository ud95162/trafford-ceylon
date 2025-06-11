"use client";
import Image from "next/image";
import { useState } from "react";

const images = [
  "/ig1.png", "/ig2.png", "/ig3.png", "/ig4.png", "/ig5.png",
  "/ig6.png", "/ig7.png", "/ig8.png", "/ig9.png", "/ig10.png",
  "/ig11.png", "/ig12.png", "/ig13.png", "/ig14.png", "/ig15.png",
  "/ig16.png", "/ig17.png", "/ig18.png",
];

const IMAGES_PER_PAGE = 15;

export default function InstagramGridSlider() {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = Math.ceil(images.length / IMAGES_PER_PAGE);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  // Loop fill logic
  const getCurrentImages = () => {
    const startIndex = currentPage * IMAGES_PER_PAGE;
    const result = [];
    for (let i = 0; i < IMAGES_PER_PAGE; i++) {
      const index = (startIndex + i) % images.length;
      result.push(images[index]);
    }
    return result;
  };

  const currentImages = getCurrentImages();

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-10 font-[Times]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#3A6802] mb-16">
          Follow Us on Instagram
        </h2>

        {/* Arrow + Grid Layout */}
        <div className="relative flex items-center justify-center gap-6">
          {/* Left Arrow */}
          <button
            onClick={prevPage}
            className="w-10 h-10 rounded-full text-[#3A6802] transition flex items-center justify-center text-5xl"
          >
            ‹
          </button>

          {/* Image Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-10 w-full max-w-6xl">
            {currentImages.map((src, i) => (
              <div
                key={i}
                className="relative aspect-square bg-gray-100 rounded-md overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Instagram ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button
            onClick={nextPage}
            className="w-10 h-10  rounded-full text-[#3A6802] transition flex items-center justify-center text-5xl"
          >
            ›
          </button>
        </div>

        {/* Dots */}
        <div className="mt-12 flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <div
              key={idx}
              className={`w-3 h-3 rounded-full ${
                currentPage === idx ? "bg-[#3A6802]" : "bg-gray-300"
              }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
}
