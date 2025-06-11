"use client";

import Image from "next/image";

const products = [
  { name: "English Breakfast", description: "20 Tea Bags", image: "/tea1.png" },
  { name: "Earl Gray", description: "20 Tea Bags", image: "/tea2.png" },
  { name: "BOP Fannings", description: "20 Tea Bags", image: "/tea3.png" },
  { name: "Earl Gray", description: "25 Tea Bags", image: "/tea4.png" },
  { name: "English Breakfast", description: "25 Tea Bags", image: "/tea5.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea6.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea7.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea8.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea9.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea10.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea11.png" },
  { name: "BOP Fannings", description: "25 Tea Bags", image: "/tea12.png" },
];

export default function TeaGrid() {
  return (
    <section className="bg-white py-16 px-12 sm:px-15 lg:px-56 font-[Times]">
      <div className="max-w-7xl mx-auto text-center">
        {/* <h2 className="text-3xl sm:text-4xl font-bold text-[#3A6802] mb-12">
          Explore Our Teas
        </h2> */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12">
          {products.map((product, i) => (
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
              <p className="text-xs text-gray-600 mb-5">
                {product.description}
              </p>
              <button className="bg-[#3A6802] text-white text-sm py-1 px-5 rounded-full hover:bg-[#2b5000] transition">
                Quick View
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
