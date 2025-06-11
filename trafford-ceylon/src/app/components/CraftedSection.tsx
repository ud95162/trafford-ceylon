'use client';
import Image from 'next/image';

const items = [
  { src: '/crafted1.png', label: 'Single Origin Orthodox Tea' },
  { src: '/crafted2.png', label: 'Compostable Tea Bags' },
  { src: '/crafted3.png', label: 'Non GMO' },
  { src: '/crafted4.png', label: 'Ethical & Sustainable' },
  { src: '/crafted5.png', label: 'Gluten Free' },
  { src: '/crafted6.png', label: 'Vegan' },
];

export default function CraftedSection() {
  return (
    <section className="bg-white py-8 sm:px-6 px-8 font-[Times]">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl  font-bold text-[#3A6802] mb-16">
          Our Teas Are Consciously Crafted
        </h2>

        {/* Grid layout with 3 cols (mobile/tab) and 6 cols (desktop) */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-y-12 gap-x-6 items-center justify-items-center">
          {items.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 relative mb-3">
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  className="object-contain"
                />
              </div>
              <p className="md:mt-8  text-md sm:text-[19px] text-gray-800">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
