"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

const images = [
  "/ig1.png",
  "/ig2.png",
  "/ig3.png",
  "/ig4.png",
  "/ig5.png",
  "/ig6.png",
  "/ig7.png",
  "/ig8.png",
  "/ig9.png",
  "/ig10.png",
  "/ig11.png",
  "/ig12.png",
  "/ig13.png",
  "/ig14.png",
  "/ig15.png",
  "/ig16.png",
  "/ig17.png",
  "/ig18.png",
  "/ig19.png",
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
            className="relative bg-white rounded-xl px-12 pt-18 pb-6 shadow-lg max-w-[90vw] max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selectedImage}
              alt="Instagram full"
              width={450}
              height={600}
              className="rounded-md object-contain"
            />
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center text-gray-800 shadow"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
