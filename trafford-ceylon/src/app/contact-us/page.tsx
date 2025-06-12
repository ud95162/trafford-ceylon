"use client";
import Image from "next/image";

export default function ContactUS() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[250px] md:h-[450px] lg:h-[500px] overflow-hidden">
        <Image
          src="/contactUsimg.png"
          alt="Contact Us Background"
          layout="fill"
          objectFit="cover"
          objectPosition="center"
          priority
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-5xl font-bold tracking-wide">
            CONTACT US
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="px-6 md:px-12 lg:px-24 py-15 bg-white font-[Times] text-center md:text-left">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#3A6802] mb-8 text-center md:text-left">
          Get in Touch with Trafford Ceylon
        </h2>
        <p className="text-gray-800 text-base md:text-lg leading-relaxed mb-6 text-justify">
          If you have any questions, comments, or suggestions regarding our wholesale tea products,
          whether for bulk or packaged orders, please don&apos;t hesitate to reach out to us through the
          contact form. Alternatively, you can also connect with us via phone or email.
        </p>
        <p className="text-gray-800 text-base md:text-lg">
          Thank you for choosing our tea company, and we look forward to assisting you soon!
        </p>
      </section>
    </main>
  );
}
