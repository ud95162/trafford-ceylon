"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

const images = [
  "/ig1.png","/ig2.png","/ig3.png","/ig4.png","/ig5.png","/ig6.png","/ig7.png","/ig8.png","/ig9.png","/ig10.png","/ig11.png","/ig12.png","/ig13.png","/ig14.png","/ig15.png","/ig16.png","/ig17.png","/ig18.png","/ig19.png","/ig20.png","/ig21.png","/ig22.png","/ig23.png","/ig24.png","/ig25.png","/ig26.png","/ig27.png","/ig28.png","/ig29.png","/ig30.png","/ig31.png","/ig32.png","/ig33.png","/ig34.png","/ig35.png","/ig36.png","/ig37.png","/ig38.png","/ig39.png","/ig40.png","/ig41.png","/ig42.png","/ig43.png","/ig44.png","/ig45.png"
];

export default function InstagramGridSlider() {
  const [currentPage, setCurrentPage] = useState(0);
  const [imagesPerPage, setImagesPerPage] = useState(15);

  // Detect screen width to update image count
  useEffect(() => {
    const updateImagesPerPage = () => {
      const width = window.innerWidth;
      if (width < 1024) {
        setImagesPerPage(9); // 3x3 on mobile/tab
      } else {
        setImagesPerPage(15); // 5x3 on desktop
      }
    };

    updateImagesPerPage();
    window.addEventListener("resize", updateImagesPerPage);
    return () => window.removeEventListener("resize", updateImagesPerPage);
  }, []);

  const totalPages = Math.ceil(images.length / imagesPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const getCurrentImages = () => {
    const startIndex = currentPage * imagesPerPage;
    const result = [];
    for (let i = 0; i < imagesPerPage; i++) {
      const index = (startIndex + i) % images.length;
      result.push(images[index]);
    }
    return result;
  };

  const currentImages = getCurrentImages();
  useEffect(() => {
    const updateImagesPerPage = () => {
      const width = window.innerWidth;
      if (width < 1024) {
        setImagesPerPage(9);
      } else {
        setImagesPerPage(15);
      }
    };

    updateImagesPerPage();
    window.addEventListener("resize", updateImagesPerPage);
    return () => window.removeEventListener("resize", updateImagesPerPage);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      nextPage();
    }, 5000);

    return () => clearInterval(interval);
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleNextImage = () => {
    const currentIndex = images.findIndex((img) => img === selectedImage);
    const nextIndex = (currentIndex + 1) % images.length;
    setSelectedImage(images[nextIndex]);
  };

  const handlePrevImage = () => {
    const currentIndex = images.findIndex((img) => img === selectedImage);
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIndex]);
  };

  return (
    <section className="bg-white py-16 px-4 sm:px-6 lg:px-10 font-[Times]">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#3A6802] mb-16">
          Follow Us on Instagram
        </h2>

        <div className="relative flex items-center justify-center gap-6">
          <button
            onClick={prevPage}
            className="w-10 h-10  rounded-full text-[#3A6802] transition flex items-center justify-center text-5xl"
          >
            ‹
          </button>

          <div className="grid grid-cols-3 lg:grid-cols-5 gap-6 w-full max-w-6xl">
            {currentImages.map((src, i) => (
              <div
                key={i}
                className="relative aspect-square bg-gray-100 rounded-md overflow-hidden"
              >
                <Image
                  src={src}
                  alt={`Instagram ${i + 1}`}
                  fill
                  className="object-cover cursor-pointer"
                  title="Click to view"
                  loading="lazy"
                  onClick={() => {
                    setSelectedImage(src);
                    setIsModalOpen(true);
                  }}
                />
              </div>
            ))}
          </div>

          <button
            onClick={nextPage}
            className="w-10 h-10  rounded-full text-[#3A6802] transition flex items-center justify-center text-5xl"
          >
            ›
          </button>
        </div>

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

      {/* Modal */}
      {isModalOpen && selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.4)] flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-xl px-12 pt-12 py-6 shadow-lg max-w-[90vw] max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Instagram-style Top Bar */}
            <div className="flex justify-between items-center px-4 pb-4 ">
              <a href="https://www.instagram.com/traffordceylon">
                <span className="font-semibold text-sm tracking-tight text-black">
                  traffordceylon
                </span>
              </a>
              <div className="flex items-center gap-2">
                <a
                  href="https://www.instagram.com/traffordceylon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-blue-500 hover:underline"
                >
                  Follow
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <rect
                      x="2"
                      y="2"
                      width="20"
                      height="20"
                      rx="5"
                      stroke="currentColor"
                    />
                    <path
                      d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                </a>
              </div>
            </div>

            <Image
              src={selectedImage}
              alt="Instagram full"
              width={450}
              height={600}
              className="rounded-md object-contain"
            />
            {/* <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center text-gray-800 shadow"
            >
              ✕
            </button> */}
            <div className="flex gap-3 items-center justify-center mt-4">
              <button
                onClick={handlePrevImage}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition disabled:opacity-40"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={handleNextImage}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition disabled:opacity-40"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
