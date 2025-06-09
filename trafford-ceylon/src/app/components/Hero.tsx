"use client";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full">
      <div className="grid grid-cols-2 h-[300px] sm:h-[350px] md:h-[400px] lg:h-[500px]">
        {/* Left Column - Background with Text */}
        <div className="relative w-full h-full">
          <Image
            src="/hero1.png" // Replace with your left image
            alt="Tea Leaves"
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 flex flex-col items-start justify-end text-left px-4 pl-6 pb-15 md:pb-24 md:pl-10  lg:pl-24">
            <h1 className="text-[#3A6802] font-bold text-sm md:text-2xl lg:text-4xl mb-4">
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
