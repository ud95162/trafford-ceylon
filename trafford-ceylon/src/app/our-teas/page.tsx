"use client";

import Image from "next/image";
import { useState } from "react";

const products = [
  { name: "English Breakfast", description: "20 Tea Bags", image: "/tea1.png" },
  { name: "Earl Gray", description: "20 Tea Bags", image: "/tea2.png" },
  { name: "BOP Fannings", description: "20 Tea Bags", image: "/tea3.png" },
  { name: "Earl Gray", description: "25 Tea Bags", image: "/tea4.png" },
  { name: "English Breakfast", description: "25 Tea Bags", image: "/tea5.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea6.png" },
  { name: "Lemon & Ginger", description: "25 Tea Bags", image: "/tea7.png" },
  { name: "Irish Breakfast", description: "25 Tea Bags", image: "/tea8.png" },
  { name: "Cardamom & Cinnamon Chai", description: "25 Tea Bags", image: "/tea9.png" },
  { name: "Lemon & Ginger", description: "20 Tea Bags", image: "/tea10.png" },
  { name: "Irish Breakfast", description: "20 Tea Bags", image: "/tea11.png" },
  { name: "Cardamom & Cinnamon Chai", description: "20 Tea Bags", image: "/tea12.png" },
];

export default function TeaGrid() {
    const [selectedFilter, setSelectedFilter] = useState("Popularity");

    const filteredProducts =
    selectedFilter === "Popularity"
        ? products
        : products.filter((product) => product.name === selectedFilter);

  return (
    <section className="justify-end mb-20">
      {/* Top Right Content */}
      <div className="flex flex-col sm:flex-row justify-center md:justify-end items-start sm:items-center  md:mr-20 mt-12 mb-12 gap-4">
        <div className="flex pl-3 items-center gap-4">
          <span className="text-sm text-gray-600">
            Showing All {products.length} Results
          </span>
          <div className="relative">
            <select className="appearance-none text-sm px-2  pr-10 py-2 bg-gray-100 rounded-full outline-none"  value={selectedFilter} onChange={(e) => setSelectedFilter(e.target.value)}>
              <option>Popularity</option>
              <option>English Breakfast</option>
              <option>BOP Fannings</option>
              <option>Lemon & Ginger</option>
              <option>Irish Breakfast</option>
              <option>Cardamom & Cinnamon Chai</option>
            </select>
            {/* Dropdown Arrow */}
            <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white py-3 px-12 sm:px-15 lg:px-56 font-[Times]">
        <div className="max-w-7xl mx-auto text-center">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12">
  {filteredProducts.map((product, i) => (
    <div
      key={i}
      className="border border-yellow-300 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition duration-300"
    >
      <div className="h-[250px] flex items-center justify-center overflow-hidden mb-4">
        <Image
          src={product.image}
          alt={product.name}
          width={270}
          height={250}
          className="object-contain transition-transform duration-300 hover:scale-110"
          loading="lazy"
        />
      </div>
      <h3 className="text-lg font-bold text-[#3A6802] mb-1">
        {product.name}
      </h3>
      <p className="text-xs text-gray-600 mb-5">{product.description}</p>
      <button className="bg-[#3A6802] text-white text-sm py-1 px-5 rounded-full hover:bg-[#2b5000] transition">
        Quick View
      </button>
    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
}
