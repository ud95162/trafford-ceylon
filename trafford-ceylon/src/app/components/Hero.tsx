"use client";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full mt-40 md:mt-40 lg:mt-52">
      <div className="grid grid-cols-2 h-[300px] sm:h-[350px] md:h-[400px] lg:h-[520px]">
        {/* Left Column - Background with Text */}
        <div className="relative w-full h-full">
          <Image
            src="/hero1.png"
            alt="Tea Leaves"
            fill
            className="object-cover "
          />
          <div className="absolute inset-0 flex flex-col items-start justify-end text-left px-4 pl-6 pb-15 md:pb-24 md:pl-10  lg:pl-24">
            <h1 className="text-[#3A6802] font-bold text-2xl sm:text-4xl lg:text-5xl  mb-4 font-[Times]">
              Discover Your Perfect Blend
            </h1>
            <Link href="/our-teas">
              <button className="bg-[#3A6802] text-white text-xs sm:text-xl px-4 py-1.5 rounded-full hover:bg-[#2e5601] transition">
                Our Teas →
              </button>
            </Link>
          </div>
        </div>

        {/* Right Column - Product Image */}
        <div className="relative w-full h-full">
          <Image
            src="/hero2.png" // Replace with your right image
            alt="Tea Product"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
