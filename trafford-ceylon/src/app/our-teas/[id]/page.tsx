//app/our-teas/[id]/page.tsx

"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const products = [
  {
    id: "english-breakfast",
    name: "English Breakfast",
    description: "20 Tea Bags",
    image: "/tea1.png",
    longDescription:
      "English Breakfast Tea is a non-flavored black tea blend preferred by traditional tea drinkers . Although it is customary to have this tea during breakfast, as the name suggests, this tea can be taken at any time of the day because it is a refreshing cup of tea. It is the most popular blended tea in the tea culture and is made from a blend of black teas. As a result, it tends to be stronger than herbal tea and green tea.",
    details: {
      ingredients: "100% Pure Ceylon Black Tea",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
    flavorProfile: [
      { label: "AROMA", value: "Rich, malty" },
      { label: "APPEARANCE", value: "The liquor presents a deep amber color, clear and bright, promising a full-bodied taste.", },
      { label: "TASTING NOTES", value: "Bold and brisk, awakening the senses with its strength.", },
      { label: "CAFFEINE", value: "Medium" },
      { label: "PAIRINGS", value: "Ideal with a hearty breakfast, complementing both sweet pastries and savory dishes like eggs and bacon.", },
    ],

    packaging: [
      { label: "TEA BAG", value: "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch", },
      { label: "BOX", value: "Recyclable carton box", },
      { label: "", value: "1 box – 20 tea bags", },
      { label: "", value: "72 boxes per master carton", },
      { label: "", value: '320 master cartons in a 20" Container', },
      { label: "", value: '640 master cartons in a 40" Container', },
      { label: "", value: '710 Master cartons in a 40" HC Container', },
    ],
  },
  {
    id: "earl-gray",
    name: "Earl Gray",
    description: "20 Tea Bags",
    image: "/tea2.png",
    longDescription:
      "This is a tea with a black tea base, flavored with the natural oil from the fruit of bergamot orange, which gives the tea a smooth citrusy flavor to produce a fragrant classic Earl Grey Tea. Is there anything better than breathing in a warm cup of fragrant tea right before you take a sip?",
    details: {
      ingredients: "100% Pure Ceylon Black Tea, Natural Bergamot Oil",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
    flavorProfile: [
    { label: "Aroma", value: "Citrusy, with a hint of floral bergamot." },
    { label: "Appearance", value: "Golden amber, clear." },
    { label: "Tasting Notes", value: "Smooth, with a bright citrusy flavor and floral undertones." },
    { label: "Caffeine", value: "Medium." },
    { label: "Pairings", value: "Complements butter cookies, lemon cakes, or scones." },
  ],
   packaging: [
    {
      label: "Tea Bag",
      value:
        "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch",
    },
    { label: "Box", value: "Recyclable carton box" },
    { label: "", value: "1 box – 20 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' },
  ],

  },
  {
    id: "bop-fannings",
    name: "BOP Fannings",
    description: "20 Tea Bags",
    image: "/tea3.png",
    longDescription:
      "For the discerning tea drinker preferring strictly the natural quality and flavor of tea, this medium strength tea, bright and full-bodied, with its own distinct tea aroma, is definitely the best choice.",
    details: {
      ingredients: "100% Pure Ceylon Black Tea",
      weight: "40 g (20 x 2 g)",
      note: "Also Available in 25 Tea Bag Option",
    },
    flavorProfile: [
      { label: "Aroma", value: "Mildly malty, earthy" },
      { label: "Appearance", value: "Dark brown, rich, and opaque" },
      { label: "Tasting Notes", value: "Robust and slightly astringent" },
      { label: "Caffeine", value: "High" },
      { label: "Pairings", value: "Perfect with savory snacks, spicy curries, or biscuits" },
    ],
    packaging: [
      {
        label: "Tea Bag",
        value: "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch",
      },
      { label: "Box", value: "Recyclable carton box" },
      { label: "", value: "1 box – 20 tea bags" },
      { label: "", value: "72 boxes per master carton" },
      { label: "", value: '320 master cartons in a 20" Container' },
      { label: "", value: '640 master cartons in a 40" Container' },
      { label: "", value: '710 Master cartons in a 40" HC Container' },
    ],
  },
  {
  id: "earl-gray-25",
  name: "Earl Gray",
  description: "25 Tea Bags",
  image: "/tea4.png",
  longDescription:
    "This is a tea with a black tea base, flavored with the natural oil from the fruit of bergamot orange, which gives the tea a smooth citrusy flavor to produce a fragrant classic Earl Grey Tea. Is there anything better than breathing in a warm cup of fragrant tea right before you take a sip?",
  details: {
    ingredients: "100% Pure Ceylon Black Tea, Natural Bergamot Oil",
    weight: "50 g (25 x 2 g)",
    note: "Also Available in 20 Tea Bag Option"
  },
  flavorProfile: [
    { label: "Aroma", value: "Citrusy, with a hint of floral bergamot." },
    { label: "Appearance", value: "Golden amber, clear." },
    { label: "Tasting Notes", value: "Smooth, with a bright citrusy flavor and floral undertones." },
    { label: "Caffeine", value: "Medium." },
    { label: "Pairings", value: "Complements butter cookies, lemon cakes, or scones." }
  ],
  packaging: [
    {
      label: "Tea Bag",
      value: "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    { label: "Box", value: "Recyclable carton box" },
    { label: "", value: "1 box – 20 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' }
  ]
  },
  {
    id: "english-breakfast-25",
    name: "English Breakfast",
    description: "25 Tea Bags",
    image: "/tea5.png",
    longDescription:
    "English Breakfast Tea is a non-flavored black tea blend preferred by traditional tea drinkers. Although it is customary to have this tea during breakfast, as the name suggests, this tea can be taken at any time of the day because it is a refreshing cup of tea. It is the most popular blended tea in the tea culture and is made from a blend of black teas. As a result, it tends to be stronger than herbal tea and green tea.",
  details: {
    ingredients: "100% Pure Ceylon Black Tea",
    weight: "50 g (25 x 2 g)",
    note: "Also Available in 20 Tea Bag Option"
  },
  flavorProfile: [
    { label: "AROMA", value: "Rich, malty" },
    {
      label: "APPEARANCE",
      value:
        "The liquor presents a deep amber color, clear and bright, promising a full-bodied taste."
    },
    {
      label: "TASTING NOTES",
      value:
        "Bold and brisk, awakening the senses with its strength."
    },
    { label: "CAFFEINE", value: "Medium" },
    {
      label: "PAIRINGS",
      value:
        "Ideal with a hearty breakfast, complementing both sweet pastries and savory dishes like eggs and bacon."
    }
  ],
  packaging: [
    {
      label: "TEA BAG",
      value:
        "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    {
      label: "BOX",
      value: "Recyclable carton box"
    },
    { label: "", value: "1 box – 20 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' }
  ]
  },
  {
    id: "bop-fannings-25",
    name: "BOP Fannings",
    description: "25 Tea Bags",
    image: "/tea6.png",
    longDescription:
      "For the discerning tea drinker preferring strictly the natural quality and flavor of tea, this medium strength tea, bright and full-bodied, with its own distinct tea aroma, is definitely the best choice.",
    details: {
      ingredients: "100% Pure Ceylon Black Tea",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
    flavorProfile: [
      { label: "Aroma", value: "Mildly malty, earthy" },
      { label: "Appearance", value: "Dark brown, rich, and opaque" },
      {
        label: "Tasting Notes",
        value: "Robust and slightly astringent",
      },
      { label: "Caffeine", value: "High" },
      {
        label: "Pairings",
        value: "Perfect with savory snacks, spicy curries, or biscuits",
      },
    ],
    packaging: [
      {
        label: "Tea Bag",
        value:
          "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch",
      },
      { label: "Box", value: "Recyclable carton box" },
      { label: "", value: "1 box – 20 tea bags" },
      { label: "", value: "72 boxes per master carton" },
      { label: "", value: '320 master cartons in a 20" Container' },
      { label: "", value: '640 master cartons in a 40" Container' },
      { label: "", value: '710 Master cartons in a 40" HC Container' },
    ],
  },
  {
    id: "lemon-ginger-25",
    name: "Lemon & Ginger",
    description: "25 Tea Bags",
    image: "/tea7.png",
    longDescription:
      "Lemon and Ginger Ceylon Black Tea is a zesty blend, capturing the tangy taste of lemons and the spicy notes of ginger, combined with the robust flavor of Ceylon black teas cultivated in the lush landscapes of Sri Lanka.",
    details: {
      ingredients: "100% Pure Ceylon Black Tea, Natural Lemon and Ginger Flavors",
      weight: "50 g (25 x 2 g)",
      note: "Also Available in 20 Tea Bag Option",
    },
    flavorProfile: [
      { label: "Aroma", value: "Bright lemon with spicy ginger" },
      { label: "Appearance", value: "Vibrant yellow, clear" },
      { label: "Tasting Notes", value: "Zesty, refreshing with a warm, spicy finish" },
      { label: "Caffeine", value: "Medium" },
      { label: "Pairings", value: "Lemon desserts, light pastries, or savory crackers" },
    ],
    packaging: [
      {
        label: "Tea Bag",
        value:
          "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch",
      },
      { label: "Box", value: "Recyclable carton box" },
      { label: "", value: "1 box – 20 tea bags" },
      { label: "", value: "72 boxes per master carton" },
      { label: "", value: '320 master cartons in a 20" Container' },
      { label: "", value: '640 master cartons in a 40" Container' },
      { label: "", value: '710 Master cartons in a 40" HC Container' },
    ],
  },
  {
    id: "irish-breakfast-25",
    name: "Irish Breakfast",
    description: "25 Tea Bags",
    image: "/tea8.png",
     longDescription:
    "Irish Breakfast tea is a robust and full-bodied blend of black teas. It delivers a strong, malty flavor with a slightly smoky undertone. This hearty brew is a classic choice for a satisfying start to the day.",
  details: {
    ingredients: "Pure Ceylon Tea",
    weight: "50 g (25 x 2 g)",
    note: "Also Available in 20 Tea Bag Option"
  },
  flavorProfile: [
    {
      label: "Aroma",
      value:
        "Bright and brisk with prominent citrus notes, a touch of malt, and a hint of honeyed sweetness."
    },
    {
      label: "Appearance",
      value: "Vibrant coppery red, crystal clear with a rich hue."
    },
    {
      label: "Tasting Notes",
      value:
        "Lively and robust, featuring a balanced astringency with notes of lemon zest, sweet malt, and a faint undertone of dried apricot. The finish is smooth with a gentle tannic edge."
    },
    {
      label: "Caffeine",
      value: "Medium"
    },
    {
      label: "Pairings",
      value:
        "Classic Irish fry-up, buttered soda bread, shortbread cookies, or mild cheddar cheese."
    }
  ],
  packaging: [
    {
      label: "Tea Bag",
      value:
        "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    {
      label: "Box",
      value: "Recyclable carton box"
    },
    { label: "", value: "1 box – 20 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' }
  ]
  },
  {
    id: "cardamom-cinnamon-chai-25",
    name: "Cardamom & Cinnamon Chai",
    description: "25 Tea Bags",
    image: "/tea9.png",
     longDescription:
    "Indulge in a symphony of flavors with our Cardamom Chai Tea, where tradition meets innovation. Each sip dances with the aromatic warmth of cardamom, blended seamlessly with our finest black tea leaves. The result is a harmonious fusion of bold spices and smooth black tea, creating a truly enchanting experience for your senses.",
  details: {
    ingredients: "Pure Ceylon Tea, Natural Cardamom, Natural Cinnamon, Natural Cloves",
    weight: "50 g (25 x 2 g)",
    note: "Also Available in 20 Tea Bag Option"
  },
  flavorProfile: [
    { label: "Aroma", value: "Spicy, warm with sweet notes of cardamom and cinnamon" },
    { label: "Appearance", value: "Deep reddish-brown, bright" },
    { label: "Tasting Notes", value: "Rich, spicy-sweet with lingering warmth" },
    { label: "Caffeine", value: "Medium" },
    { label: "Pairings", value: "Indian curries, cinnamon rolls, or nut-based desserts" }
  ],
  packaging: [
    {
      label: "Tea Bag",
      value: "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    { label: "Box", value: "Recyclable carton box" },
    { label: "", value: "1 box – 25 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' }
  ]
  },
  {
    id: "irish-breakfast",
    name: "Irish Breakfast",
    description: "20 Tea Bags",
    image: "/tea10.png",
    longDescription:
    "Irish Breakfast tea is a robust and full-bodied blend of black teas. It delivers a strong, malty flavor with a slightly smoky undertone. This hearty brew is a classic choice for a satisfying start to the day.",
  details: {
    ingredients: "Pure Ceylon Tea",
    weight: "40 g (20 x 2 g)",
    note: "Also Available in 25 Tea Bag Option"
  },
  flavorProfile: [
    {
      label: "Aroma",
      value:
        "Bright and brisk with prominent citrus notes, a touch of malt, and a hint of honeyed sweetness."
    },
    {
      label: "Appearance",
      value: "Vibrant coppery red, crystal clear with a rich hue."
    },
    {
      label: "Tasting Notes",
      value:
        "Lively and robust, featuring a balanced astringency with notes of lemon zest, sweet malt, and a faint undertone of dried apricot. The finish is smooth with a gentle tannic edge."
    },
    {
      label: "Caffeine",
      value: "Medium"
    },
    {
      label: "Pairings",
      value:
        "Classic Irish fry-up, buttered soda bread, shortbread cookies, or mild cheddar cheese."
    }
  ],
  packaging: [
    {
      label: "Tea Bag",
      value:
        "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    {
      label: "Box",
      value: "Recyclable carton box"
    },
    {
      label: "",
      value: "1 box – 20 tea bags"
    },
    {
      label: "",
      value: "72 boxes per master carton"
    },
    {
      label: "",
      value: '320 master cartons in a 20" Container'
    },
    {
      label: "",
      value: '640 master cartons in a 40" Container'
    },
    {
      label: "",
      value: '710 Master cartons in a 40" HC Container'
    }
  ]
  },
  {
     id: "cardamom-cinnamon-chai",
    name: "Cardamom & Cinnamon Chai",
    description: "20 Tea Bags",
    image: "/tea11.png",
     longDescription:
    "Indulge in a symphony of flavors with our Cardamom Chai Tea, where tradition meets innovation. Each sip dances with the aromatic warmth of cardamom, blended seamlessly with our finest black tea leaves. The result is a harmonious fusion of bold spices and smooth black tea, creating a truly enchanting experience for your senses.",
  details: {
    ingredients: "Pure Ceylon Tea, Natural Cardamom, Natural Cinnamon, Natural Cloves",
    weight: "40 g (20 x 2 g)",
    note: "Also Available in 25 Tea Bag Option"
  },
  flavorProfile: [
    { label: "Aroma", value: "Spicy, warm with sweet notes of cardamom and cinnamon" },
    { label: "Appearance", value: "Deep reddish-brown, bright" },
    { label: "Tasting Notes", value: "Rich, spicy-sweet with lingering warmth" },
    { label: "Caffeine", value: "Medium" },
    { label: "Pairings", value: "Indian curries, cinnamon rolls, or nut-based desserts" }
  ],
  packaging: [
    {
      label: "Tea Bag",
      value: "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    { label: "Box", value: "Recyclable carton box" },
    { label: "", value: "1 box – 20 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' }
  ]
  },
  {
    id: "lemon-ginger",
    name: "Lemon & Ginger",
    description: "20 Tea Bags",
    image: "/tea12.png",
   longDescription:
    "Lemon and Ginger Ceylon Black Tea is a zesty blend, capturing the tangy taste of lemons and the spicy notes of ginger, combined with the robust flavor of Ceylon black teas cultivated in the lush landscapes of Sri Lanka.",
  details: {
    ingredients: "100% Pure Ceylon Black Tea, Natural Lemon and Ginger Flavors",
    weight: "40 g (20 x 2 g)",
    note: "Also Available in 25 Tea Bag Option"
  },
  flavorProfile: [
    { label: "Aroma", value: "Bright lemon with spicy ginger" },
    { label: "Appearance", value: "Vibrant yellow, clear" },
    { label: "Tasting Notes", value: "Zesty, refreshing with a warm, spicy finish" },
    { label: "Caffeine", value: "Medium" },
    { label: "Pairings", value: "Lemon desserts, light pastries, or savory crackers" }
  ],
  packaging: [
    {
      label: "Tea Bag",
      value: "Compostable unbleached tea bags weighing 2g each individually wrapped into a foil pouch"
    },
    { label: "Box", value: "Recyclable carton box" },
    { label: "", value: "1 box – 20 tea bags" },
    { label: "", value: "72 boxes per master carton" },
    { label: "", value: '320 master cartons in a 20" Container' },
    { label: "", value: '640 master cartons in a 40" Container' },
    { label: "", value: '710 Master cartons in a 40" HC Container' }
  ]
  },
];

export default function ProductPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params?.id);

  const currentId = params?.id;
  const currentIndex = products.findIndex((p) => p.id === currentId);
  const prevProduct = currentIndex > 0 ? products[currentIndex - 1] : null;
  const nextProduct =
    currentIndex < products.length - 1 ? products[currentIndex + 1] : null;

  const [isModalOpen, setIsModalOpen] = useState(false);

  const router = useRouter();
  const goToProduct = (id: string) => {
    router.push(`/our-teas/${id}`);
  };

  const [flavorProfileOpen, setFlavorProfileOpen] = useState(false);
  const [packagingOpen, setPackagingOpen] = useState(false);

  const relatedProducts = [
    ...products.slice(currentIndex + 1),
    ...products.slice(0, currentIndex),
  ]
    .filter((p) => p.id !== product?.id)
    .slice(0, 14);

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollX = scrollRef.current?.scrollLeft || 0;
      const page = Math.round(scrollX / 320); // 320 = card width + gap
      setActivePage(Math.floor(page / 3));
    };

    const scrollEl = scrollRef.current;
    if (scrollEl) scrollEl.addEventListener("scroll", handleScroll);
    return () => scrollEl?.removeEventListener("scroll", handleScroll);
  }, []);

  if (!product) return <div>Product not found</div>;

  return (
    <section className="font-[Times] bg-white px-8 pt-5 pb-12 lg:px-15 min-h-screen">
      {/* Header Navigation */}
      <div className="flex justify-between items-center mb-2">
        <button
          onClick={() => window.history.back()}
          className="text-md font-bold text-[#3A6802] hover:underline z-20"
        >
          &lt; Go Back
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => prevProduct && goToProduct(prevProduct.id)}
            disabled={!prevProduct}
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
            onClick={() => nextProduct && goToProduct(nextProduct.id)}
            disabled={!nextProduct}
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

      {/* Product Section */}
      <div className="flex flex-col lg:flex-row lg:gap-12 pb-5 ">
        <div
          className="relative w-full lg:w-1/3 cursor-pointer"
          onClick={() => setIsModalOpen(true)}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={400}
            className="mx-auto hover:scale-110 transition-transform duration-300 rounded-md object-cover"
            title="Click to Zoom"
          />
          {/* Icon bottom-left */}
          <div
            className="absolute bottom-9 left-4 w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center shadow-md cursor-pointer"
            onClick={() => setIsModalOpen(true)}
            title="Zoom"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <rect
                x="4"
                y="4"
                width="16"
                height="16"
                rx="4"
                stroke="currentColor"
                strokeWidth={1}
                fill="none"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v8m4-4H8"
              />
            </svg>
          </div>
        </div>

        <div className="w-full lg:w-2/3  md:px-6 lg:pr-18 items-center md:items-left">
          <h1 className="text-3xl sm:text-5xl lg:text-4xl font-bold text-[#3A6802] mb-1 lg:mt-6 text-center md:text-left">
            {product.name}
          </h1>
          <p className="text-base md:text-2xl lg:text-base text-center lg:text-left lg:pl-60 text-[#3A6802] mb-6">
            ( {product.description} )
          </p>
          <p className="text-gray-700 text-justify mb-10 leading-relaxed text-base md:text-xl lg:text-base">
            {product.longDescription}
          </p>

          <ul className=" text-gray-800 space-y-2 mb-6 text-base md:text-xl lg:text-base ">
            <li>
              <strong>Ingredients:</strong> {product.details.ingredients}
            </li>
            <li>
              <strong>Weight:</strong> {product.details.weight}
            </li>
            <li>{product.details.note}</li>
          </ul>

          <div className="flex justify-center md:justify-end">
            <a
              href="/contact-us"
              className="bg-[#3A6802] text-white px-6 py-2 rounded-full hover:bg-[#2c5000] transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="mt-0 md:px-8 lg:px-24 border-t border-gray-200 pt-8">
        <h2 className="text-3xl font-bold text-[#3A6802] mb-4  text-center md:text-left">
          Description
        </h2>

        {/* Flavor Profile Dropdown */}
        <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden transition-all duration-[800ms] ">
          <button
            onClick={() => setFlavorProfileOpen(!flavorProfileOpen)}
            className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-gray-100"
          >
            <span className="font-semibold text-gray-600 mb-3">FLAVOR PROFILE</span>
            <svg
              className={`w-5 h-5 text-gray-500 transition-transform ${
                flavorProfileOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          <div
            className={`px-4  transition-all duration-700 ease-in-out overflow-hidden ${
              flavorProfileOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            {Array.isArray(product.flavorProfile) &&
              product.flavorProfile.map((item, idx) => (
                <p key={idx} className="text-gray-800 mb-4">
                  <span className="font-bold text-black uppercase mr-1">
                    {item.label}:
                  </span>
                  <span>{item.value}</span>
                </p>
              ))}
          </div>
        </div>


          {/* Packaging and Loadability Dropdown */}
          <div className="border border-gray-200 rounded-lg overflow-hidden transition-all duration-[800ms]">
            <button
              onClick={() => setPackagingOpen(!packagingOpen)}
              className="w-full flex items-center justify-between p-4 text-left bg-gray-50 hover:bg-gray-100"
            >
              <span className="font-semibold text-gray-600 mb-3 ">
                PACKAGING AND LOADABILITY
              </span>
              <svg
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  packagingOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div
              className={`px-4 space-y-4 transition-all duration-[800ms] ease-in-out overflow-hidden ${
                packagingOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {Array.isArray(product.packaging) ? (
                product.packaging.map((item, idx) => {
                  const isFirstNonLabel =
                    !item.label && idx > 0 && product.packaging[idx - 1].label;

                  return (
                    <div key={idx}>
                      {isFirstNonLabel && <br/>}
                      <p className="text-gray-800">
                        {item.label && (
                          <span className="font-bold text-black uppercase mr-1">
                            {item.label}:
                          </span>
                        )}
                        <span>{item.value}</span>
                      </p>
                    </div>
                  );
                })
              ) : (
                <p className="text-gray-800">{product.packaging}</p>
              )}
            </div>
          </div>

      </div>

      {/* Related Products section */}
      {relatedProducts.length > 0 && (
        <div className="mt-20 md:px-8 lg:px-24 relative">
          <h2 className="text-3xl font-bold text-[#3A6802] mb-8 text-center md:text-left">
            Related Products
          </h2>

          {/* Scrollable row with arrows */}
          <div className="relative">
            {/* Left Arrow */}
            <button
              onClick={() =>
                document
                  .getElementById("relatedScroll")
                  ?.scrollBy({ left: -320, behavior: "smooth" })
              }
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full text-[#3A6802] text-5xl flex items-center justify-center hover:scale-110 "
              aria-label="Scroll Left"
            >
              ‹
            </button>

            {/* Scrollable container (padded so arrows sit outside it) */}
            <div className="mx-12 md:mx-15">
              <div
                id="relatedScroll"
                ref={scrollRef}
                className="flex gap-6 lg:gap-22 overflow-x-auto scrollbar-hide scroll-smooth"
                style={{ scrollSnapType: "x mandatory" }}
              >
                {relatedProducts.map((item) => (
                  <div
                    key={item.id}
                    className=" md:min-w-[260px] lg:min-w-[300px] max-w-[300px] flex-shrink-0 scroll-snap-align-start border border-yellow-300 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition bg-white"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={200}
                      height={200}
                      className="mx-auto mb-4 object-contain"
                      onClick={() => goToProduct(item.id)}
                    />
                    <h3 className="text-lg font-semibold text-[#3A6802]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                      {item.description}
                    </p>
                    <button
                      onClick={() => goToProduct(item.id)}
                      className="bg-[#3A6802] text-white text-sm px-4 py-2 rounded-full hover:bg-[#2c5000]"
                    >
                      Quick View
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              onClick={() =>
                document
                  .getElementById("relatedScroll")
                  ?.scrollBy({ left: 320, behavior: "smooth" })
              }
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full text-[#3A6802] text-5xl flex items-center justify-center hover:scale-110 "
              aria-label="Scroll Right"
            >
              ›
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {Array.from({ length: Math.ceil(relatedProducts.length / 3) }).map(
              (_, i) => (
                <span
                  key={i}
                  className={`w-3 h-3 rounded-full transition ${
                    activePage === i ? "bg-[#3A6802]" : "bg-gray-300"
                  }`}
                />
              )
            )}
          </div>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[rgba(0,0,0,0.4)] flex items-center justify-center p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative bg-white rounded-xl p-0 shadow-lg max-w-[110vw] max-h-[110vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={300}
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
