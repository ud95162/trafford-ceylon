"use client";
import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative w-full h-[250px] md:h-[450px] lg:h-[500px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="/contactUsimg.png"
        alt="Contact Us Background"
        layout="fill"
        objectFit="cover"
        objectPosition="center"
        priority
      />

      {/* Overlay + Text */}
      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
        <h1 className="text-white text-3xl md:text-5xl font-bold tracking-wide">
          CONTACT US
        </h1>
      </div>
    </section>
  );
}
