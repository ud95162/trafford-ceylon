'use client';
import Image from 'next/image';

export default function BrandSection() {
  return (
    <section className="bg-white py-14 px-4 sm:px-6 lg:px-8 font-[Times]">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-5xl  font-bold text-[#3A6802] mb-14">
          Our Brands
        </h2>

        <div className="flex justify-center items-center gap-2 sm:gap-4 md:gap-6 lg:gap-12">
          <div className="w-28 sm:w-32 md:w-40 lg:w-30">
            <Image
              src="/brand1.png"
              alt="Trafford Ceylon"
              width={200}
              height={200}
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="w-28 sm:w-32 md:w-40 lg:w-30">
            <Image
              src="/brand2.png"
              alt="Soulevé"
              width={200}
              height={200}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
