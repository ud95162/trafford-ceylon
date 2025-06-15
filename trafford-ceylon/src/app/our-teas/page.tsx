// app/products/page.tsx
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect} from "react";
import { useSearchParams } from "next/navigation"; 


const products = [ 
  {
    id: "english-breakfast",
    name: "English Breakfast",
    description: "20 Tea Bags",
    image: "/tea1.png",
    longDescription: "English Breakfast Tea is a non-flavored black tea blend preferred by traditional tea drinkers. It is the most popular blended tea in the tea culture and is made from a blend of black teas. As a result, it tends to be stronger than herbal tea and green tea.",
    details: {
      ingredients: "100% Pure Ceylon Black Tea",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
  },
  {
    id: "earl-gray",
    name: "Earl Gray",
    description: "20 Tea Bags",
    image: "/tea2.png",
    longDescription: "A refined blend of premium Ceylon black tea with natural bergamot flavor. Perfectly balanced to create a citrusy and floral aroma.",
    details: {
      ingredients: "Ceylon Black Tea, Bergamot Extract",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
  },
  {
    id: "bop-fannings",
    name: "BOP Fannings",
    description: "20 Tea Bags",
    image: "/tea3.png",
    longDescription: "A strong and brisk tea ideal for those who love a robust cup. BOP Fannings brews quickly and delivers full-bodied flavor.",
    details: {
      ingredients: "Broken Orange Pekoe Fannings Black Tea",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
  },
  {
    id: "earl-gray-25",
    name: "Earl Gray",
    description: "25 Tea Bags",
    image: "/tea4.png",
    longDescription: "A stronger serving of our classic Earl Gray for those who want a longer lasting citrusy tea experience.",
    details: {
      ingredients: "Ceylon Black Tea, Bergamot Oil",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
  },
  {
    id: "english-breakfast-25",
    name: "English Breakfast",
    description: "25 Tea Bags",
    image: "/tea5.png",
    longDescription: "The same bold and brisk blend in a larger pack. Ideal for daily morning tea lovers.",
    details: {
      ingredients: "100% Pure Ceylon Black Tea",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
  },
  {
    id: "bop-fannings-25",
    name: "BOP Fannings",
    description: "25 Tea Bags",
    image: "/tea6.png",
    longDescription: "Enjoy a strong cup with every brew, perfect for those who prefer a quick, intense tea flavor.",
    details: {
      ingredients: "Premium BOP Fannings Ceylon Tea",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
  },
  {
    id: "lemon-ginger-25",
    name: "Lemon & Ginger",
    description: "25 Tea Bags",
    image: "/tea7.png",
    longDescription: "A warming and invigorating herbal blend of natural lemon and ginger. Ideal for relaxation and digestion.",
    details: {
      ingredients: "Lemongrass, Ginger, Natural Flavors",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
  },
  {
    id: "irish-breakfast-25",
    name: "Irish Breakfast",
    description: "25 Tea Bags",
    image: "/tea8.png",
    longDescription: "A richer and maltier blend than English Breakfast. Bold and energizing, it’s a favorite for strong tea enthusiasts.",
    details: {
      ingredients: "Ceylon and Assam Black Tea Blend",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
  },
  {
    id: "cardamom-cinnamon-chai-25",
    name: "Cardamom & Cinnamon Chai",
    description: "25 Tea Bags",
    image: "/tea9.png",
    longDescription: "A spiced tea blend with aromatic cardamom and sweet cinnamon. Perfect with or without milk.",
    details: {
      ingredients: "Black Tea, Cinnamon, Cardamom",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
  },
  {
    id: "lemon-ginger",
    name: "Lemon & Ginger",
    description: "20 Tea Bags",
    image: "/tea10.png",
    longDescription: "A smaller pack of our revitalizing lemon and ginger tea. Ideal for after-meal freshness.",
    details: {
      ingredients: "Ginger Root, Lemon Peel",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
  },
  {
    id: "irish-breakfast",
    name: "Irish Breakfast",
    description: "20 Tea Bags",
    image: "/tea11.png",
    longDescription: "A compact pack for daily use. Bold, malty and satisfying.",
    details: {
      ingredients: "Strong Assam and Ceylon Tea",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
  },
  {
    id: "cardamom-cinnamon-chai",
    name: "Cardamom & Cinnamon Chai",
    description: "20 Tea Bags",
    image: "/tea12.png",
    longDescription: "Same flavorful chai with a warm spice blend, now in a 20-bag format.",
    details: {
      ingredients: "Ceylon Black Tea, Cardamom, Cinnamon",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
  }
];


export default function TeaGrid() {
  const [selectedFilter, setSelectedFilter] = useState("Popularity");
  const [searchQuery, setSearchQuery] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();
 useEffect(() => {
    const search = searchParams.get("search") || "";
    setSearchQuery(search.trim());
  }, [searchParams]);

  const filteredProducts = products.filter((product) => {
    const nameMatch =
      selectedFilter === "Popularity" || product.name === selectedFilter;
    const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return nameMatch && searchMatch;
  });
 
  return (
    <section className="justify-end mb-20">
      <div className="flex flex-col sm:flex-row justify-center md:justify-end items-start sm:items-center md:mr-20 mt-12 mb-12 gap-4">
        <div className="flex pl-3 items-center gap-4">
          <span className="text-sm text-gray-600">
            Showing All {filteredProducts.length} Results
          </span>
          <div className="relative">
            <select
              className="appearance-none text-sm px-2 pr-10 py-2 bg-gray-100 rounded-full outline-none"
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option>Popularity</option>
              <option>English Breakfast</option>
              <option>BOP Fannings</option>
              <option>Lemon & Ginger</option>
              <option>Irish Breakfast</option>
              <option>Cardamom & Cinnamon Chai</option>
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      {/* Search Results Header */}
{searchQuery && (
  <div className="text-center py-8 bg-gray-50">
    <h2 className="text-2xl font-bold text-[#3A6802] mb-2">Search Results</h2>
    <p className="text-gray-600">
      Showing {filteredProducts.length} result{filteredProducts.length !== 1 && "s"} for &quot;
      <span className="font-semibold">{searchQuery}</span>&quot;
    </p>
  </div>
)}



      <div className="bg-white py-3 px-12 sm:px-15 lg:px-56 font-[Times]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12">
            {filteredProducts.map((product, i) => (
              <div
                key={i}
                className="border border-yellow-300 rounded-xl py-6 text-center shadow-sm hover:shadow-md transition duration-300"
              >
                <div
                  className="h-[250px] flex items-center justify-center overflow-hidden mb-4 cursor-pointer"
                  onClick={() => router.push(`/our-teas/${product.id}`)}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={330}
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
                <button
                  onClick={() => router.push(`/our-teas/${product.id}`)}
                  className="bg-[#3A6802] text-white text-sm py-1 px-5 rounded-full hover:bg-[#2b5000] transition"
                >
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
